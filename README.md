# Alberto Benni’s portfolio

## Projects

Edit [projects.json](projects.json) to change the project list. Set `published` to `true` to show a project or `false` to hide it. The order in the file is the order on the site.

For a new project, copy an entry and set its `repo` to the GitHub repository name. For a team repository, use `owner/repo`, such as `thefffilo/PlaylistCreator`. The title, topic, year, and description are edited here as well. The `figure` field is optional.

A figure’s optional `position` controls which part appears in a cropped preview. The image link opens the full figure.

Set `path` to link a card directly to a public notebook or report on the repository’s `main` branch. Entries can share a repository and each has its own `published` setting.

## Local preview

Run `python3 -m http.server 8000` from this directory and open <http://localhost:8000>.

For GitHub Pages, the publishing source is `main` and `/ (root)` under **Settings → Pages**. The site uses the files in this directory directly.

## Figure credits

- **Carbon-aware HPC.** The chart plots the forecast-driven results from section 10 using the Marconi100 workload and Electricity Maps carbon intensity. [Results notebook](https://github.com/Albenni/Carbon-aware-HPC/blob/main/notebooks/project_results.ipynb) · [Apache 2.0 license](assets/hpc-emissions.LICENSE.txt)
- **Sexism detection with RoBERTa.** The learning curve shows training and validation loss. [Report figure](https://github.com/Albenni/NLP-Project/blob/main/A1/report/learning_curve_roberta_seed456.png) · [MIT license](assets/coursework.LICENSE.txt)
- **Zero- and few-shot sexism detection.** The confusion matrix shows the few-shot Mistral 7B predictions. [Notebook](https://github.com/Albenni/NLP-Project/blob/main/A2/Assignment2_2526.ipynb) · [MIT license](assets/coursework.LICENSE.txt)
- **Swirl correction.** The notebook shows the resized and swirled photo, predicted mask, and reconstruction. The source photo is by Pink Sherbet Photography. [Notebook](https://github.com/Albenni/DL-Project/blob/main/Swirl_correction.ipynb) · [Original photo](https://www.flickr.com/photos/pinksherbet/5777669976/) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · [Notebook MIT license](assets/coursework.LICENSE.txt)
- **Chance creation in Serie A.** The Napoli figure uses StatsBomb Open Data. [SocialNetworkAnalysis report](https://github.com/Albenni/SocialNetworkAnalysis/blob/main/Report/Network_Analysis.pdf) · [MIT license](assets/napoli-network.LICENSE.txt) · [StatsBomb Open Data](https://github.com/hudl/open-data)
- **Book detection with OpenCV.** The comparison shows book detections before and after non-maximum suppression. [Notebook](https://github.com/Albenni/IPCV-Project/blob/main/assignment_module_one.ipynb) · [MIT license](assets/coursework.LICENSE.txt)
- **Pet breed classification with PyTorch.** The figure shows training and validation accuracy during fine-tuning. [Notebook](https://github.com/Albenni/IPCV-Project/blob/main/assignment_module_two.ipynb) · [MIT license](assets/coursework.LICENSE.txt)
