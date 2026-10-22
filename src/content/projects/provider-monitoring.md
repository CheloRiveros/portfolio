---
title: "External Provider Monitoring"
role: "Senior Software Engineer"
company: "MACHBANK"
timeline: "2023 – 2026"
stack: ["TypeScript", "Node.js", "Axios", "New Relic", "NRQL", "OpenTelemetry"]
summary: "Built a lightweight observability layer over every external provider integration at MACHBANK — first as structured New Relic events, then in 2026 as a shared OpenTelemetry metric shape adopted across payment services, with per-provider dashboards, status code breakdowns, and latency histograms."
impact: "Full visibility into Transbank and Spreedly health with zero changes to business logic. In 2026: one shared OpenTelemetry metric shape across payment services, plus the root cause of a fleet-wide version drift that was silently breaking runtime metrics in a dozen services."
featured: false
order: 2
relatedPost: "provider-monitoring"
---

## The Problem

MACHBANK's QR payment platform depends on two critical external providers: **Transbank** (Chile's largest payment network) and **Spreedly** (payment method vault). Every QR transaction flows through one or both of them.

When something went wrong — an elevated error rate, a slow endpoint, a degraded Transbank status code distribution — the team had no direct visibility. Issues surfaced through support tickets or user complaints, not metrics. There was no way to answer "is Transbank returning more 5xx errors than usual right now?" without digging through raw logs.

The gap wasn't a tooling problem. New Relic was already in the stack. The gap was that no structured data was reaching it.

## The Solution: Wrap Once, Observe Everything

The insight was simple: every outbound call to an external provider already went through Axios. If you wrap that call in a single function that records the outcome as a structured event, you get observability across all providers without touching any business logic.

Two functions. That's the entire implementation.

```typescript
export async function makeMonitoredRequest<T>(
  requestConfiguration: AxiosRequestConfig,
  eventData: MonitoredRequestContent,
): Promise<T> {
  const { provider, endpoint, ...customEventData } = eventData;
  const initialTime = performance.now();
  try {
    const { data, status } = await axios.request<T>(requestConfiguration);
    recordMonitoredEvent({
      provider, endpoint,
      method: requestConfiguration.method as string,
      statusCode: status.toString(),
      type: 'success',
      time: (performance.now() - initialTime) / 1000,
      ...customEventData,
    });
    return data;
  } catch (error) {
    const err = error as AxiosError;
    recordMonitoredEvent({
      provider, endpoint,
      method: requestConfiguration.method as string,
      type: 'error',
      statusCode: (err.response?.status ?? 500).toString(),
      time: (performance.now() - initialTime) / 1000,
      ...customEventData,
    });
    throw error;
  }
}
```

Every call site changes from:

```typescript
const { data } = await axios.request(config);
```

To:

```typescript
const data = await makeMonitoredRequest(config, {
  provider: PROVIDERS.transbank,
  endpoint: 'qr-codes',
});
```

The error behavior is unchanged — the function re-throws. The business logic is unchanged. The only addition is the `recordMonitoredEvent` call on both the success and failure paths, emitting a `Providers` event to New Relic with a consistent schema.

## What the Event Schema Enables

Every `Providers` event carries: `provider`, `endpoint`, `method`, `statusCode`, `type` (success/error), and `time` (seconds). Any additional fields passed as `customEventData` are included too.

That schema is queryable with NRQL — New Relic's SQL-like query language — immediately after deployment. No additional configuration. The data is just there.

**Per-endpoint status code distribution:**

```sql
SELECT count(*) FROM Providers
WHERE provider = 'Transbank' AND endpoint = 'qr-codes' AND method = 'GET'
FACET statusCode TIMESERIES EXTRAPOLATE SINCE 1 hour ago
```

**Success rate over time:**

```sql
SELECT percentage(count(*), WHERE type = 'success') FROM Providers
WHERE provider = 'Transbank'
TIMESERIES EXTRAPOLATE SINCE 1 day ago
```

**Average latency per endpoint:**

```sql
SELECT average(time) FROM Providers
WHERE provider = 'Transbank'
FACET endpoint TIMESERIES SINCE 1 hour ago
```

## Custom Events for Non-HTTP Observability

Not everything worth measuring is an HTTP call. Transbank's QR payment flow uses webhooks — the payment result arrives asynchronously, and the time between a transaction being initiated and the webhook arriving is a direct user experience metric.

`recordMonitoredEvent` handles this case. When a webhook is processed:

```typescript
recordMonitoredEvent({
  provider: PROVIDERS.transbank,
  name: 'time_passed_for_tbk_webhook',
  finalStatus: paymentTransaction.status,
  timeBetweenChange: parseFloat(secondsBetweenStatusChange.toFixed(2)),
  transactionId: transaction.transactionId,
});
```

This becomes queryable as any other `Providers` event:

```sql
SELECT percentage(count(*), WHERE finalStatus = 'AUTHORIZED') as 'Autorizadas'
FROM Providers WHERE provider = 'Transbank' AND name = 'time_passed_for_tbk_webhook'
TIMESERIES EXTRAPOLATE SINCE 1 day ago
```

The same dashboard infrastructure that shows HTTP status codes also shows webhook authorization rates and timing distributions — because it's all the same event table.

## Alerting

Once the data is in New Relic, threshold-based alerts can be configured directly on any NRQL query: alert if 5xx rate exceeds X%, if average latency crosses Y seconds, if webhook authorization rate drops below Z%. The alert configuration lives in New Relic and is set manually per metric, but the underlying data that powers it requires no additional instrumentation — it's already there from the wrapper.

## 2026: Moving to OpenTelemetry

When the company started moving off New Relic and onto OpenTelemetry, the wrapper pattern had already been copied into several payment services, each with slight variations. Instead of porting each copy separately, I validated the new metric shape in one service, running it in parallel with New Relic in staging. Then I extracted it into the shared helpers package as a single function:

- `provider_http_requests_total`: a counter labeled by `provider`, `endpoint`, `method`, `statusCode` and `outcome`
- `provider_http_request_duration_seconds`: a histogram labeled by `provider` and `endpoint`, with buckets at 0.1, 0.3, 0.5, 1, 2 and 5 seconds that services can override

The helper depends only on a small interface, not on the OpenTelemetry package itself. Services that haven't adopted OpenTelemetry yet pay nothing for it. Later the same recording was built into the shared HTTP client, so new call sites get metrics by default. It's now running in the card enrollment, QR payment, and acquirer integration services, in staging and production. The Transbank webhook delay from the original design also became its own histogram, and a fix keeps non-HTTP events out of the HTTP request counter.

**One cause behind three broken metrics**

Rolling this out made a fleet-wide problem visible. In 12 of 203 services, the Node.js event-loop utilization metric was stuck at exactly `1.000`. Sixteen services emitted every HTTP span twice, which doubled their reported throughput while latency looked normal. Connection counts went negative. All three came from the same cause: version ranges in the shared telemetry package had let each service resolve its own copy of the instrumentation packages. I traced the root cause and opened the fix, which pins exact versions so every service in the fleet reports comparable telemetry. The full story is in [One Cause Behind Three Broken Metrics](/blog/otel-version-drift).
