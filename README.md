# BolKaam – Voice-First AI Job Copilot

**Kaam bolo, kaagaz ban gaya.**

##  Live Demo

**Try BolKaam:** https://bol-kaam.vercel.app/

BolKaam is a voice-first AI-powered work management platform designed for India's blue-collar service workforce. It helps electricians, plumbers, AC technicians, appliance repair professionals, and small service-business owners manage their daily operations without struggling with complicated apps or paperwork. Instead of typing out job details, creating invoices, tracking payments, and managing customers manually, workers can simply speak naturally in their preferred language and let AI turn their conversations into structured business records.

## The Problem

Millions of India's blue-collar service professionals rely on phone calls, WhatsApp messages, handwritten notes, and memory to manage their businesses.

This creates everyday challenges:

- **Manual paperwork:** Creating quotations, invoices, and job records takes time.
- **Language barriers:** Most digital business tools are not designed for regional-language speakers.
- **Missed payments:** Tracking pending payments and customer dues is difficult.
- **Poor job tracking:** Service requests, schedules, and completed work are scattered.
- **Limited digital adoption:** Traditional business software can be complicated for workers with limited technical experience.

BolKaam aims to make business management as simple as having a conversation.

## Our Solution

BolKaam transforms natural voice interactions into actionable business workflows.

A worker can say:

> "Ramesh ke ghar AC servicing ki thi, 1500 rupaye hue, 500 advance mila."

BolKaam can interpret the conversation and generate a structured job record containing:

- Customer: Ramesh
- Service: AC Servicing
- Total Amount: ₹1,500
- Advance Paid: ₹500
- Pending Amount: ₹1,000

The worker can then review the information and manage the job without manually entering every detail.

## ✨ Key Features

###  1. Voice-First Interaction
- Natural voice-based input.
- Designed for workers who prefer speaking over typing.
- Conversational interaction for everyday business operations.
- Reduced dependency on traditional forms and dashboards.

###  2. AI-Powered Information Extraction
- Converts unstructured voice input into structured information.
- Extracts customer details, services, pricing, and payment information.
- Interprets natural-language job descriptions.
- Helps reduce repetitive data entry.

###  3. Smart Job Management
- Create and maintain service records.
- Track ongoing and completed jobs.
- Organise customer information.
- Maintain a structured history of service activities.

###  4. Payment Tracking
- Record total job costs.
- Track advance payments.
- Calculate outstanding balances.
- Maintain payment records for individual customers.

###  5. Automated Business Documentation
- Convert job details into structured records.
- Reduce manual documentation.
- Support the generation of professional business documents.

###  6. Mobile-First Experience
- Simple, accessible interface.
- Designed around the workflows of field-service professionals.
- Minimal typing and intuitive navigation.

##  Target Users

| User Segment | Use Case |
|---|---|
| Electricians | Record service visits and payments |
| Plumbers | Track repair jobs and customer details |
| AC Technicians | Manage installations and servicing |
| Appliance Repair Workers | Maintain repair histories |
| Independent Contractors | Organise daily work |
| Small Service Businesses | Manage customers, jobs, and payments |

##  Product Architecture

BolKaam follows a voice-to-structured-workflow architecture.

```mermaid
flowchart TD
    A[Worker] --> B[Voice Input]
    B --> C[Speech Processing]
    C --> D[AI Understanding]
    D --> E[Information Extraction]
    E --> F[Structured Job Data]
    F --> G[Validation and Review]
    G --> H[Job Management]
    G --> I[Payment Tracking]
    G --> J[Business Documents]
    H --> K[Dashboard]
    I --> K
    J --> K
```

### Core Workflow

1. The worker provides information through voice or text.
2. The application processes the input.
3. AI interprets the intent and extracts relevant entities.
4. Extracted information is converted into structured records.
5. The worker reviews and confirms the information.
6. Confirmed records become available in the relevant business workflows.

##  Design Philosophy

BolKaam is built around three principles:

**1. Voice over Forms**

Workers should be able to manage their business without navigating complicated forms.

**2. Simplicity over Complexity**

Every interaction should be understandable, accessible, and focused on completing a task.

**3. AI as an Assistant, Not a Replacement**

AI should reduce repetitive work while keeping workers in control of their business decisions and records.

##  Impact

BolKaam aims to contribute to the digital inclusion of India's informal and semi-formal workforce.

Potential impact areas include:

- Reduced time spent on administrative work.
- Better visibility into daily operations.
- Improved payment tracking.
- More organised customer records.
- Easier adoption of digital business tools.
- Increased accessibility through voice-first interactions.

These are intended outcomes; actual impact will need to be validated through real-world user testing and measurable deployment metrics.

## 🛠️ Technology Stack

The project is developed as a mobile-first web application.

- **Frontend:** React
- **Language:** JavaScript / TypeScript (depending on implementation)
- **Deployment:** Vercel
- **AI and Speech Processing:** AI-powered voice understanding and structured information extraction.

*Update this section with the exact libraries, AI providers, backend, and database used in the deployed implementation.*

## 🔮 Future Roadmap

- [ ] Multilingual voice support for Indian languages.
- [ ] WhatsApp-based business interactions.
- [ ] AI-powered quotation and invoice generation.
- [ ] Customer relationship management.
- [ ] Automated payment reminders.
- [ ] Calendar and appointment management.
- [ ] Business analytics and earnings insights.
- [ ] Offline-first capabilities for low-connectivity environments.
- [ ] Integration with digital payment systems.
- [ ] Multi-user support for small service teams.


## 📌 Project Vision

India's service workforce keeps millions of households and businesses running, yet much of its everyday work remains undocumented and difficult to manage digitally.

BolKaam envisions a future where a worker doesn't need to learn complicated software to run a professional business.

They just need to speak.

**BolKaam – Kaam bolo, kaagaz ban gaya.**
