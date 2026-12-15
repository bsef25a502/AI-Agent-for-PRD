<<<<<<< HEAD
# 🤖 AI Agent: PRD Analyzer – Automated Requirements Inspection & Defect Detection

### AI-powered requirements inspection and quality assessment

PRD Analyzer is an AI-powered agent that analyzes Product Requirements Documents (PRDs), identifies requirement defects, evaluates requirement quality, and generates structured inspection reports.

Built with **React.js, n8n, Google Gemini, and AI-assisted development tools**, it helps software teams identify requirement issues before they become costly development problems.

## 🌐 Live Demo

🚀 **Try the PRD Analyzer Agent:**

[![Live Demo](https://img.shields.io/badge/Live-Demo-E0FF22?style=for-the-badge&logo=vercel&logoColor=black)](https://prd-analyzer-agent-l385vwsus-case-abdullah.vercel.app/)

## 💡 Why Do We Need PRD Analyzer?

AI has made generating documents, requirements, and software specifications easier than ever. However, generating content does not necessarily mean that the content is correct, complete, or reliable.

With the increasing adoption of AI-generated content, an important question arises:

**How do we verify that AI-generated requirements are actually good enough to be implemented?**

Even AI-generated requirements can contain:

- **Ambiguity:** Requirements that can be interpreted in multiple ways.
- **Missing Information:** Important details, constraints, or stakeholder decisions that have not been specified.
- **Inconsistency:** Conflicting statements across different requirements.
- **Untestable Requirements:** Requirements that lack measurable acceptance conditions.
- **Infeasibility:** Requirements that may not be technically or practically achievable.
- **Incomplete Specifications:** Requirements that do not provide enough information for developers and testers.

These issues can lead to misunderstandings, rework, increased development costs, testing difficulties, and software that does not meet stakeholder expectations.

PRD Analyzer addresses this challenge by introducing an automated requirements inspection process.

Instead of blindly trusting generated content, the agent evaluates each requirement against established Software Requirements Engineering (SRE) quality criteria, identifies potential defects, and provides actionable improvement suggestions.

**The goal is not simply to generate more AI content, but to make AI-assisted requirements more reliable, understandable, and development-ready.**

## 🎯 Project Objectives

- Automate the initial inspection of Product Requirements Documents.
- Identify requirement defects before the development process begins.
- Evaluate individual requirements using Software Requirements Engineering principles.
- Reduce manual effort in preliminary requirements quality assessment.
- Validate AI-generated results instead of blindly accepting the first AI response.
- Generate structured reports to help analysts, developers, and stakeholders improve requirements.

## 📸 n8n - Workflow Architecture

<img width="818" height="322" alt="n8n Workflow Connections" src="https://github.com/user-attachments/assets/f6284056-d6cd-4b69-9b34-3cb2d2d8e394" />

## ✨ Features

- **📄 PRD Upload:** Upload a Product Requirements Document through the React frontend.
- **🤖 AI Inspection:** Analyze requirements using Google Gemini.
- **🔍 Defect Detection:** Identify missing information, vague wording, ambiguity, inconsistencies, untestable statements, and logical issues.
- **📊 Requirement-Level Assessment:** Evaluate each requirement against 10 Software Requirements Engineering quality criteria.
- **🔄 AI Self-Evaluation:** The agent checks its own generated response against predefined validation rules before returning the final result.
- **♻️ Automatic Retry:** If the generated response fails validation, the agent receives feedback and retries the analysis, up to 3 attempts.
- **📋 Inspection Table:** Display requirement IDs, individual quality ratings, identified defects, and improvement suggestions.
- **⭐ Overall Quality Score:** Generate a quality score from 0–10, quality category, development readiness, and overall assessment.
- **📥 Excel Report:** Download the complete inspection report in `.xlsx` format.

## 🧠 AI Inspection Criteria

Each requirement is evaluated against the following 10 Software Requirements Engineering quality attributes:

| # | Inspection Criterion | Purpose |
|---|---|---|
| 1 | Completeness | Checks whether sufficient information is provided. |
| 2 | Clarity | Evaluates whether the requirement is understandable. |
| 3 | Unambiguity | Checks whether the requirement has only one reasonable interpretation. |
| 4 | Consistency | Identifies conflicts with other requirements. |
| 5 | Testability | Determines whether the requirement can be tested. |
| 6 | Feasibility | Evaluates whether implementation is practically achievable. |
| 7 | Atomicity | Checks whether the requirement expresses a single responsibility. |
| 8 | Traceability | Evaluates whether the requirement can be tracked to its source or objective. |
| 9 | Correctness | Checks whether the requirement accurately reflects the intended functionality. |
| 10 | Verifiability | Determines whether compliance can be objectively verified. |

### Quality Ratings

Each criterion receives one of the following ratings:

- **Good:** The requirement satisfies the criterion.
- **Moderate:** Minor improvements are needed.
- **Poor:** A significant defect is identified.
- **Insufficient Information:** There is not enough information to make a reliable assessment.

## 🔄 How the AI Agent Works

PRD Analyzer does more than send a document to an AI model and display its response.

It follows a structured inspection and validation process:

1. **Document Upload:** The user uploads a PRD through the React application.
2. **Workflow Automation:** An n8n webhook receives the uploaded document.
3. **Document Processing:** The document is processed and its text is extracted.
4. **AI Inspection:** Google Gemini analyzes the requirements against the defined inspection criteria.
5. **Structured Output:** A Structured Output Parser ensures that the generated response follows the expected JSON structure.
6. **Self-Evaluation:** The agent checks its response for valid JSON, complete criterion ratings, document-supported defects, and specific improvement suggestions.
7. **Feedback and Retry:** If validation fails, the agent receives feedback and attempts to improve its response, up to three attempts.
8. **Final Results:** The validated response is returned to React.
9. **Report Generation:** The frontend displays inspection results and provides an Excel download.

**Important:** Self-evaluation improves output consistency, but it does not guarantee that every AI judgment is correct. Human review remains important.

## 🏗️ Architecture

```text
React Frontend
      |
      v
  n8n Webhook
      |
      v
Document Processing
      |
      v
 AI Agent (Gemini)
      |
      v
Structured Output Parser
      |
      v
  AI Self-Check
      |
  +---+---+
  |       |
 Fail    Pass
  |       |
  v       v
Retry   Final JSON
(Max 3)    |
  |        |
  +--------+
           |
           v
    React Frontend
           |
     +-----+-----+
     |           |
 Display       Download
 Results        Excel
```

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- CSS
- ExcelJS

### AI & Automation
- n8n
- Google Gemini
- AI Agent Node
- Structured Output Parser
- Webhooks
- CloudConvert

### AI-Assisted Development Tools
- **Claude Code:** AI-assisted coding, debugging, and development.
- **Google Antigravity:** AI-powered development environment used for application development and coding assistance.

### Deployment
- Vercel (Frontend)
- n8n Cloud (AI Workflow)

## 🧰 AI Agent Development Tools

The project combines AI agent orchestration, generative AI, workflow automation, and AI-assisted software development tools.

| Tool | Purpose |
|---|---|
| n8n | AI agent orchestration and workflow automation. |
| Google Gemini | Core AI model for requirements analysis, defect detection, and evaluation. |
| AI Agent Node | Executes the automated requirements inspection process. |
| Structured Output Parser | Enforces the expected JSON output structure. |
| Self-Evaluation & Feedback Loop | Validates AI responses and enables corrective retries. |
| CloudConvert | Converts DOCX documents into TXT for processing. |
| Claude Code | Assists with coding, debugging, and development tasks. |
| Google Antigravity | AI-powered development environment for coding and application development. |
| Webhooks | Connects the React frontend with the n8n workflow. |
| ExcelJS | Generates downloadable Excel inspection reports. |

**Development Approach:** AI-assisted development tools helped accelerate implementation and debugging, while n8n and Google Gemini power the actual requirements inspection workflow.

## 🏆 Google AI DevFest - Project Highlights

PRD Analyzer explores an important challenge in the growing adoption of generative AI:

**AI-generated content still needs verification.**

The project focuses on three important ideas:

### 1. AI Verification, Not Just AI Generation

Instead of accepting the first AI-generated response, the agent evaluates its output against predefined validation rules and uses feedback-based retries to improve the result.

### 2. Applying Software Engineering Principles

The agent applies 10 Software Requirements Engineering quality criteria to identify defects that could otherwise create misunderstandings, implementation problems, and additional development costs.

### 3. Human-in-the-Loop AI

The system assists requirements engineers rather than replacing them. It provides structured assessments and improvement suggestions while keeping final decisions under human review.

**Our Approach: Generate → Inspect → Validate → Improve.**

Rather than blindly trusting AI-generated results, PRD Analyzer introduces a validation process to improve the reliability of AI-assisted requirements inspection.

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- An n8n instance
- Google Gemini API key
- CloudConvert API credentials (if using DOCX conversion)

### 1. Clone the Repository

```bash
git clone https://github.com/caseabdullah/PRD-Analyzer-Agent.git

cd PRD-Analyzer-Agent

npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/your-path
```

### 3. Configure the n8n Workflow

Build your own workflow using the following components:

- Add a **Webhook** node (POST) to receive the uploaded PRD.
- Add document-processing and extraction nodes.
- Add a **CloudConvert** node if DOCX-to-TXT conversion is required.
- Add an **AI Agent** node with a Google Gemini Chat Model.
- Connect a **Structured Output Parser** using the schema in `n8n/parser-schema.json`.
- Implement a self-evaluation step with feedback-based retries (maximum 3 attempts).
- Add a **Respond to Webhook** node to return the final JSON.
- Activate the workflow and copy its production webhook URL.

The workflow file is not publicly included to prevent misuse of API credentials and external service integrations.

### 4. Run the Frontend

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

**Security Note:** Keep API keys and credentials inside n8n or secure environment variables. Never expose private API keys in frontend code or commit them to GitHub.

## 📁 Project Structure

```text
PRD-Analyzer-Agent/
│
├── n8n/
│   └── parser-schema.json
│
├── docs/
│   └── screenshots/
│
├── src/
│   ├── components/
│   ├── api.js
│   └── ...
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## ⚠️ Limitations & Responsible AI Usage

- AI-generated assessments may contain incorrect judgments.
- Large or scanned documents may require additional processing.
- The quality of the assessment depends on the information provided in the PRD.
- Self-evaluation reduces certain output errors but cannot guarantee factual correctness.
- Final requirements should always be reviewed and approved by relevant stakeholders and software engineering professionals.

## 🛠️ Planned Enhancements

- [ ] SRS and Vision document support.
- [ ] More document format support.
- [ ] Defect severity classification.
- [ ] Export inspection reports to PDF.
- [ ] Improved requirement traceability analysis.
- [ ] Enhanced assessment accuracy through additional validation techniques.

## 👨‍💻 Author

**Abdullah**  
Software Engineering Student | MERN Stack Developer

## 🌐 Portfolio

[Abdullah's Portfolio](https://caseabdullah.github.io/Abdullah-Portfolio/)

---

> "Detect defects early, verify AI-generated requirements, and build better software."

⭐ Star the repository if you find it useful!
=======
# AI-Agent-for-PRD
>>>>>>> 79610e8d5f243aae11248f602274436e05b9703c
