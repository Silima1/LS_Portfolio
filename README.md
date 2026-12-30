# Leonel Olímpio Silima

AI Systems Engineer at LynxMind and PhD researcher at FEUP and INESC TEC, Porto. My work covers model deployment, agent permissions, incident analysis and early warning systems for industrial equipment.

[Portfolio](https://leo-silima.netlify.app/) · [Public CV](CV_LEONEL_2026.pdf) · [LinkedIn](https://www.linkedin.com/in/leonel-silima-4153b1104/) · [INESC TEC](https://inesctec.pt/en/people/leonel-olimpio-silima) · [ORCID](https://orcid.org/0000-0003-0160-5979) · [Leo.ai](https://leo-ai-silima.ltecslets.workers.dev/)

## Engineering and research

| Project | Question | Evidence |
| --- | --- | --- |
| [LAIOP](https://leo-silima.netlify.app/#laiop) | How can an incident assistant protect data and limit access to tools? | Implementation notes on LiteLLM, structured responses and permissions |
| [Pardinus](https://leo-silima.netlify.app/#pardinus) | Can an operator still investigate an incident during a model outage? | Checkmk integration and fallback design |
| [Out-of-distribution detection](https://leo-silima.netlify.app/#benchmark) | Does the preferred detector change with the operating threshold? | [Code and report](https://github.com/Silima1/OOD_DETECTION_CV_PROJECT) with Luís Lucas |
| [Wireless networks](https://leo-silima.netlify.app/#wifi) | How do density and propagation affect delay and throughput? | [Experimental matrix and results](https://github.com/Silima1/ns3-wifi-density-propagation-study) |
| [Credit risk](https://leo-silima.netlify.app/#credit-risk) | How can an analyst inspect a prediction and changes in the population? | [FastAPI and React prototype](https://github.com/Silima1/credit-risk-intelligence-platform) |

The case studies distinguish completed work from proposed experiments. Each proposed experiment appears under **Next test I’d run**. The doctoral research is ongoing.

## Reproducing the chart

The table with the ID `values` in `index.html` stores AUROC and FPR95 from the [combined results](https://github.com/Silima1/OOD_DETECTION_CV_PROJECT/blob/main/results/tables/combined_ood_results.csv). Each pair of detector and test dataset occurs once. CIFAR-10 is the positive class. FPR95 measures acceptance of unfamiliar images at the operating point nearest 95% true positive rate on familiar images. The chart sorts by the unrounded values, then rounds the labels for display. Results describe this experiment, with a simplified STOOD-X implementation and limited training runs.

## Local use and deployment

Open `index.html` directly or serve the project root using `python3 -m http.server 8000 --bind 127.0.0.1`. No build step or package installation is required. Run the optional checks using `node --test tests/portfolio.test.mjs` with Node.js 22 or later.

When updating GitHub, extract the archive into a separate folder. Upload its contents to the repository directory that already contains `index.html`. Preserve the directory structure, any existing deployment settings and unrelated files. Review the changes before committing. Keep private documents and environment variables outside the published directory.

For Netlify, use the directory containing `index.html` as the publish directory. Keep form detection enabled for the form named `contact`. Configure email notifications in the Netlify dashboard and verify delivery after deployment. The local form preview does not submit messages. See [form setup](https://docs.netlify.com/manage/forms/setup/) and [notifications](https://docs.netlify.com/manage/forms/notifications/).

The assistant runs separately on Cloudflare. Its portfolio reader uses plain `h3` headings under `#portfolio` and under the advanced training heading in `#credentials`. Preserve these and the `#research`, `#leo-ai` and `#contacto` anchors when editing.

## Assets

The illustrated header is a decorative mathematical surface. Only the research chart displays study measurements. The portrait and public résumé are included locally. The Inter, Manrope and DM Mono licences are in `fonts/`.
