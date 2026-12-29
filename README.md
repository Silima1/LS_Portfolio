# Leonel Olímpio Silima

**MLOps & LLMOps Engineer · AI Systems Engineer · PhD Researcher**  
Porto, Portugal

[**Chat with Leo.ai**](https://leo-ai-silima.ltecslets.workers.dev/) · [Explore my portfolio](https://leo-silima.netlify.app/) · [View the Leo.ai source](https://github.com/Silima1/leo.ai) · [Email me](mailto:leonel.silima0@gmail.com)

I build machine learning pipelines at **LynxMind Portugal**. I track experiments with MLflow and version data with DVC. I also automate deployments to Kubernetes and monitor how models behave in production.

At **FEUP, University of Porto**, I am pursuing a PhD in Electrical and Computer Engineering. My research at **INESC TEC / LIAAD** asks how maintenance teams can recognise early signs of equipment degradation and decide when to investigate.

## Meet Leo.ai

Have a project in mind or a role to fill? Ask [Leo.ai](https://leo-ai-silima.ltecslets.workers.dev/) in **English, Portuguese or Spanish**. I built this assistant to match your question to relevant work from my CV and ask what your team needs next.

### A conversation about technical manuals

> **Visitor**  
> We want a chatbot for our technical manuals. Has Leonel built anything similar?
>
> **Leo.ai**  
> Leonel built RAG workflows with LangChain, LlamaIndex and FastAPI, integrating vector retrieval, evaluation and response tracing. Which sources should the system use, and who will read the answers?

This example comes from the assistant’s built-in profile. When AI is enabled, the wording may vary.

### Try it in your language

| Who you are | A question to try |
| --- | --- |
| Engineering lead · EN | How has Leonel used OpenTelemetry to monitor models in production? |
| Recruiter · PT | Estamos a recrutar para uma vaga de MLOps. Que experiência tem o Leonel com Kubernetes e MLflow? |
| Researcher · ES | ¿Qué investiga Leonel sobre el mantenimiento predictivo de autobuses eléctricos? |

For a personal reply, choose **Leave contact**, **Deixar contacto** or **Dejar contacto** in Leo.ai. The form asks for your consent to save your details. I review proposals and confirm availability, fees and next steps myself.

### How the assistant works

- **Public chat.** A Cloudflare Worker handles questions and can use Workers AI to draft responses. If the model is unavailable, built-in rules select answers from my profile.
- **Private workspace.** I can review enquiries, import vacancies from public Greenhouse job boards, compare requirements with my experience and draft applications. I submit portal applications manually. Direct email requires my review and confirmation.
- **Message screening.** Rules flag requests for payments, credentials or identity documents. These alerts help me decide what to check. They cannot establish a sender’s identity.

The assistant stores records in a **Cloudflare Durable Object backed by SQLite**. The public chat uses my professional profile and the visitor’s recent questions. Private notes, applications and contact records stay out of the conversation.

## Engineering projects

The [project gallery](https://leo-silima.netlify.app/#portfolio) brings together ten projects across conversational AI, incident response, industrial systems and software delivery.

| Project | Engineering focus |
| --- | --- |
| [**Leo.ai**](https://leo-ai-silima.ltecslets.workers.dev/) | Answer professional questions in three languages and route enquiries to a private workspace for review. |
| **Pardinus AI Suite** | Reconstruct incident timelines in Checkmk and rank possible causes using alerts, logs and network topology. |
| **LynxMind AI-Tower LAIOP** | Coordinate incident triage, approvals, remediation and rollback with Kafka and Temporal. |
| **Industrial Maintenance Copilot for Digital Twins** | Help technicians query asset state, model outputs and the evidence behind a maintenance alert. |
| **Enterprise RAG & Agentic Knowledge Platform** | Connect document ingestion, retrieval, tool use and response evaluation. |
| **Predictive Maintenance MLOps Pipeline** | Trace a model from sensor data and training experiments through validation and deployment. |
| **Model Observability, Drift & Evaluation Stack** | Track model performance and drift alongside inference behaviour and service health. |
| **Cloud-Native CI/CD Platform** | Automate builds, tests and promotion of containerised services across environments. |
| **Secure Container Delivery & Runtime Operations** | Combine CI/CD checks, Linux hardening and Kubernetes runtime controls. |
| **Hybrid Infrastructure & Network Automation** | Automate administration across Linux, Windows, virtual machines and networks. |

<details>
<summary><strong>Technologies I use across these projects</strong></summary>

| Area | Selected tools |
| --- | --- |
| Machine learning and explainability | Python, scikit-learn, PyTorch, TensorFlow, OpenCV, SHAP, LIME |
| MLOps and LLMOps | MLflow, DVC, Airflow, FastAPI, LangChain, LlamaIndex, Langfuse |
| Observability and incident response | Checkmk, OpenTelemetry, Prometheus, Grafana, Loki, Tempo, Evidently |
| Cloud and delivery | AWS, Azure, Google Cloud, Cloudflare Workers, Docker, Kubernetes, Helm, GitHub Actions |
| Distributed systems and automation | Kafka, Temporal, Linux, Windows Server, Bash, PowerShell, JavaScript |

</details>

## Doctoral research

**Intelligent and Explainable Cyber-Physical Systems for Autonomous Predictive Maintenance in Distributed Industry 4.0 and Industry 5.0**

My case study uses operational data from **Caetano electric buses**. Labelled failures are scarce, so I study how models can learn normal operating patterns from multiple sensor signals and identify unusual changes.

> When a bus triggers an alert, which signals changed, how certain is the model, and what should a technician inspect first?

I compare anomaly detection methods, including autoencoders and Isolation Forest. A digital twin represents the state of each asset. I study whether technicians can use explanations and natural-language queries to understand the evidence behind an alert and decide what to do next.

[Explore the research](https://leo-silima.netlify.app/#research) · [ORCID](https://orcid.org/0000-0003-0160-5979) · [Speaker profile](https://sessionize.com/leonel-silima)

## Career and recognition

I studied at Universidade Católica de Moçambique while working in district education planning in Ribáuè. I later taught computing and managed the network at Instituto Agrário de Ribáuè. In 2020, I joined Universidade Licungo as a lecturer and continued my work with MoRENet, supporting academic connectivity across central and northern Mozambique.

My MSc in Applied Informatics at the **University of Aveiro** (2023) included six months of applied machine learning work in Barcelona. I went on to complete a postgraduate specialisation in Generative AI at **FCUP, University of Porto** in 2025 and training in industrial IoT in 2026.

- **1st place** in augmented and virtual reality at an international competition promoted by the World Bank and Nigeria’s Ministry of Technology.
- **3rd place** in IoT and computer vision at Huawei’s Seeds for the Future programme in China.

[Career timeline](https://leo-silima.netlify.app/#journey) · [Technical skills](https://leo-silima.netlify.app/#tecnologias) · [Credentials](https://leo-silima.netlify.app/#credentials) · [LinkedIn](https://www.linkedin.com/in/leonel-silima-4153b1104) · [GitHub](https://github.com/Silima1)

## Run this portfolio locally

This repository contains the static portfolio. It uses HTML, CSS and vanilla JavaScript. The website links to Leo.ai from the home page, the project gallery and the contact section. Each link opens the separately deployed assistant in a new tab.

From the portfolio directory, start a local server with Python 3.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8000/) or [jump to the Leo.ai card](http://127.0.0.1:8000/#leo-ai). For a local preview, keep the original images and PDF in place. The chat links open the hosted assistant. The Python server cannot process Netlify Forms submissions.

| File | What to edit |
| --- | --- |
| [index.html](./index.html) | Profile, projects, structured data and the three public links to Leo.ai |
| [estilo.css](./estilo.css) | Responsive layout, project cards and chat buttons |
| [script.js](./script.js) | Navigation, service highlights, section transitions and form submission |
| `img/` and `CV_LEONEL_2026.pdf` | Portfolio images and the downloadable CV |

To run the assistant locally or configure its Cloudflare deployment, follow the [Leo.ai setup guide](https://github.com/Silima1/leo.ai#readme). Keep the private access key in the assistant’s server configuration. The portfolio only needs its public URL.
