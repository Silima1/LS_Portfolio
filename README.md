# Leonel Olímpio Silima

AI Systems Engineer at LynxMind and PhD researcher at FEUP and INESC TEC, Porto. My work covers model deployment, agent permissions, incident analysis and early warning systems for industrial equipment.

[Portfolio](https://leo-silima.netlify.app/) · [Public CV](CV_LEONEL_2026.pdf) · [LinkedIn](https://www.linkedin.com/in/leonel-silima-4153b1104/) · [INESC TEC](https://inesctec.pt/en/people/leonel-olimpio-silima) · [ORCID](https://orcid.org/0000-0003-0160-5979) · [Leo.ai](https://leo-ai-silima.ltecslets.workers.dev/)

## Engineering and research

| Project | Question | Evidence |
| --- | --- | --- |
| [LAIOP](https://leo-silima.netlify.app/#laiop) | How can an incident assistant protect data and limit access to tools? | Implementation notes on LiteLLM, structured responses and permissions |
| [Enterprise RAG and Agentic Search](https://leo-silima.netlify.app/#rag) | Was the supporting evidence retrieved? | Retrieval depth, citation quality and cost |
| [Out-of-distribution detection](https://leo-silima.netlify.app/#ood) | Does the preferred detector change with the operating threshold? | [Code and report](https://github.com/Silima1/OOD_DETECTION_CV_PROJECT) with Luís Lucas |
| [MLOps on Kubernetes](https://leo-silima.netlify.app/#mlops) | Could training demand delay inference? | Versioned training, capacity isolation and canary release criteria |
| [Multi-agent orchestration](https://leo-silima.netlify.app/#agents) | How can a reviewer accept a proposal without inheriting broad permissions? | Typed delegation, scope limits and approval |

Each project examines a tenfold increase in demand, the main trade-off, an architecture decision and changes for a future release. The [secondary collection](https://leo-silima.netlify.app/#more) contains 14 more projects with filters, search and project notes. Public code links appear where available.

## Reliability and research evidence

The [engineering lab](engineering-lab.zip) contains eight LangGraph tests, three synthetic workflows, raw timing data for 3,000 local invocations, estimated token costs, an aggregate PdM-CPS report and reproduction instructions. The timings exclude inference and network calls. Proposed tooling is identified separately from the controls implemented in the example.

[The PdM-CPS study](https://leo-silima.netlify.app/#pdm-study) combines simulated industrial assets with measured HTTP timings from the [public demonstration](https://github.com/Silima1/pdm-cps-live-demo). The [failure analysis](https://leo-silima.netlify.app/#lessons) also covers image detection and [missing Wi-Fi simulation runs](https://github.com/Silima1/ns3-wifi-density-propagation-study).

## Reproducing the chart

The table with the ID `values` in `index.html` stores AUROC and FPR95 from the [combined results](https://github.com/Silima1/OOD_DETECTION_CV_PROJECT/blob/main/results/tables/combined_ood_results.csv). Each pair of detector and test dataset occurs once. CIFAR-10 is the positive class. FPR95 measures acceptance of unfamiliar images at the operating point nearest 95% true positive rate on familiar images. The chart sorts by the unrounded values, then rounds the labels for display. Results describe this experiment, with a simplified STOOD-X implementation and limited training runs.

## Local use and deployment

Open `index.html` directly or serve the project root using `python3 -m http.server 8000 --bind 127.0.0.1`. No build step or package installation is required. Run the optional checks using `node --test tests/portfolio.test.mjs` with Node.js 22 or later.

When updating GitHub, extract the archive into a separate folder. Upload its contents to the repository directory that already contains `index.html`. Preserve the directory structure, any existing deployment settings and unrelated files. Review the changes before committing. Keep private documents and environment variables outside the published directory.

For Netlify, use the directory containing `index.html` as the publish directory. Keep form detection enabled for the form named `contact`. Configure email notifications in the Netlify dashboard and verify delivery after deployment. The local form preview does not submit messages. See [form setup](https://docs.netlify.com/manage/forms/setup/) and [notifications](https://docs.netlify.com/manage/forms/notifications/).

The assistant runs separately on Cloudflare. Its portfolio reader uses plain `h3` headings under `#portfolio` and under the advanced training heading in `#credentials`. Preserve these and the `#research`, `#leo-ai` and `#contacto` anchors when editing.

## Assets

The illustrated header is a decorative mathematical surface. The OOD chart, simulation report and LangGraph tables use separate datasets. The portrait and public résumé are included locally. The Inter, Manrope and DM Mono licences are in `fonts/`.
