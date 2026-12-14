# Awesome Self-Hosted AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[English](README.md) | **Bahasa Indonesia**

> AI sumber terbuka yang dapat Anda jalankan di perangkat keras atau server sendiri.

333 proyek di seluruh LLM lokal, antarmuka obrolan, agen, server MCP, RAG, serta pembuatan suara dan gambar. Pekerjaan mingguan memeriksa setiap proyek melalui API GitHub, dan proyek yang diarsipkan, dihapus, atau tidak aktif lebih dari setahun dipindahkan ke [proyek tak terawat](UNMAINTAINED.md).

**333** proyek | **321** aktif dalam 90 hari terakhir | **11.1M** bintang gabungan | **6** tak terawat | diperbarui 2026-12-14

Lihat [tabel kesehatan langsung](LIVE.md) untuk bintang, commit terakhir, dan lisensi setiap proyek.

_Daftar ini diterjemahkan dari [README.md](README.md). Deskripsi yang belum diterjemahkan ditampilkan dalam bahasa Inggris._

## Daftar Isi

- [Agen dan Otomasi](#agen-dan-otomasi) (34)
- [Antarmuka Obrolan](#antarmuka-obrolan) (11)
- [Asisten Coding](#asisten-coding) (27)
- [AI Dokumen dan OCR](#ai-dokumen-dan-ocr) (10)
- [Fine-Tuning dan Pelatihan](#fine-tuning-dan-pelatihan) (10)
- [AI Rumah dan Pribadi](#ai-rumah-dan-pribadi) (13)
- [Pembuatan Gambar dan Video](#pembuatan-gambar-dan-video) (13)
- [Runtime LLM dan Inferensi](#runtime-llm-dan-inferensi) (38)
- [Server dan Gateway MCP](#server-dan-gateway-mcp) (21)
- [Gateway dan Router Model](#gateway-dan-router-model) (11)
- [Observabilitas dan Evaluasi](#observabilitas-dan-evaluasi) (19)
- [RAG dan Basis Data Vektor](#rag-dan-basis-data-vektor) (24)
- [Pencarian dan Pengetahuan](#pencarian-dan-pengetahuan) (14)
- [Suara dan Audio](#suara-dan-audio) (16)
- [Visi dan Multimodal](#visi-dan-multimodal) (5)
- [Agen Suara](#agen-suara) (5)
- [Proyek Baru](#proyek-baru) (36)
- [Source-Available](#source-available) (26)

## Agen dan Otomasi

- [Agent Development Kit](https://github.com/google/adk-python) - Toolkit Python untuk membangun dan mengevaluasi agen LLM, dengan dukungan multi-model.
- [AgentField](https://github.com/Agent-Field/agentfield) - Kerangka kerja untuk agen yang berjalan sebagai layanan backend, dengan run tahan lama dan log audit.
- [AgentScope](https://github.com/agentscope-ai/agentscope) - Kerangka kerja multi-agen dengan tracing, memori, dan penggunaan alat untuk membangun dan menyebarkan agen.
- [Agno](https://github.com/agno-agi/agno) - Kerangka kerja Python untuk membangun sistem multi-agen dengan memori, pengetahuan, dan runtime untuk aplikasi agen.
- [Alook](https://github.com/alookai/alook) - Obrolan grup lokal tempat orang dan agen coding seperti Claude Code, Codex, dan Cursor bekerja bersama.
- [AnyModelBot](https://github.com/modelflare-ai/AnyModelBot) - Aplikasi agen AI pribadi dengan skill dan ruang kerja yang dapat digunakan ulang, siap di-deploy dengan Docker.
- [Botpress](https://github.com/botpress/botpress) - Platform untuk membangun dan menghosting sendiri chatbot serta agen AI percakapan dengan pembuat alur kerja visual.
- [browser-use](https://github.com/browser-use/browser-use) - Pustaka yang memungkinkan agen LLM mengoperasikan browser sungguhan untuk menyelesaikan tugas web.
- [CrewAI](https://github.com/crewAIInc/crewAI) - Kerangka kerja untuk mengorkestrasi tim agen AI berbasis peran di dalam lingkungan Python Anda sendiri.
- [Cua](https://github.com/trycua/cua) - Sandbox, SDK, dan benchmark untuk menjalankan agen computer-use terhadap lingkungan desktop.
- [DeerFlow](https://github.com/bytedance/deer-flow) - Harness agen yang mengoordinasikan sub-agen, eksekusi sandbox, dan memori untuk tugas jangka panjang.
- [Deft](https://github.com/Maneek21/Deft) - Ruang kerja tim untuk obrolan, tugas, dan dokumen di Docker Compose, dapat diperluas dengan agen coding.
- [Forge](https://github.com/antoinezambelli/forge) - Kerangka kerja Python untuk pemanggilan alat dan alur kerja multi-langkah pada LLM yang dihosting sendiri.
- [Hermes Agent](https://github.com/NousResearch/hermes-agent) - Agen otonom di sisi server yang menyimpan memori persisten dan menyempurnakan perilakunya.
- [Julep](https://github.com/julep-ai/julep) - Platform server untuk alur kerja agen stateful dengan memori, alat, percabangan, dan tugas berjalan lama.
- [Kortix](https://github.com/kortix-ai/CompanyOS) - CompanyOS sumber terbuka: agen, skill, dan flow sebagai file dalam satu repo git, setiap sesi di komputer cloud sendiri.
- [kwant](https://github.com/alexsergivan/kwant) - Tim agen AI dengan ruang kerja, serah terima, persetujuan, dan rutinitas dalam satu binary Rust.
- [Langflow](https://github.com/langflow-ai/langflow) - Pembuat visual untuk agen AI dan alur kerja RAG di Python, dengan setiap alur ditampilkan sebagai API.
- [LangGraph](https://github.com/langchain-ai/langgraph) - Pustaka untuk membangun alur kerja agen stateful yang berjalan lama sebagai grafik dengan checkpointing.
- [Letta](https://github.com/letta-ai/letta) - Server untuk agen stateful yang menyimpan memori jangka panjang dan berjalan sebagai layanan persisten.
- [mem0](https://github.com/mem0ai/mem0) - Lapisan memori untuk asisten AI yang menyimpan dan mengambil fakta pengguna di seluruh sesi.
- [Microsandbox](https://github.com/superradcompany/microsandbox) - Runtime microVM lokal yang mengisolasi agen AI dan beban kerja tidak tepercaya dalam eksekusi sandbox.
- [Open Interpreter](https://github.com/OpenInterpreter/open-interpreter) - Antarmuka bahasa alami yang memungkinkan LLM menjalankan kode dan perintah shell di komputer Anda sendiri.
- [open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) - Runtime agen TypeScript yang dapat dihosting sendiri dengan persetujuan dan catatan eksekusi terverifikasi.
- [OpenManus](https://github.com/FoundationAgents/OpenManus) - Kerangka kerja agen serbaguna yang menjalankan alat dan browser di komputer Anda sendiri.
- [OpenShell](https://github.com/NVIDIA/OpenShell) - Runtime untuk agen otonom yang memberlakukan batas eksekusi berbasis kebijakan, dengan CLI.
- [Orkas](https://github.com/Orkas-AI/Orkas) - Ruang kerja desktop yang mengubah tujuan menjadi tugas dan mengoordinasikan agen spesialis di sekitar file proyek lokal.
- [Paperclip](https://github.com/paperclipai/paperclip) - Aplikasi MIT sumber terbuka untuk mengoordinasikan agen AI di berbagai proyek, tugas, dan alur kerja.
- [Pydantic AI](https://github.com/pydantic/pydantic-ai) - Kerangka kerja agen Python yang type-safe dengan pemanggilan alat yang independen dari model dan output terstruktur.
- [SandBase Harness](https://github.com/sandbaseai/sandbase-harness) - Runtime agen yang dapat dihosting sendiri dengan sesi sandbox, memori persisten, replay audit, dan integrasi alat MCP.
- [Sim](https://github.com/simstudioai/sim) - Pembuat alur kerja visual untuk agen dan alur LLM yang dapat dihosting sendiri dengan Docker.
- [Steel Browser](https://github.com/steel-dev/steel-browser) - Sandbox browser sumber terbuka dengan API yang memungkinkan agen AI menjalankan sesi otomatisasi web.
- [Trigger.dev](https://github.com/triggerdotdev/trigger.dev) - Kerangka kerja tugas latar belakang TypeScript untuk tugas AI jangka panjang dengan retry dan pemantauan eksekusi.
- [Zep](https://github.com/getzep/zep) - Layanan memori yang menyimpan dan mengambil fakta serta riwayat percakapan untuk agen AI dari waktu ke waktu.

## Antarmuka Obrolan

- [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) - Aplikasi yang dihosting sendiri untuk mengobrol dengan dokumen menggunakan model lokal atau cloud dan RAG bawaan.
- [big-AGI](https://github.com/enricoros/big-AGI) - Aplikasi obrolan multi-model dengan persona dan alat yang dapat dihosting sendiri untuk pengguna tingkat lanjut.
- [Chatbox](https://github.com/chatboxai/chatbox) - Klien desktop dan web lintas platform untuk mengobrol dengan API LLM lokal dan jarak jauh.
- [Cherry Studio](https://github.com/CherryHQ/cherry-studio) - Klien desktop untuk mengobrol dengan banyak penyedia LLM, dengan basis pengetahuan dan pencarian dokumen lokal.
- [HuggingChat (self-hosted)](https://github.com/huggingface/chat-ui) - Aplikasi web obrolan yang dapat dihosting sendiri dan terhubung ke endpoint model yang kompatibel dengan OpenAI.
- [Jan](https://github.com/janhq/jan) - Aplikasi desktop sumber terbuka untuk menjalankan model lokal dan mengobrol dengan penyedia cloud.
- [LibreChat](https://github.com/danny-avila/LibreChat) - UI obrolan multi-penyedia dengan plugin, unggah file, dan agen yang berjalan di Docker di server Anda.
- [NextChat](https://github.com/ChatGPTNextWeb/NextChat) - Klien obrolan web ringan untuk banyak penyedia LLM, dapat dijalankan sebagai satu container.
- [Perplexica](https://github.com/ItzCrazyKns/Perplexica) - Mesin pencari yang menjawab dengan AI, yang mengutip sumber web dan berjalan dengan model lokal atau cloud.
- [SillyTavern](https://github.com/SillyTavern/SillyTavern) - Frontend web yang dapat disesuaikan untuk mengobrol dan bermain peran dengan LLM lokal atau jarak jauh.
- [text-generation-webui](https://github.com/oobabooga/text-generation-webui) - UI web Gradio untuk menjalankan model lokal melalui backend llama.cpp, Transformers, dan ExLlama.

## Asisten Coding

- [AiderDesk](https://github.com/hotovo/aider-desk) - Aplikasi desktop yang menggabungkan asisten coding Aider dengan UI, mode agen, dan dukungan MCP.
- [Archon](https://github.com/coleam00/Archon) - Mesin alur kerja YAML yang membuat proses agen coding dapat diulang dari perencanaan hingga validasi.
- [Claude Code Local](https://github.com/nicedreamzapp/claude-code-local) - Server MLX yang mengekspos API Anthropic Messages agar Claude Code berjalan pada model lokal.
- [Cline](https://github.com/cline/cline) - Agen VS Code yang merencanakan dan mengedit kode menggunakan kunci API model yang Anda berikan.
- [Codex CLI](https://github.com/openai/codex) - Agen coding terminal lokal yang membaca, mengedit, dan menjalankan kode di dalam repositori Anda.
- [Continue](https://github.com/continuedev/continue) - Ekstensi IDE untuk pelengkapan otomatis, obrolan, dan pengeditan agentic terhadap model lokal atau yang dihosting.
- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) - Harness agen berbasis plugin untuk model DeepSeek dengan UI Web lokal.
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Agen terminal sumber terbuka untuk tugas coding dan shell, dibangun berdasarkan model Google Gemini.
- [goose](https://github.com/block/goose) - Agen coding di mesin yang menjalankan alat shell, file, dan ekstensi dengan model apa pun yang didukung.
- [Goose](https://github.com/aaif-goose/goose) - Agen pengembangan di mesin yang mengedit file dan menjalankan tugas, dengan dukungan alat yang dapat diperluas.
- [gptme](https://github.com/gptme/gptme) - Agen terminal dengan alat lokal yang menulis kode, menjalankan perintah shell, dan menjelajahi web.
- [Happier](https://github.com/happier-dev/happier) - Aplikasi terenkripsi end-to-end untuk mengorkestrasi Claude Code, Codex, dan agen coding lain.
- [jcode](https://github.com/1jehuang/jcode) - Harness coding Rust untuk agen yang dirancang menjalankan banyak sesi agen sekaligus.
- [Kilo Code](https://github.com/Kilo-Org/kilocode) - Agen coding sumber terbuka untuk VS Code dan terminal, dengan kunci model bawaan Anda sendiri.
- [Mistral Vibe](https://github.com/mistralai/mistral-vibe) - Agen coding baris perintah ringan dari Mistral untuk alur kerja pengembangan lokal.
- [Open Code Review](https://github.com/alibaba/open-code-review) - CLI peninjauan kode yang menggabungkan proses analisis deterministik dengan agen LLM.
- [OpenCode](https://github.com/anomalyco/opencode) - Agen coding otonom berbasis terminal untuk mengedit dan menjalankan kode dari baris perintah.
- [OpenHands](https://github.com/All-Hands-AI/OpenHands) - Platform untuk agen perangkat lunak AI yang mengedit kode, menjalankan perintah, dan menjelajah di dalam sandbox.
- [Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) - Aplikasi desktop yang menjalankan Claude Code, Codex, dan agen coding lain di git worktree paralel.
- [Pi](https://github.com/earendil-works/pi) - Toolkit agen coding terminal modular dengan lapisan model terpadu dan TUI serta frontend web.
- [PR-Agent (Qodo)](https://github.com/qodo-ai/pr-agent) - Peninjau pull request AI yang berjalan di GitHub, GitLab, Bitbucket, dan Azure DevOps.
- [Qwen Code](https://github.com/QwenLM/qwen-code) - Agen coding terminal yang disesuaikan untuk model Qwen dan kompatibel dengan API bergaya OpenAI lainnya.
- [screenshot-to-code](https://github.com/abi/screenshot-to-code) - Mengubah tangkapan layar, maket, dan desain Figma menjadi kode frontend menggunakan model bahasa visual.
- [Sno Station](https://github.com/sno-ai/sno-station) - Menjalankan Codex, Claude Code, Cursor, Hermes Agent, dan OpenClaw sebagai satu tim di komputer Anda.
- [SWE-agent](https://github.com/SWE-agent/SWE-agent) - Agen rekayasa perangkat lunak yang menyelesaikan issue GitHub dengan mengedit dan menjalankan kode.
- [T3 Code](https://github.com/pingdotgg/t3code) - GUI web dan desktop minimal untuk menjalankan agen coding seperti Codex dan Claude Code.
- [Trina AX](https://github.com/trina-app/trina-ax) - Server tim yang menjalankan Claude Code dan Codex pada file perusahaan bersama dengan izin folder per orang.

## AI Dokumen dan OCR

- [Docling](https://github.com/docling-project/docling) - Mengurai PDF, DOCX, PPTX, dan HTML menjadi Markdown atau JSON terstruktur, dengan OCR dan pemulihan tabel.
- [GLM-OCR](https://github.com/zai-org/GLM-OCR) - Model OCR terbuka dan kode dari Z.ai untuk pengenalan teks, tabel, dan rumus pada gambar dokumen.
- [kordoc](https://github.com/chrisryugj/kordoc) - Mengonversi file HWP, HWPX, PDF, dan Office ke Markdown, dengan CLI dan server MCP.
- [LiteParse](https://github.com/run-llama/liteparse) - Pengurai dokumen yang cepat, lokal, dan tanpa model untuk mengekstraksi teks dan tata letak dari dokumen.
- [Marker](https://github.com/datalab-to/marker) - Mengonversi PDF dan dokumen lain ke Markdown, dengan ekstraksi tabel dan pembersihan LLM opsional.
- [MarkItDown (Microsoft)](https://github.com/microsoft/markitdown) - Alat baris perintah dan Python yang mengonversi file Office, PDF, dan gambar menjadi Markdown.
- [OpenContracts](https://github.com/Open-Source-Legal/OpenContracts) - Platform yang dapat dihosting sendiri untuk menganotasi dokumen hukum dengan pencarian semantik dan analisis kontrak.
- [OpenMed](https://github.com/maziyarpanahi/openmed) - Aplikasi layanan kesehatan lokal untuk menghilangkan identitas teks klinis dan mengekstraksi entitas medis.
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) - Toolkit OCR dengan deteksi teks, pengenalan, dan analisis tata letak yang dapat dijalankan sebagai layanan lokal.
- [Unstructured](https://github.com/Unstructured-IO/unstructured) - Toolkit ETL dan API yang mengurai dokumen kompleks menjadi elemen terstruktur untuk alur pemrosesan model bahasa.

## Fine-Tuning dan Pelatihan

- [Axolotl](https://github.com/axolotl-ai-cloud/axolotl) - Toolkit berbasis konfigurasi untuk fine-tuning penuh dan LoRA serta pelatihan preferensi pada GPU Anda sendiri.
- [H2O LLM Studio](https://github.com/h2oai/h2o-llmstudio) - GUI no-code untuk melakukan fine-tuning LLM dengan pelatihan terawasi dan pemodelan reward.
- [LLaMA-Factory](https://github.com/hiyouga/LlamaFactory) - Kerangka kerja terpadu untuk melakukan fine-tuning 100+ LLM dan VLM dengan metode LoRA, QLoRA, dan RLHF.
- [LLaMA-Factory](https://github.com/hiyouga/LLaMA-Factory) - UI web dan CLI untuk melakukan fine-tuning LLM dengan SFT, DPO, ORPO, dan KTO.
- [MergeKit](https://github.com/arcee-ai/mergekit) - Alat CLI untuk menggabungkan model bahasa terlatih dengan resep penggabungan yang dapat dikonfigurasi.
- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) - Alur segmentasi baris perintah yang mengonfigurasi dan melatih modelnya sendiri untuk kumpulan data pencitraan medis.
- [OneTrainer](https://github.com/Nerogar/OneTrainer) - Aplikasi GUI untuk melatih model gambar difusi seperti SD 1.5, SDXL, dan FLUX.
- [Oumi](https://github.com/oumi-ai/oumi) - Platform CLI untuk melakukan fine-tuning, mengevaluasi, dan menerapkan LLM terbuka serta VLM.
- [Soup](https://github.com/MakazhanAlpamys/Soup) - Melakukan fine-tuning LLM dari satu file YAML, dengan streaming lapisan untuk GPU dengan memori terbatas.
- [TRL](https://github.com/huggingface/trl) - Pustaka untuk pasca-pelatihan model bahasa dengan SFT, DPO, dan GRPO di atas Transformers.

## AI Rumah dan Pribadi

- [AI Novel Writer](https://github.com/EthanYoQ/AI-Novel-Writer) - Workbench desktop lokal untuk menyusun fiksi panjang dengan karakter, worldbuilding, dan rencana bab.
- [AionsHome](https://github.com/death34018-hue/AionsHome) - Pendamping AI yang dihosting sendiri dengan memori jangka panjang, interaksi suara, dan penglihatan berbasis kamera.
- [AIRI](https://github.com/moeru-ai/airi) - Platform pendamping AI yang dihosting sendiri dengan karakter Live2D dan percakapan suara real-time.
- [AstrBot](https://github.com/AstrBotDevs/AstrBot) - Kerangka kerja agen dan server bot yang menghubungkan LLM ke banyak platform perpesanan.
- [DeepTutor](https://github.com/HKUDS/DeepTutor) - Sistem bimbingan multi-agen yang menyesuaikan pelajaran dengan peserta didik melalui alur kerja interaktif.
- [Home Assistant](https://github.com/home-assistant/core) - Platform otomatisasi rumah dengan asisten suara lokal dan agen percakapan LLM.
- [Khoj](https://github.com/khoj-ai/khoj) - Asisten pribadi yang dapat dihosting sendiri untuk obrolan, pencarian, dan otomatisasi pada catatan dan dokumen Anda.
- [llmfit](https://github.com/AlexsJones/llmfit) - Alat terminal yang menilai model lokal mana yang sesuai dengan CPU, GPU, dan RAM Anda sebelum Anda mengunduhnya.
- [nanobot](https://github.com/HKUDS/nanobot) - Agen AI pribadi yang ringan dengan UI web bawaan, perutean model, dukungan MCP, dan saluran obrolan.
- [Octop](https://github.com/TencentCloud/Octop) - Asisten AI yang dihosting sendiri untuk beberapa pengguna, menjalankan beberapa agen secara berdampingan.
- [OGAM](https://github.com/off-grid-ai/OGAM) - Aplikasi AI offline untuk ponsel dan Mac: obrolan, visi, suara, dan pembuatan gambar dengan model lokal.
- [OpenClaw](https://github.com/openclaw/openclaw) - Asisten AI pribadi lokal yang menghubungkan saluran obrolan ke agen di komputer Anda.
- [RuView](https://github.com/ruvnet/RuView) - Perangkat lunak dan firmware yang mendeteksi keberadaan, postur, dan tanda vital dari sinyal WiFi.

## Pembuatan Gambar dan Video

- [AI Toolkit](https://github.com/ostris/ai-toolkit) - Skrip dan UI untuk melatih LoRA dan fine-tuning pada model difusi dan video.
- [ComfyUI](https://github.com/comfyanonymous/ComfyUI) - Antarmuka berbasis node dan mesin untuk menjalankan alur kerja gambar dan video difusi secara lokal.
- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) - Editor berbasis node dan server untuk membangun dan menjalankan alur kerja gambar dan video difusi secara lokal.
- [DiffSynth-Studio](https://github.com/modelscope/DiffSynth-Studio) - Mesin difusi untuk pembuatan gambar dan video dengan inferensi lokal yang dioptimalkan memori.
- [Diffusers](https://github.com/huggingface/diffusers) - Pustaka pipeline difusi dan penjadwal untuk pembuatan gambar, video, dan audio di PyTorch.
- [InvokeAI](https://github.com/invoke-ai/InvokeAI) - Studio pembuatan gambar kreatif dengan UI browser, pengeditan canvas, dan manajemen model.
- [iris.c](https://github.com/antirez/iris.c) - Mesin inferensi pure C untuk model pembuatan gambar FLUX.2.
- [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) - Alur kerja yang menghasilkan video pendek dari suatu topik, mencakup naskah, rekaman video, dan voiceover.
- [MOSS-Image](https://github.com/OpenMOSS/MOSS-Image) - Kode resmi untuk MOSS-Image, transformer difusi 5B-parameter untuk menghasilkan gambar berkualitas tinggi.
- [Phosphene](https://github.com/mrbizarro/Phosphene) - Studio video, gambar, dan musik AI yang berjalan lokal di Mac Apple Silicon.
- [sd-scripts](https://github.com/kohya-ss/sd-scripts) - Skrip pelatihan dan fine-tuning untuk Stable Diffusion dan model gambar terkait.
- [SD.Next](https://github.com/vladmandic/sdnext) - WebUI untuk pembuatan gambar dan video dengan banyak model difusi dan beberapa backend perangkat keras.
- [stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp) - Inferensi C/C++ untuk Stable Diffusion, FLUX, dan model gambar lain tanpa memerlukan stack Python.

## Runtime LLM dan Inferensi

- [Aphrodite Engine](https://github.com/aphrodite-engine/aphrodite-engine) - Mesin inferensi LLM berskala besar dengan API REST dan dukungan LoRA, yang merupakan fork dari vLLM.
- [Colibri](https://github.com/JustVugg/colibri) - Mesin C tanpa dependensi yang menjalankan model mixture-of-experts besar secara lokal dengan men-stream pakar dari disk.
- [distributed-llama](https://github.com/b4rtaz/distributed-llama) - Menjalankan satu LLM di beberapa perangkat rumah melalui jaringan, sehingga penambahan mesin mempercepat inferensi.
- [ds4](https://github.com/antirez/ds4) - Mesin inferensi lokal native untuk model DeepSeek 4 Flash dan Pro pada GPU Metal, CUDA, dan ROCm.
- [ExecuTorch](https://github.com/pytorch/executorch) - Runtime PyTorch dan toolchain untuk men-deploy model ke perangkat keras mobile, embedded, dan edge.
- [ExLlamaV3](https://github.com/turboderp-org/exllamav3) - Pustaka inferensi untuk menjalankan LLM terkuantisasi secara efisien pada GPU NVIDIA konsumen.
- [exo](https://github.com/exo-explore/exo) - Sistem peer-to-peer yang menggabungkan perangkat pada jaringan lokal untuk menjalankan satu model yang lebih besar.
- [GPUStack](https://github.com/gpustack/gpustack) - Manajer klaster GPU yang menempatkan dan menjalankan server model seperti vLLM dan SGLang di seluruh mesin Anda.
- [ik_llama.cpp](https://github.com/ikawrakow/ik_llama.cpp) - Fork llama.cpp dengan jenis kuantisasi tercanggih dan inferensi GPU dan CPU hibrida yang lebih cepat.
- [KTransformers](https://github.com/kvcache-ai/ktransformers) - Kerangka inferensi yang memindahkan pakar MoE ke CPU agar model besar dapat berjalan di GPU sederhana.
- [Lemonade](https://github.com/lemonade-sdk/lemonade) - Server LLM lokal dengan API yang kompatibel dengan OpenAI yang menggunakan akselerasi GPU dan NPU.
- [Llama Stack](https://github.com/meta-llama/llama-stack) - Server dengan API terpadu untuk inferensi, RAG, agen, dan keamanan yang menjalankan Llama dan model lainnya.
- [llama-swap](https://github.com/mostlygeek/llama-swap) - Proxy ringan yang beralih antara llama.cpp, vLLM, dan server model lainnya per permintaan.
- [llama.cpp](https://github.com/ggml-org/llama.cpp) - Mesin inferensi C dan C++ untuk menjalankan model GGUF pada CPU dan GPU di banyak backend.
- [llamafile](https://github.com/mozilla-ai/llamafile) - File executable tunggal yang menggabungkan model dengan llama.cpp agar berjalan lokal di banyak komputer.
- [llm-d](https://github.com/llm-d/llm-d) - Kerangka kerja native Kubernetes untuk inferensi LLM terdistribusi yang menyebarkan layanan ke seluruh node klaster.
- [LMDeploy](https://github.com/InternLM/lmdeploy) - Toolkit untuk mengkuantisasi, men-deploy, dan menyajikan LLM, dengan inferensi 4-bit dan server API.
- [LocalAI](https://github.com/mudler/LocalAI) - Server yang kompatibel dengan OpenAI yang menjalankan model teks, gambar, dan audio pada perangkat keras lokal.
- [Magnitude](https://github.com/magnitudedev/magnitude) - Mesin inferensi yang menyetel kernel untuk menemukan cara tercepat menjalankan setiap model.
- [mistral.rs](https://github.com/EricLBuehler/mistral.rs) - Mesin inferensi LLM Rust dengan server yang kompatibel dengan OpenAI dan dukungan kuantisasi.
- [MLC LLM](https://github.com/mlc-ai/mlc-llm) - Penyebaran LLM berbasis kompilator yang menjalankan model secara asli di ponsel, browser, dan GPU desktop.
- [mlx-lm](https://github.com/ml-explore/mlx-lm) - Jalankan dan sesuaikan model bahasa pada Apple Silicon dengan kerangka kerja MLX.
- [MNN](https://github.com/alibaba/MNN) - Runtime inferensi ringan dari Alibaba untuk menjalankan dan melatih jaringan saraf pada perangkat.
- [ninfer](https://github.com/Neroued/ninfer) - Mesin inferensi GPU tunggal untuk checkpoint model dan GPU tertentu, dengan CLI dan server.
- [NVIDIA Dynamo](https://github.com/ai-dynamo/dynamo) - Server inferensi terdistribusi berskala pusat data NVIDIA yang mengorkestrasi mesin-mesin seperti vLLM dan SGLang.
- [Ollama](https://github.com/ollama/ollama) - Runtime model lokal dengan CLI dan API HTTP untuk menarik dan menyajikan LLM open weight.
- [omlx](https://github.com/jundot/omlx) - Server LLM lokal untuk Apple Silicon yang membatch permintaan, cache di SSD, dan berjalan dari menu bar.
- [RamaLama](https://github.com/containers/ramalama) - CLI pengembang yang menjalankan model lokal di dalam container, mendeteksi GPU, dan menarik image yang cocok.
- [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) - Server LLM lokal untuk Apple Silicon dengan API yang kompatibel dengan OpenAI dan Anthropic serta continuous batching.
- [SGLang](https://github.com/sgl-project/sglang) - Kerangka kerja serving untuk LLM dan model multimodal dengan pembuatan terstruktur dan prefix caching.
- [shimmy](https://github.com/Michael-A-Kuykendall/shimmy) - Server inferensi Rust single binary dengan API yang kompatibel dengan OpenAI untuk model GGUF dan SafeTensors.
- [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM) - Backend dan runtime inferensi terbuka untuk menyajikan LLM secara efisien pada GPU NVIDIA.
- [Text Embeddings Inference (Hugging Face)](https://github.com/huggingface/text-embeddings-inference) - Server inferensi untuk model embedding, reranking, dan klasifikasi dengan batching berbasis token.
- [Triton Inference Server](https://github.com/triton-inference-server/server) - Server model yang menjalankan model dari banyak kerangka kerja pada GPU dan CPU dengan batching dinamis.
- [Unsloth](https://github.com/unslothai/unsloth) - Toolkit pelatihan yang mempercepat LoRA dan fine-tuning penuh LLM terbuka pada GPU Anda sendiri.
- [vLLM](https://github.com/vllm-project/vllm) - Mesin serving LLM dengan throughput tinggi, paged attention, dan server yang kompatibel dengan OpenAI.
- [vLLM Production Stack](https://github.com/vllm-project/production-stack) - Stack penyebaran Kubernetes untuk vLLM yang menambahkan penskalaan dan pemantauan otomatis di sekitar mesin.
- [Xinference](https://github.com/xorbitsai/inference) - Platform penyajian model yang menyajikan LLM, embedding, dan model ucapan melalui satu API.

## Server dan Gateway MCP

- [agentgateway](https://github.com/agentgateway/agentgateway) - Proxy Rust untuk lalu lintas agen yang mendukung protokol MCP dan A2A.
- [AI Memory](https://github.com/akitaonrails/ai-memory) - Server memori Rust dan klien MCP yang memberi CLI coding kemampuan mengingat jangka panjang.
- [AnythingMCP](https://github.com/HelpCode-ai/anythingmcp) - Mengubah API REST, GraphQL, SOAP, dan SQL menjadi alat MCP di balik satu gateway.
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) - Server MCP yang memungkinkan agen coding mengontrol dan memeriksa instans Chrome lokal melalui DevTools.
- [cocoindex-code](https://github.com/cocoindex-io/cocoindex-code) - CLI pencarian kode lokal yang memahami AST dan server MCP yang didukung oleh indeks SQLite embedded.
- [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) - Server MCP berbasis C yang mengindeks repositori menjadi knowledge graph bertipe yang tersimpan secara lokal.
- [DesktopCommander MCP](https://github.com/wonderwhy-er/DesktopCommanderMCP) - Server MCP yang memberikan kontrol terminal, pencarian file, dan pengeditan file berbasis diff kepada klien AI.
- [Docker MCP Gateway](https://github.com/docker/mcp-gateway) - Menjalankan server MCP di container terisolasi dan menampilkannya kepada klien melalui satu gateway.
- [FastMCP](https://github.com/PrefectHQ/fastmcp) - Kerangka kerja Python untuk membangun server dan klien MCP.
- [Firecrawl MCP Server](https://github.com/firecrawl/firecrawl-mcp-server) - Server MCP resmi untuk pencarian, scraping, crawling, dan ekstraksi Firecrawl, dengan dukungan Docker.
- [GitHub MCP Server](https://github.com/github/github-mcp-server) - Server MCP resmi yang menampilkan repositori, isu, dan permintaan pull GitHub kepada klien AI.
- [Korean Law MCP](https://github.com/chrisryugj/korean-law-mcp) - Server MCP dan CLI untuk menelusuri undang-undang resmi, preseden, dan peraturan administratif Korea.
- [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) - Add-on Blender dan server MCP yang memungkinkan agen LLM membuat dan memodifikasi adegan 3D.
- [mcp-context-forge](https://github.com/IBM/mcp-context-forge) - Gateway dan registri yang menggabungkan layanan MCP dan REST dengan autentikasi, rate limit, dan UI admin.
- [mcp-proxy (sparfenyuk)](https://github.com/sparfenyuk/mcp-proxy) - Menghubungkan server MCP stdio ke transport SSE atau HTTP streaming dan sebaliknya.
- [mcp-proxy (TBXark)](https://github.com/TBXark/mcp-proxy) - Menggabungkan beberapa server MCP di balik satu endpoint dengan perutean berbasis konfigurasi.
- [mcp-use](https://github.com/mcp-use/mcp-use) - Kerangka kerja untuk membangun klien dan agen MCP, dengan SDK Python dan TypeScript.
- [Mobile MCP](https://github.com/mobile-next/mobile-mcp) - Server MCP yang mengotomatiskan dan memeriksa simulator, emulator, dan perangkat nyata iOS dan Android.
- [Playwright MCP](https://github.com/microsoft/playwright-mcp) - Server MCP yang memberikan kontrol browser kepada klien LLM melalui snapshot aksesibilitas Playwright.
- [thunderbird-mcp](https://github.com/TKasperczyk/thunderbird-mcp) - Server MCP yang memberikan akses kepada asisten AI ke email, kontak, dan kalender Thunderbird.
- [Unla](https://github.com/AmoyLab/Unla) - Gateway yang mengubah API HTTP dan server MCP yang sudah ada menjadi endpoint MCP dengan konsol web.

## Gateway dan Router Model

- [Arch Gateway](https://github.com/katanemo/archgw) - Proxy edge yang dibangun di Envoy yang merutekan dan mengamankan lalu lintas LLM di seluruh penyedia model.
- [Bifrost](https://github.com/maximhq/bifrost) - Gateway LLM berbasis Go dengan failover, load balancing, dan API kompatibel OpenAI.
- [Claude Code Router](https://github.com/musistudio/claude-code-router) - Router lokal yang mengarahkan permintaan agen coding ke berbagai penyedia model berdasarkan aturan.
- [CliRelay](https://github.com/kittors/CliRelay) - Gateway yang dapat dihosting sendiri yang menyediakan satu API bagi CLI coding ke berbagai penyedia model.
- [Envoy AI Gateway](https://github.com/envoyproxy/ai-gateway) - Gateway berbasis Envoy yang merutekan dan mengamankan lalu lintas ke berbagai penyedia LLM.
- [Headroom](https://github.com/chopratejas/headroom) - Proxy yang memampatkan output alat, log, dan potongan hasil retrieval untuk mengurangi penggunaan token agen AI.
- [Higress (Alibaba)](https://github.com/alibaba/higress) - Gateway API native-AI yang menambahkan perutean model dan plugin AI di atas Envoy.
- [LLM (Simon Willison)](https://github.com/simonw/llm) - Alat baris perintah untuk memberi prompt ke banyak model lokal maupun yang dihosting melalui satu antarmuka.
- [New API](https://github.com/QuantumNous/new-api) - Gateway model AI yang menempatkan banyak penyedia upstream di balik satu kunci dengan kuota dan penagihan.
- [optillm](https://github.com/algorithmicsuperintelligence/optillm) - Proxy inferensi pengoptimal yang menambahkan perutean, penyeimbangan beban, dan failover di berbagai penyedia LLM.
- [Switchyard](https://github.com/NVIDIA-NeMo/Switchyard) - Proxy Rust yang merutekan lalu lintas ke berbagai penyedia LLM sambil menjaga kompatibilitas API OpenAI dan Anthropic.

## Observabilitas dan Evaluasi

- [agentsview](https://github.com/kenn-io/agentsview) - Pencarian, analitik, serta statistik token dan biaya lokal untuk sesi agen coding.
- [Aim](https://github.com/aimhubio/aim) - Pelacak eksperimen yang dapat dihosting sendiri dengan UI web untuk membandingkan banyak run pelatihan.
- [ChainForge](https://github.com/ianarawjo/ChainForge) - Lingkungan visual berbasis node untuk membandingkan prompt dan output model di banyak LLM.
- [DeepEval](https://github.com/confident-ai/deepeval) - Kerangka evaluasi bergaya Pytest untuk aplikasi LLM dengan metrik untuk output RAG dan agen.
- [Future AGI](https://github.com/future-agi/future-agi) - Platform yang dapat dihosting sendiri untuk tracing, evaluasi, simulasi, dan guardrail di aplikasi LLM dan agen.
- [Garak (NVIDIA)](https://github.com/NVIDIA/garak) - Pemindai kerentanan LLM berbasis CLI yang menguji model terhadap prompt injection dan kebocoran data.
- [Harbor](https://github.com/harbor-framework/harbor) - Kerangka kerja untuk menjalankan evaluasi agen dan membangun lingkungan reinforcement learning dari CLI.
- [Helicone](https://github.com/helicone/helicone) - Gateway observabilitas LLM yang mencatat permintaan, biaya, dan latensi melalui proxy yang Anda hosting sendiri.
- [iFixAi](https://github.com/ifixai-ai/iFixAi) - Kerangka audit agen berbasis baris perintah yang menjalankan pemeriksaan adversarial dan menghasilkan laporan berskor.
- [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) - Kerangka evaluasi LLM dan agen dengan solver, scorer, dan eksekusi alat dalam sandbox.
- [LangWatch](https://github.com/langwatch/langwatch) - Platform pemantauan dan evaluasi LLM dengan tracing, dataset, dan manajemen prompt untuk aplikasi AI.
- [LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness) - Kerangka kerja untuk menjalankan rangkaian benchmark standar pada model bahasa secara lokal.
- [MLflow](https://github.com/mlflow/mlflow) - Platform siklus hidup ML dengan tracing, versioning prompt, dan evaluasi untuk aplikasi LLM.
- [OpenLIT](https://github.com/openlit/openlit) - Observabilitas native OpenTelemetry untuk aplikasi LLM, dengan tracing, pelacakan biaya, dan metrik GPU.
- [OpenLLMetry](https://github.com/traceloop/openllmetry) - Instrumentasi OpenTelemetry untuk panggilan LLM dan basis data vektor, diekspor ke backend apa pun.
- [Opik](https://github.com/comet-ml/opik) - Platform tracing dan evaluasi LLM sumber terbuka dengan deployment Docker yang dapat dihosting sendiri.
- [Pezzo](https://github.com/pezzolabs/pezzo) - Platform LLMOps sumber terbuka untuk versioning prompt, pengiriman, dan observabilitas.
- [Promptfoo](https://github.com/promptfoo/promptfoo) - CLI dan pustaka untuk mengevaluasi prompt, model, dan output RAG dengan asersi pengujian.
- [SkillSpector (NVIDIA)](https://github.com/NVIDIA/SkillSpector) - Pemindai keamanan yang memeriksa skill agen dan alat MCP terhadap risiko prompt injection dan eksfiltrasi data.

## RAG dan Basis Data Vektor

- [Chroma](https://github.com/chroma-core/chroma) - Basis data embedding untuk aplikasi LLM dengan server satu node serta klien Python dan JS.
- [Cognee](https://github.com/topoteretes/cognee) - Mesin pengetahuan yang membangun memori graf dan vektor dari dokumen untuk agen.
- [Graphiti](https://github.com/getzep/graphiti) - Kerangka kerja untuk membangun knowledge graph temporal dari data agen dan pengguna untuk retrieval.
- [Haystack](https://github.com/deepset-ai/haystack) - Kerangka kerja Python untuk membangun pipeline pencarian dan RAG dari komponen yang dapat ditukar.
- [HelixDB](https://github.com/HelixDB/helix-db) - Basis data graf dengan pencarian vektor dan teks lengkap bawaan, ditulis dalam Rust di object storage.
- [Hindsight](https://github.com/vectorize-io/hindsight) - Layanan memori jangka panjang yang dapat dihosting sendiri untuk agen AI, dengan integrasi untuk berbagai kerangka agen.
- [Infinity (AI Database)](https://github.com/infiniflow/infinity) - Server basis data native-AI yang menawarkan pencarian hybrid dense, sparse, dan teks lengkap untuk aplikasi LLM.
- [LanceDB](https://github.com/lancedb/lancedb) - Basis data vektor multimodal embedded yang menyimpan tabel di disk lokal atau object storage.
- [LightRAG](https://github.com/HKUDS/LightRAG) - Sistem retrieval berbasis graf yang mengindeks entitas dan relasi untuk kueri RAG yang lebih cepat.
- [LlamaIndex](https://github.com/run-llama/llama_index) - Kerangka data yang menghubungkan dokumen privat ke LLM melalui indeks dan retriever.
- [MaxKB](https://github.com/1Panel-dev/MaxKB) - Platform basis pengetahuan dan agen untuk chatbot RAG serta otomasi alur kerja di atas dokumen Anda sendiri.
- [MemPalace](https://github.com/MemPalace/mempalace) - Sistem memori AI lokal yang menyimpan dan mengambil konteks untuk alur kerja agen jangka panjang melalui MCP.
- [Milvus](https://github.com/milvus-io/milvus) - Basis data vektor terdistribusi yang dibuat untuk pencarian embedding berskala besar dengan penyaringan hybrid.
- [MindsDB](https://github.com/mindsdb/mindsdb) - Lapisan SQL federasi yang menghubungkan basis data dan aplikasi ke model AI untuk kueri dan ML di dalam basis data.
- [OpenViking](https://github.com/volcengine/OpenViking) - Basis data konteks yang menyatukan memori agen, retrieval pengetahuan, dan skill sebagai sistem file virtual.
- [pgvector](https://github.com/pgvector/pgvector) - Ekstensi pencarian kemiripan vektor untuk PostgreSQL dengan indeks nearest-neighbor eksak dan aproksimasi.
- [pgvectorscale](https://github.com/timescale/pgvectorscale) - Ekstensi PostgreSQL dengan indeks vektor DiskANN untuk pencarian nearest-neighbor aproksimasi.
- [PrivateGPT](https://github.com/zylon-ai/private-gpt) - API obrolan dokumen offline dengan ingestion, embedding, dan antarmuka bergaya OpenAI.
- [Qdrant](https://github.com/qdrant/qdrant) - Mesin pencarian kemiripan vektor dalam Rust dengan penyaringan payload serta API REST dan gRPC.
- [Quivr](https://github.com/The-Vibe-Company/quivr) - Aplikasi RAG sumber terbuka untuk mengobrol dengan dokumen Anda, dapat dijalankan di infrastruktur sendiri.
- [RAGFlow](https://github.com/infiniflow/ragflow) - Mesin RAG untuk memahami dokumen dengan templat chunking, sitasi, dan alur kerja agen.
- [Supermemory](https://github.com/supermemoryai/supermemory) - Mesin memori dan aplikasi agen yang dapat berjalan sepenuhnya lokal, dengan retrieval sadar konteks.
- [Vespa](https://github.com/vespa-engine/vespa) - Mesin pencarian dan penyajian yang menggabungkan retrieval vektor dan kata kunci dengan pengindeksan real-time.
- [zvec](https://github.com/alibaba/zvec) - Pustaka basis data vektor in-process untuk pencarian kemiripan cepat tanpa menjalankan server.

## Pencarian dan Pengetahuan

- [Agent-Reach](https://github.com/Panniantong/Agent-Reach) - CLI dan lapisan pencarian yang memungkinkan agen mengambil konten dari Reddit, X, YouTube, GitHub, dan lainnya.
- [Codegraph](https://github.com/colbymchenry/codegraph) - Knowledge graph kode lokal yang telah diindeks sebelumnya untuk mengurangi token dan panggilan alat agen coding.
- [Crawl4AI](https://github.com/unclecode/crawl4ai) - Crawler web sumber terbuka yang mengubah halaman menjadi Markdown bersih untuk pipeline retrieval dan agen.
- [DB-GPT](https://github.com/eosphoros-ai/DB-GPT) - Asisten lokal untuk pengetahuan privat dan database, dengan obrolan sadar data dan alur RAG.
- [DocsGPT](https://github.com/arc53/DocsGPT) - Platform yang dapat dihosting sendiri untuk membangun asisten dan agen berbasis dokumen dengan pencarian enterprise.
- [Firecrawl](https://github.com/firecrawl/firecrawl) - API data web lokal untuk mengambil dan merayapi situs menjadi markdown atau JSON untuk LLM.
- [gpt-researcher](https://github.com/assafelovic/gpt-researcher) - Agen riset otonom yang mencari di web dan menulis laporan bersitasi tentang topik apa pun.
- [kensaku](https://github.com/yjid/kensaku) - Pencarian lokal di dokumen, kode, dan screenshot, diindeks di mesin Anda sendiri.
- [LLM Wiki](https://github.com/nashsu/llm_wiki) - Aplikasi desktop yang mengubah dokumen Anda menjadi wiki bertautan yang dikelola oleh LLM.
- [Open Notebook](https://github.com/lfnovo/open-notebook) - Alternatif NotebookLM yang dapat dihosting sendiri untuk mengatur sumber, catatan, dan obrolan atas dokumen Anda.
- [OpenResearch](https://github.com/alphaXiv/OpenResearch) - Ruang kerja yang mengutamakan lokal yang mengubah agen coding menjadi agen riset untuk tinjauan literatur.
- [SearXNG](https://github.com/searxng/searxng) - Mesin metasearch yang menghormati privasi dan Anda jalankan sendiri, mengagregasi hasil dari banyak layanan pencarian.
- [SurfSense](https://github.com/MODSetter/SurfSense) - Ruang kerja yang dapat dihosting sendiri untuk mengatur dan menanyakan pengetahuan tim, bergaya aplikasi notebook.
- [WeKnora](https://github.com/Tencent/WeKnora) - Platform pengetahuan yang mengubah dokumen menjadi indeks RAG, agen penalaran, dan wiki yang terpelihara.

## Suara dan Audio

- [faster-whisper](https://github.com/SYSTRAN/faster-whisper) - Reimplementasi Whisper di CTranslate2 yang bertranskripsi lebih cepat dengan penggunaan memori lebih rendah.
- [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) - Sistem kloning suara few-shot dan text-to-speech dengan antarmuka web, dilatih dari sampel pendek.
- [Kokoro-FastAPI](https://github.com/remsky/Kokoro-FastAPI) - Server FastAPI yang kompatibel dengan OpenAI dan membungkus model text-to-speech Kokoro.
- [Meetily](https://github.com/Zackriya-Solutions/meetily) - Asisten rapat lokal yang mentranskripsi audio secara real-time dan menulis ringkasan di mesin Anda.
- [Moshi](https://github.com/kyutai-labs/moshi) - Model speech-to-speech full-duplex dan sistem dialog untuk percakapan lisan real-time.
- [Phonon](https://github.com/gradium-ai/xn-ptts) - Text-to-speech di perangkat dengan inferensi Rust, binding Python/browser, dan server lokal.
- [Piper](https://github.com/OHF-Voice/piper1-gpl) - Mesin text-to-speech neural lokal yang cepat dan berjalan baik di single-board computer kecil.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) - Toolkit ucapan di ONNX Runtime untuk ASR, TTS, dan tugas speaker offline di banyak platform.
- [Silero VAD](https://github.com/snakers4/silero-vad) - Model deteksi aktivitas suara yang berjalan di CPU dari file ONNX kecil.
- [Speaches](https://github.com/speaches-ai/speaches) - Server yang kompatibel dengan OpenAI untuk transkripsi dan sintesis ucapan di perangkat keras Anda sendiri.
- [TypeWhisper](https://github.com/TypeWhisper/typewhisper-mac) - Aplikasi speech-to-text lokal untuk macOS yang menjalankan model di perangkat, dengan opsi cloud.
- [Voicebox](https://github.com/jamiepine/voicebox) - Studio suara lokal untuk mengkloning suara, menghasilkan ucapan multibahasa, dan mendikte teks.
- [VoiceStudio](https://github.com/debpalash/VoiceStudio) - Platform suara lokal yang mencakup text-to-speech multi-mesin, kloning suara, dan dubbing video.
- [Whisper](https://github.com/openai/whisper) - Model pengenalan ucapan referensi dan kode inferensi untuk transkripsi multibahasa.
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) - Port C dan C++ dari Whisper untuk transkripsi cepat di CPU, Apple Silicon, dan GPU.
- [WhisperX](https://github.com/m-bain/whisperX) - Pipeline Whisper yang menambahkan timestamp tingkat kata dan diarisasi pembicara.

## Visi dan Multimodal

- [CVAT](https://github.com/cvat-ai/cvat) - Alat anotasi berbasis web untuk memberi label gambar dan video guna melatih model computer vision.
- [JoyAI-Image](https://github.com/jd-opensource/JoyAI-Image) - Model fondasi multimodal untuk pemahaman gambar dan pembuatan gambar dari teks.
- [MiniCPM-V](https://github.com/OpenBMB/MiniCPM-V) - Keluarga model multimodal untuk pemahaman gambar, video, dan dokumen, dengan varian kecil untuk penggunaan lokal.
- [modlens](https://github.com/liustack/modlens) - Jembatan visi yang memberi kemampuan pemahaman gambar kepada alat LLM teks saja melalui plugin.
- [WeVisDoc](https://github.com/Tencent/WeVisDoc) - Parser dokumen end-to-end untuk gambar halaman, di-fine-tune dari Qwen3-VL-2B-Instruct.

## Agen Suara

- [LiveKit](https://github.com/livekit/livekit) - Server media WebRTC sumber terbuka yang menjadi jalur koneksi aplikasi agen suara dan video real-time.
- [LiveKit Agents](https://github.com/livekit/agents) - Kerangka kerja untuk agen AI suara dan video real-time, dengan plugin untuk layanan ucapan, LLM, dan TTS.
- [Pipecat](https://github.com/pipecat-ai/pipecat) - Kerangka kerja Python untuk agen percakapan suara dan multimodal real-time dengan layanan yang dapat dipasang.
- [Speech to Speech](https://github.com/huggingface/speech-to-speech) - Pipeline agen suara modular yang merangkai deteksi aktivitas suara, pengenalan ucapan, LLM, dan sintesis.
- [VoiceMem](https://github.com/xzf-thu/VoiceMem) - Infrastruktur memori untuk agen suara yang menyimpan konteks percakapan antar sesi.

## Proyek Baru

Proyek baru dengan kurang dari 500 bintang yang layak dipantau. Proyek pindah ke kategorinya saat mencapai 500 bintang.

- [5dive](https://github.com/5dive-ai/5dive) - Menjalankan agen AI seperti Claude Code dan Codex sebagai layanan Linux yang berbagi tugas. (Agen dan Otomasi)
- [Agent Barn](https://github.com/aai-labs/agent-barn) - Control plane yang menjalankan runtime agen di klaster Kubernetes dan merekam percakapan, panggilan alat, serta biaya. (Agen dan Otomasi)
- [Agentrove](https://github.com/Mng-dev-ai/agentrove) - Ruang kerja yang dapat dihosting sendiri untuk menjalankan dan mengatur beberapa CLI agen coding AI di satu tempat. (Asisten Coding)
- [AudioSmith](https://github.com/hehehai/AudioSmith) - Aplikasi macOS native untuk text-to-speech lokal, kloning suara, dan transkripsi di Apple Silicon. (Suara dan Audio)
- [Basjoo](https://github.com/haoyiyin/basjoo) - Platform dukungan pelanggan AI yang dapat dihosting sendiri dengan RAG per basis pengetahuan di Qdrant. (RAG dan Basis Data Vektor)
- [ClickHouse Loom](https://github.com/ClickHouse/loom) - Memori agen, pencarian dokumen, dan indeks kode yang disajikan melalui MCP dan HTTP dari server Anda sendiri. (Server dan Gateway MCP)
- [easi.run](https://github.com/julianosig/easi.run) - Sesi Chrome yang dapat dihosting sendiri untuk agen melalui MCP atau REST, dengan pengambilalihan manusia. (Agen dan Otomasi)
- [EasyShell](https://github.com/easyshell-ai/easyshell) - Ruang kerja operasi Linux untuk menyelidiki masalah host dan mengusulkan perubahan. (Agen dan Otomasi)
- [Equibles](https://github.com/daniel3303/Equibles) - Server MCP yang menyajikan filing SEC, laporan keuangan, 13F, dan transaksi insider dari database Anda. (Server dan Gateway MCP)
- [FeedLog](https://github.com/linkcraftstudio/feedlog) - Aplikasi dukungan pelanggan AI dengan basis pengetahuan, inbox bersama, dan alur umpan balik. (Agen dan Otomasi)
- [flowcat](https://github.com/AreevAI/flowcat) - Runtime Rust yang dapat dihosting sendiri untuk agen suara real-time, dikemas sebagai satu binary. (Agen Suara)
- [franken_ocr](https://github.com/Dicklesworthstone/franken_ocr) - Mesin OCR khusus CPU yang ditulis dalam Rust dan menjalankan model bahasa visual Unlimited-OCR. (MIT dengan rider OpenAI dan Anthropic) (AI Dokumen dan OCR)
- [fxhoudinimcp](https://github.com/healkeiser/fxhoudinimcp) - Server MCP yang mengekspos kontrol adegan SideFX Houdini ke agen AI. (Server dan Gateway MCP)
- [Guaardvark](https://github.com/guaardvark/guaardvark) - Studio AI yang dihosting sendiri di GPU Anda sendiri untuk mengobrol dengan file Anda dan menjalankan agen. (Agen dan Otomasi)
- [gyotaku](https://github.com/xevrion/gyotaku) - Aplikasi Linux offline yang mencari screenshot Anda berdasarkan teks di dalamnya. (Pencarian dan Pengetahuan)
- [HomeLab Monitor](https://github.com/SikamikanikoBG/homelab-monitor) - Dashboard satu halaman untuk penggunaan GPU, token per detik, biaya daya, dan uptime, dengan server MCP read-only. (Observabilitas dan Evaluasi)
- [intentic](https://github.com/intentic/intentic) - Ruang kerja yang menjalankan agen coding di sandbox Docker di mesin Anda sendiri, satu git worktree per agen. (Asisten Coding)
- [keirouter](https://github.com/mydisha/keirouter) - Gateway AI yang dapat dihosting sendiri dan memproksikan permintaan ke berbagai penyedia model. (Gateway dan Router Model)
- [Kindly Web Search MCP Server](https://github.com/Shelpuk-AI-Technology-Consulting/kindly-web-search-mcp-server) - Server MCP untuk pencarian web dan pengambilan konten halaman yang andal di alat coding AI. (Server dan Gateway MCP)
- [Knovum](https://github.com/madebyzan/knovum) - Ruang kerja pengetahuan desktop dengan transkripsi, OCR, dan retrieval lokal yang mencantumkan sumber. (Pencarian dan Pengetahuan)
- [llamastash](https://github.com/llamastash/llamastash) - Orkestrator berbasis terminal yang meluncurkan dan mengelola mesin serta model LLM lokal dengan overhead rendah. (Runtime LLM dan Inferensi)
- [llmserve](https://github.com/AlexsJones/llmserve) - UI terminal yang memilih model lokal dan backend, lalu memulai server untuk model tersebut. (Runtime LLM dan Inferensi)
- [Lumiverse](https://github.com/prolix-oc/Lumiverse) - Frontend obrolan AI yang dihosting sendiri dengan ekosistem ekstensi dan fokus pada performa. (Lumiverse Community License 2.2, bukan OSI) (Antarmuka Obrolan)
- [Mira](https://github.com/miracodeai/mira) - Peninjau kode AI yang dapat dihosting sendiri dengan peninjauan dan panduan pull request yang terindeks. (Asisten Coding)
- [mlxtop](https://github.com/maximpri/mlxtop) - Pemantau terminal untuk LLM lokal yang menampilkan memori, penggunaan GPU, dan token per detik. (Observabilitas dan Evaluasi)
- [Myna](https://github.com/canonical/myna) - Aplikasi desktop speech-to-text ringan untuk Ubuntu. (Suara dan Audio)
- [Nyro](https://github.com/nyroway/nyro) - Gateway AI yang dapat dihosting sendiri agar CLI coding dan SDK dapat memanggil penyedia model apa pun. (Gateway dan Router Model)
- [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) - Asisten AI desktop untuk macOS, Windows, dan Linux: obrolan lokal, gambar, pencarian file, dan MCP. (AI Rumah dan Pribadi)
- [openasr](https://github.com/QuintinShaw/openasr) - Alat baris perintah speech-to-text yang mengutamakan lokal dan berjalan tanpa layanan cloud atau telemetri. (Suara dan Audio)
- [PMetal](https://github.com/Epistates/pmetal) - Kerangka kerja Apple Silicon untuk inferensi LLM lokal dan fine-tuning LoRA atau QLoRA. (Fine-Tuning dan Pelatihan)
- [ScribeCrate](https://github.com/hwdsl2/scribecrate) - Server speech-to-text Whisper yang dapat dihosting sendiri dan ditenagai faster-whisper. (Suara dan Audio)
- [VeritasGraph](https://github.com/bibinprathap/VeritasGraph) - Kerangka GraphRAG lokal dengan knowledge graph tergovernansi, sitasi terverifikasi, dan integrasi MCP. (RAG dan Basis Data Vektor)
- [Verre](https://github.com/EveningStudy/verre) - Aplikasi desktop dan server web yang menyatukan CLI agen coding seperti Claude Code dan Codex. (Agen dan Otomasi)
- [VoicEra](https://github.com/COSS-India/VoicEra) - Blok pembangun AI suara dengan integrasi teleponi dan pemrosesan ucapan real-time. (Agen Suara)
- [YoloRouter](https://github.com/yolorouter/yolorouter) - Gateway LLM yang kompatibel dengan OpenAI dan dapat dihosting sendiri, dengan failover penyedia dan rotasi kunci. (Gateway dan Router Model)
- [zx-bench](https://github.com/suncityldp/zx-bench) - Platform benchmark LLM lokal dengan dataset berversi dan penilaian deterministik. (Observabilitas dan Evaluasi)

## Source-Available

Banyak digunakan dan dapat dijalankan sendiri, tetapi lisensinya menambahkan ketentuan di luar lisensi sumber terbuka standar. Periksa sebelum digunakan secara komersial.

- [Activepieces](https://github.com/activepieces/activepieces) - Platform otomasi yang dapat dihosting sendiri untuk menambahkan agen AI dan integrasi MCP ke pembuatan alur kerja. (Inti MIT, direktori ee dengan ketentuan terpisah)
- [agent-qa](https://github.com/vostride/agent-qa) - Agen QA web dan seluler dengan CLI/MCP, memori memidex, self-improvement tervalidasi, dan bukti. (FSL-1.1-ALv2; penggunaan komersial dibatasi pada Permitted Purpose dalam lisensi)
- [Agenta](https://github.com/Agenta-AI/agenta) - Platform LLMOps sumber terbuka untuk manajemen prompt, evaluasi, dan observabilitas. (Inti MIT, direktori ee/ dengan lisensinya sendiri)
- [AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) - Platform untuk membangun, menjalankan, dan memantau agen AI otonom dengan pembuat alur kerja visual. (Polyform Shield untuk platform, MIT untuk bagian lain)
- [Browserless](https://github.com/browserless/browserless) - Layanan Chrome headless yang dijalankan oleh agen dan skrip melalui API untuk otomatisasi browser dalam skala besar. (MongoDB SSPL atau lisensi komersial)
- [Crush](https://github.com/charmbracelet/crush) - Agen coding AI berbasis terminal yang bekerja dengan banyak penyedia LLM dan konteks proyek. (FSL-1.1-MIT (berubah menjadi MIT setelah dua tahun))
- [Dify](https://github.com/langgenius/dify) - Platform untuk membangun alur kerja agen dan aplikasi LLM dengan editor visual, alur RAG, dan manajemen model. (Apache-2.0 yang dimodifikasi dengan ketentuan tambahan)
- [FastGPT](https://github.com/labring/FastGPT) - Platform basis pengetahuan dan alur kerja untuk membangun chatbot RAG di atas dokumen Anda sendiri. (Apache-2.0 dengan ketentuan tambahan)
- [Fish Speech](https://github.com/fishaudio/fish-speech) - Model dan server text-to-speech serta kloning suara untuk sintesis ucapan multibahasa. (Fish Audio Community License 1.0)
- [Foundry Local](https://github.com/microsoft/Foundry-Local) - Runtime Microsoft di perangkat dengan CLI dan API lokal untuk menjalankan model terbuka di perangkat keras Anda sendiri. (SDK berlisensi MIT; CLI dengan ketentuan lisensi Microsoft)
- [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo) - Model pembuatan video terbuka berskala besar dari Tencent untuk pembuatan video dari teks di GPU Anda sendiri. (Tencent Hunyuan Community License, tidak mencakup UE/Inggris/KR)
- [IndexTTS](https://github.com/index-tts/index-tts) - Model text-to-speech zero-shot yang mengkloning suara dari klip audio referensi pendek. (bilibili Model Use License Agreement)
- [Langfuse](https://github.com/langfuse/langfuse) - Platform rekayasa LLM untuk tracing, manajemen prompt, dan evaluasi, dapat dihosting sendiri dengan Docker. (Inti MIT, direktori ee/ dengan lisensinya sendiri)
- [LiteLLM](https://github.com/BerriAI/litellm) - SDK Python dan server proxy yang memanggil 100+ API LLM dalam format OpenAI. (Inti MIT, direktori enterprise/ dengan lisensinya sendiri)
- [LobeChat](https://github.com/lobehub/lobe-chat) - UI obrolan modern untuk banyak penyedia LLM dengan plugin, basis pengetahuan, dan input multimodal. (LobeHub Community License)
- [LTX-2](https://github.com/Lightricks/LTX-2) - Model dan pipeline pembuatan video terbuka untuk text-to-video dan image-to-video di GPU Anda sendiri. (LTX Community License Agreement)
- [Meilisearch](https://github.com/meilisearch/meilisearch) - Mesin pencari dengan toleransi typo serta pencarian hybrid dan vektor, sebagai satu binary. (Inti MIT, bagian EE dengan Business Source License 1.1)
- [MinerU](https://github.com/opendatalab/MinerU) - Mengonversi PDF menjadi Markdown dan JSON dengan pengenalan tata letak, tabel, dan rumus, pada GPU atau CPU lokal. (Apache-2.0 plus ketentuan penggunaan komersial di LICENSE)
- [n8n](https://github.com/n8n-io/n8n) - Platform otomatisasi alur kerja dengan node kode dan no-code, termasuk blok pembangun agen AI dan LLM. (Sustainable Use License)
- [Open WebUI](https://github.com/open-webui/open-webui) - Antarmuka web lokal untuk mengobrol dengan LLM lokal dan cloud, dengan RAG, alat, dan manajemen pengguna. (Open WebUI License)
- [OpenWork](https://github.com/different-ai/openwork) - Aplikasi agen desktop untuk file lokal, skill, dan MCP, dengan control plane lokal untuk tim. (Inti MIT, direktori ee dengan ketentuan terpisah)
- [Phoenix](https://github.com/Arize-ai/phoenix) - Alat tracing, evaluasi, dan eksperimen prompt untuk aplikasi LLM, dibangun di atas OpenTelemetry. (Elastic License 2.0 (ELv2))
- [Qwen-Image-2.1](https://github.com/QwenLM/Qwen-Image-2.1) - Model pembuatan gambar terbuka dari tim Qwen, didistribusikan berdasarkan lisensi penelitian Qwen. (Qwen Research License Agreement)
- [TEN Framework](https://github.com/TEN-framework/ten-framework) - Kerangka kerja untuk agen suara multimodal real-time dengan modul ASR, LLM, TTS, dan avatar. (Apache-2.0 dengan ketentuan tambahan)
- [Wan2GP](https://github.com/deepbeepmeep/Wan2GP) - Aplikasi VRAM rendah untuk menjalankan Wan dan model pembuatan video terbuka lainnya pada GPU konsumen. (WanGP Community License 2.0)
- [Weaviate](https://github.com/weaviate/weaviate) - Basis data vektor dengan pencarian hybrid dan modul embedding bawaan, dapat dijalankan di server sendiri. (Inti BSD-3, direktori wl/ dengan Weaviate License)

## Kontribusi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md). Proyek baru ditambahkan ke `data/projects.json`; file ini dihasilkan secara otomatis.
