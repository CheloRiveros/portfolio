---
title: "Card Renewal & Management Platform"
role: "Senior Software Engineer"
company: "BCI"
timeline: "2025 – 2026"
stack: ["Java", "Spring Boot", "PostgreSQL", "Kubernetes", "Azure", "Jenkins", "GitHub Actions"]
summary: "Built the backend services powering BCI's card renewal platform — detecting expiring debit and credit cards, scheduling renewals, notifying customers, managing delivery preferences, and feeding the logistics pipeline for card production. Also shipped credit card and SME card features across BCI's mobile and card APIs."
impact: "Live in production since Q1 2026, sized for ~90,000 card renewals per month."
featured: false
order: 5
---

## The Problem

BCI needed to modernize card renewal. The bank had no proactive way to detect cards approaching expiry, notify the customer, or let them choose how to receive the new card, and the physical production of the card depended on manual hand-offs. In the credit card domain, the mobile limit-increase flow wasn't constrained by the bank's own policies.

## My Contribution

**Card renewal platform**

- **Renewal service.** I was a major contributor to the service that finds a customer's expiring debit cards and schedules their renewal, either for branch pickup or home delivery. This year I added:
  - email notifications using the bank's templated messaging
  - business-event journaling
  - integration with the document repository
  - ordering of pending renewals
  - fixes to how cards are listed
- **Credit card renewal.** I built the equivalent service for credit card renewals, including the data model for embossed card states.
- **Logistics job, which I owned.** I'm the technical owner and sole developer of the scheduled job that collects every confirmed renewal and generates the logistics files that start physical card production and dispatch.
- **Embossing validation.** When a renewal is scheduled, the service now records the card's embossing state behind a feature flag. Cards already in production can't be requested twice.
- **Change-impact reporting in CI**, so every PR shows what the change touches before it ships.

**Credit card mobile experience**

- **Enforced credit-limit policy.** The limit-increase endpoint had no guard on how often a customer could request an increase. I added a bank-defined eligibility signal to the API response, and later moved the flow to bank-calculated limit ranges, with separate handling for requests coming from the CRM. I also patched vulnerable Tomcat and Netty dependencies in the same service.

**BCI+ for small businesses**

- Enabled SME ("Pyme") customers on the BCI+ card orchestration service:
  - split role-based authorization for operations enabled for SMEs
  - served SME-specific terms and conditions, identified by a claim in the customer's token
  - added the new card brand to the web card catalog

  When the release pipeline's performance stage started failing, I traced it to an unhealthy login dependency in the test environment, not to the release itself. I fixed the stage and validated all 11 flows locally: 182 requests, 0% errors.

## Impact

Debit card renewal went live in production in Q1 2026, sized for **~90,000 cards a month**, which covers a large share of BCI's active card base. Customers are notified before their card expires and choose how to get the new one. The physical production pipeline now starts from a scheduled job instead of manual hand-offs. The credit-limit fix closed a policy gap that had been open in production.

## Technical Challenges

The logistics integration needed exactly-once delivery of card records into a file-based system, which is an unforgiving integration point. The job is idempotent, so re-running it after a failure never creates duplicate entries in the logistics file. Embossing validation adds a second guard at the source. Keeping the states consistent across services ("card detected", "renewal scheduled", "delivery preference confirmed", "sent to logistics") took careful event sequencing and rollback handling.
