/* 详情页正文数据（按条目 id 索引）。
 * 每条正文来自对应"查看原文"指向的原文，非中文内容已整理为中文，尚未逐段核验，
 * 原本即为中文的内容保持不变。status 为 ok 时展示正文；否则展示清晰的失败提示。
 */
const articleDetails = {
  "7ece8811cec0": {
    "status": "ok",
    "headline": "SynthID 检测器新增 C2PA 内容凭证查验",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/",
    "sourceLabel": "Google AI 官方博客",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "Google 的 SynthID 检测器（synthid.com）现在在上传的图片、视频和音频中，除了检查 Google 及合作伙伴嵌入的、肉眼不可见的 SynthID 水印之外，还会同时检查 C2PA 内容凭证（C2PA Content Credentials）。合作伙伴包括 OpenAI、NVIDIA、Kakao、Apple，以及新加入的 HeyGen。这样一来，用户可以在同一处获得更多关于内容来源与生成方式的背景信息。" },
      { "t": "p", "v": "同日，Google Cloud 宣布面向图像全面开放 Verify AI API（Gemini Enterprise Agent Platform 中的 AI 内容检测模型）。该 API 将 C2PA 内容凭证与更广泛的 AI 图像检测能力整合到同一个接口中。" },
      { "t": "h", "v": "术语说明" },
      { "t": "p", "v": "SynthID 是 Google 开发的隐形水印技术，把标记嵌入生成内容中，肉眼不可见但可被检测器识别；C2PA 内容凭证则是随文件附带、可验证的来源与编辑记录，可说明文件由谁制作或修改过。缺少凭证本身并不能证明内容为真或为假。" },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；文末提供原文链接供核对。" }
    ]
  },

  "cfa192dac0f2": {
    "status": "ok",
    "headline": "Phonon TTS 现在会说 15 种语言",
    "sourceUrl": "https://huggingface.co/blog/phonon-15-languages",
    "sourceLabel": "Hugging Face 博客（Gradium）",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "我们的目标是通过开源与开放科学推动人工智能进步，并让所有人都能使用。今年 10 月，我们发布了 Phonon——一个可以在你自己的设备上运行的小型文本转语音（TTS）模型。此后，Phonon 系列模型在 Hugging Face 上的下载量已突破 100 万次。" },
      { "t": "p", "v": "社区反馈非常积极。今天，我们很高兴地把 Phonon 的能力扩展到另外 10 种语言：阿拉伯语、荷兰语、芬兰语、印地语、意大利语、日语、韩语、挪威语、波兰语和瑞典语。加上原有的英语、法语、德语、西班牙语和葡萄牙语，总共支持 15 种语言。" },
      { "t": "p", "v": "在盲测中，在所有能够测试的语言里，母语听众都更偏好 Phonon，而不是我们拿来对比的开源端侧模型。" },
      { "t": "h", "v": "更自然、更有表现力" },
      { "t": "p", "v": "在自然度和表现力方面，我们把 Phonon 与每种语言领先的端侧模型进行了对比：印地语和意大利语用 Kokoro，阿拉伯语和印地语用 tiny-voca，阿拉伯语、荷兰语、芬兰语、日语、韩语、波兰语和瑞典语用 Supertonic 3，挪威语用 OmniVoice。在可懂度方面，我们把它与 Open TTS Leaderboard 上的所有模型进行了对比。在表达性句子的盲测中，十种语言里有九种，母语听众把 78% 到 97% 的票投给了 Phonon。在挪威语测试中，面对体积约为自身 15 倍的 OmniVoice，Phonon 赢得了 61% 的选票。和首次发布时一样，新模型听起来比对比模型更自然、更有表现力。" },
      { "t": "note", "v": "（原文此处提供每种模型的试听示例，可在原文页面查看。）" },
      { "t": "h", "v": "Open TTS 排行榜上的准确率" },
      { "t": "p", "v": "Open TTS 排行榜现已覆盖 35 种语言。它按可懂度排名：把模型生成的语音转录成文字，再计算词错误率。因此下面的排名衡量的是每个模型说话有多清晰，而上面的听力测试衡量的是自然度。排行榜分为固定音色和声音克隆两张表，后者要求模型复制参考音频中的音色。" },
      { "t": "p", "v": "在十种语言中的九种里，Phonon 在固定音色和声音克隆两项上都排名第一。总体来看，次优模型通常体积要大 10 到 100 倍（OmniVoice 0.6B、Ming-3.0 0.5B、IndexTTS-2.5 0.8B、Qwen3-TTS 1.7B、VoxCPM2 2B、higgs-tts-3 4B）。唯一一个 Phonon 排名第二的项目是固定音色的意大利语，体积约为其 7 倍的 Reverb-TTS 以极小优势领先。" },
      { "t": "h", "v": "小巧到可以在任何地方运行" },
      { "t": "p", "v": "每种语言都有独立的、约 4000 万（40M）参数的模型，因此和首发版本一样，它可以在手机、笔记本或浏览器的标签页中基于 CPU 运行。你可以用用户的语言构建离线运行、内容不离开设备的语音功能：手机上的阅读应用、智能家居助手、在隧道里仍能持续说话的车载系统，或任何需要离线发声的设备。在 MacBook Pro（Apple M5 Pro）的单核上，它生成语音的速度约为实时的 35 倍，首段音频约 5 毫秒后即可输出。" },
      { "t": "p", "v": "每个模型都自带该语言的内置音色，更多音色可在 gradium/phonon-voices 获取。和首发版本一样，这些模型也能从一小段录音中克隆音色，或使用你在 Gradium Studio 中设计的音色。" },
      { "t": "p", "v": "和 Phonon 40M 一样，全部十个模型均以 CC BY-NC 4.0 许可证发布：研究和非商业用途免费。" },
      { "t": "h", "v": "Phonon 已集成到 Hugging Face Transformers" },
      { "t": "p", "v": "当然，新检查点从第一天起就能在 Transformers 中使用：把 model_id 指向你所用语言的模型，并传入该语言的文本即可。（原文此处提供完整代码示例。）" },
      { "t": "h", "v": "动手试试" },
      { "t": "p", "v": "你可以在 Phonon Space 中直接在浏览器里试听新语言的运行效果。" },
      { "t": "p", "v": "要在自己的机器上用不同运行时运行 Phonon，可以使用 ptts——我们为其构建的开源推理引擎，用 Rust 编写，不依赖 PyTorch。同样的模型可以在 CPU（x86、Arm 以及浏览器中的 WebAssembly）、通过 CUDA、Metal、Vulkan 和 WebGPU 的 GPU，以及 NPU（通过 Core ML 的 Apple 神经引擎、通过 QNN 的骁龙）上运行。" },
      { "t": "p", "v": "在终端中安装 uv 后即可运行 ptts；其他语言只需更改 --lang（ar、nl、fi、hi、it、ja、ko、no、pl、sv）和 --model 参数。在 Python 中，pip 安装 ptts 后也可直接调用。（原文此处提供终端与 Python 代码示例。）" },
      { "t": "p", "v": "ptts 还提供网页应用包（npm 上的 phonon-tts）、iPhone 与 Mac 应用（Swift）、Android、Rust 和 C 的绑定、带 OpenAI 兼容 API 的 Docker 镜像，以及为语音助手提供本地语音的 Home Assistant 应用。文档为每种方式提供了快速入门。" },
      { "t": "p", "v": "看到第一批 Phonon 模型引发的社区反响和项目令人惊喜，我们期待接下来你用它们做出更多东西。" },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；试听与代码组件请见原文链接。" }
    ]
  },

  "b2c90614b5e4": {
    "status": "ok",
    "headline": "Playground 扩展至 30 多个新国家和地区",
    "sourceUrl": "https://blog.google/innovation-and-ai/technology/ai/playground-expansion/",
    "sourceLabel": "Google AI 官方博客",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "自今年 10 月在美国推出 Playground 以来，我们看着社区用纯粹的想象力构建游戏——从古怪的猫咪角色扮演游戏到混乱的叠派比赛——全程无需写一行代码。" },
      { "t": "p", "v": "从今天起，Playground 扩展到 30 多个新的国家和地区，包括印度、加拿大、阿根廷、智利、瑞士、南非等，并支持 40 多种语言。无论你是想直接体验 Explore 上的社区热门作品，还是把自己的奇思妙想变成现实，制作游戏现在都像描述一句话一样简单。" },
      { "t": "p", "v": "游戏做好后，你可以通过链接立即分享给朋友，在排行榜上争夺第一名，或发布到全球社区。由于 Playground 完全基于浏览器，你可以在手机和电脑上无缝地游玩和创作。" },
      { "t": "h", "v": "开始使用" },
      { "t": "ul", "v": [
        "开始创作：playground.google",
        "查看支持的国家和地区：帮助中心（playground.google/helpcenter）",
        "与其他创作者交流：加入 Discord 社区，或关注 X 上的 @tryplayground"
      ] },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；原文中的相关链接请见文末原文地址。" }
    ]
  },

  "da98d010a0f8": {
    "status": "ok",
    "headline": "Search Live 为语音对话新增可视化回答",
    "sourceUrl": "https://blog.google/products-and-platforms/products/search/search-live-visual-responses-gemini-4-live/",
    "sourceLabel": "Google 官方博客 · Tejas Mehta",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "Search Live 非常适合大声提问和讨论想法——但有时，以可视方式看到信息也很有帮助。得益于新的 Gemini 4 Live 模型，Search Live 现在会在屏幕上提供一目了然的可视化回答，以补充语音对话。" },
      { "t": "p", "v": "也许你在搭姜饼屋时需要帮助，或者想找一家修补麂皮夹克的本地店铺。只需点击 Google 应用中的 Live 图标（适用于 Android 和 iOS），开启视频，然后提出你的问题。" },
      { "t": "p", "v": "在你与 Search 对话时，关键细节会实时出现在屏幕上，并附带可用于深入了解的网页链接。屏幕上的文字和视觉内容会根据你的问题定制，让你可以快速参考分步说明、对比信息或本地店铺清单——全程无需中断对话。" },
      { "t": "p", "v": "此更新现已全球开放，今天就可以体验。" },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；原文含一段姜饼屋示例的演示视频，可在原文页面下载观看。" }
    ]
  },

  "43db9794c554": {
    "status": "ok",
    "headline": "会自己醒来的智能体：CUGA 如何监听、行动并汇报",
    "sourceUrl": "https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up",
    "sourceLabel": "Hugging Face 博客（IBM Research）",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "大多数 AI 智能体都待在聊天窗口里等待：有人输入问题，它才回答。它们擅长倾听，却从不主动开口。然而团队交给智能体的许多工作并不是一个问题，而是一个需要持续关注的状态。IBM Research 介绍了 CUGA 的新能力，目标是让智能体从信号而非提示启动，并回到团队已经在用的聊天工具中汇报结果。" },
      { "t": "p", "v": "文章从一个日常场景开场：周五早上九点，cuga-agent 仓库里有三个拉取请求等待审查，过去一天贡献者又新开了六个 PR 和八个议题。维护者打开 GitHub 之前就已经知道这些情况，因为每日报告已经出现在他们的 Discord 频道里，而每个新议题都在不到 30 分钟内进入了信息流。没有人发问——是一个智能体自己醒来、读取仓库、告知团队，然后重新休眠。" },
      { "t": "h", "v": "GitHub Watcher 改变了什么" },
      { "t": "p", "v": "这就是文中的 GitHub Watcher：一个监控 CUGA 相关 GitHub 仓库、并向 Discord 团队频道汇报的 CUGA 智能体。没有智能体时，早晨的状态需要有人打开 GitHub 手动扫一遍；有了 Watcher，每天 09:00 会在 #cuga-news 频道生成日报，等待中的审查按编号列出，新的星标和 PR 通过 Webhook 约一分钟、或通过轮询约半小时发布到 #cuga-watch。关于仓库的问题可以直接在 #ask-cuga 里询问机器人，答案会落在提问所在的同一个线索里，而不用另开标签页。" },
      { "t": "p", "v": "这一工作的起点是 2026 年初 OpenClaw 的流行：很多人想要一个始终在线、通过 Telegram 与自己对话的个人智能体。IBM 团队追问的是——同样的想法如何服务企业团队，具备共享自动化、只读访问，以及一个能查看每次执行的管理员。CUGA 的 Events 与 Channels 就是他们的第一个答案。" },
      { "t": "h", "v": "CUGA 是什么" },
      { "t": "p", "v": "CUGA 全称 Configurable Generalist Agent，是 IBM 开源的智能体执行框架。它会制定计划、执行工具与代码，并检查每一步；曾在 AppWorld 和 WebArena 上排名第一，支持 OpenAPI、MCP、LangChain 等工具接入，也内置策略、子智能体和模型设定。开发者只需编写智能体本身，安装方式是一条命令：pip install cuga。" },
      { "t": "h", "v": "补上耳朵和声音：Events 与 Channels" },
      { "t": "p", "v": "Events 负责唤醒：智能体可以按 CRON 计划启动，可以在另一个系统发生变化时通过 PUSH 启动（提供 42 个内置触发器，也支持任意 Webhook），也可以在 CUGA 检查某个工具时通过 POLL 启动。Channels 负责发声：同一个智能体可以在各个聊天应用中回答，并且回复落在与提问相同的线索里。" },
      { "t": "p", "v": "GitHub Watcher 的一天展示了四种唤醒方式：上午九点由时钟（CRON）唤醒，在 #cuga-news 发布每日报告；有人给仓库点星时 GitHub 发出 Webhook（PUSH），约一分钟后智能体发布一行更新；每 30 分钟一次检查（POLL），大多数检查没有发现变化，智能体什么也不发——示例中一次 1.5 秒的检查发现了两个变化，且没有调用大模型；最后，人也可以在 #ask-cuga 中通过聊天唤醒它，机器人立即回复“收到”，完整答案稍后出现在同一线索。" },
      { "t": "p", "v": "机器人还能回答其他类型的问题，例如“为审查者总结某个 PR：它改了什么、我应该检查什么？”“今天的 CI 失败了吗，为什么？”“哪些开放议题适合新手？”以及“比较两个最近版本”。" },
      { "t": "h", "v": "运行时与智能体：两层独立" },
      { "t": "p", "v": "等待时智能体不发起任何模型调用。触发器启动一次短执行：没有变化的检查不到 2 秒，信息流发帖约 1 分钟，困难问题则需要几分钟。真正的差别在于循环之外的那套系统：它负责启动智能体、存储记忆、限制动作并发送结果。CUGA 把这些功能放在模型之外，分成两个独立服务层。" },
      { "t": "p", "v": "事件服务是运行时层，不调用模型：它接收每个事件、验证其真实性、找到应执行的自动化，同时负责排程和检查、记住已经发布过的内容，并把 GitHub 令牌等秘密与智能体隔离。这一层是可组合的——Events 和 Channels 位于 CUGA 核心之外，因此可以放在任何智能体前面，无论该智能体是否用 CUGA 构建；可以两者都用，也可以只用其一。" },
      { "t": "p", "v": "CUGA 核心是智能体层：一个主管读取每条消息的开头，把这次执行分派给某个子智能体，子智能体则编写调用工具的简短 Python 代码。对话由 assistant 子智能体处理，它使用官方 GitHub MCP 服务器，只读，共 25 个工具；PUSH 唤醒 feed_writer 把单个 Webhook 事件转换成一行文字；CRON 唤醒 news_editor 撰写日报；POLL 由预检查直接调用工具判断是否需要发帖。完整的智能体只有三个 YAML 文件——agents、tools、automations——外加一个小工具；所有子智能体都使用 watsonx.ai 上的 gpt-oss-120b。" },
      { "t": "h", "v": "从演示到企业部署" },
      { "t": "p", "v": "演示使用一个人的只读 GitHub 令牌，智能体只能看到该用户能看到的内容；在企业中，智能体使用属于组织的身份：GitHub 访问换成组织上的只读 GitHub App 与一小时有效期的令牌，密钥换成企业自己的密钥管理器，可提问范围从单个 Discord 服务器扩展到 SSO 之后的 Slack 或 Teams，自动化仍由管理员在 YAML 中声明但由团队拥有并在 git 中审查，模型换成组织批准的模型。两种部署中，管理员都在 CUGA Studio 中监控每次执行的状态：已发布、无变化或失败。" },
      { "t": "h", "v": "更多用途与展望" },
      { "t": "p", "v": "同样的模式——一个触发器、一些工具、一个频道——还能承担其他工作：合同接收（新文件出现即提取当事方、日期和风险条款并发到 Slack）、PR 风险审查（触及认证或计费的 PR 生成摘要与代码所有者）、升级分诊（标记“escalation”的邮件整理后发给负责人）、依赖监控（只有新 CVE 影响你的仓库时才发帖）。" },
      { "t": "p", "v": "团队也在推进完全主动的智能体：目前每次自动化只是一次触发和一次智能体回合，而真实工作往往跨多个触发器，需要记住停在哪一步且不能重复执行动作。下一步是让用户用自然语言描述工作，CUGA 把它转成以代码为主、辅以少量模型调用和人工批准的步骤计划，经用户批准后执行，并由事件服务保存状态，确保任何步骤都不会执行两次。作者也坦承工作尚未完成：有些回答很慢，有些工具调用会失败。" },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；文中图片与示例链接请见原文页面。" }
    ]
  },

  "83f53d7fcbd4": {
    "status": "ok",
    "headline": "TranscribePsy2：手机与笔记本上的 25 语言开放语音识别",
    "sourceUrl": "https://huggingface.co/blog/qvac/transcribepsy2",
    "sourceLabel": "Hugging Face 博客（QVAC / Tether AI Research）",
    "published": "2026-12-10",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "TranscribePsy2 是 Tether AI Research 旗下 QVAC 开源语音识别模型的第二代，可在手机和笔记本上运行，把 25 种欧洲语言的语音转成文字，录音无需离开生成它的设备。在发布视频中，一台五年前的 iPhone 用 TranscribePsy2-0.6B 在 42 秒内转写了 17 分钟的有声书章节，比实时快 24 倍；同一模型在 Open ASR Leaderboard 的全部 25 个测试集上错误率都低于 NVIDIA 的 Parakeet-TDT-0.6B-v3。" },
      { "t": "p", "v": "运行在手机和笔记本上的 8 位版本与完整模型非常接近：0.6B 的英语错误率仅上升 0.03 个百分点。TranscribePsy2 提供两种尺寸：TranscribePsy2-0.6B 是 NVIDIA Parakeet-TDT-0.6B-v3 的升级版，从其微调而来、保持架构不变，在排行榜全部 25 个测试集上错误更少；TranscribePsy2-250M-EU-sub 在相同体积下比第一代少约四分之一的错误。两者都可在 Hugging Face 免费下载。" },
      { "t": "h", "v": "用数据说话" },
      { "t": "ul", "v": [
        "在五年前的 iPhone 上，17 分钟有声书章节用 0.6B 需 42 秒、用 250M-EU-sub 需 23 秒。",
        "8 位版本与完整模型接近：0.6B 的英语错误率仅上升 0.03 个百分点。",
        "0.6B 在英语上比 Parakeet-TDT-0.6B-v3 少 19% 错误，多语言轨道少 17%，体积与速度相同。",
        "0.6B 覆盖 25 种欧洲语言，包括拉脱维亚语、马耳他语和斯洛文尼亚语。",
        "在 Common Voice 上，0.6B 在测试的 24 种语言中有 21 种领先 Parakeet，平均少 20% 错误。",
        "250M-EU-sub 与一代同为 2.54 亿参数，英语错误少 27%、多语言少 25%，是排行榜多语言测试集上 4 亿参数以内最准确的开放模型。",
        "4 位版本体积：25 语言 431 MB，8 语言 188 MB。"
      ] },
      { "t": "h", "v": "它能做什么" },
      { "t": "p", "v": "TranscribePsy2 逐字听写录音，适用于会议、媒体、听写和语音界面，以 GGUF 格式直接在手机或笔记本上运行。发布视频中，一台飞行模式下的五年前 iPhone 转写了有声书章节、一段包含法语、西班牙语、德语和意大利语的对话以及一条语音备忘录，没有任何内容被发送到服务器。面向 GPU 的 0.6B 检查点还提供可选的“清洁模式”，可去掉口头 filler 词，默认关闭。" },
      { "t": "h", "v": "两款模型与运行环境" },
      { "t": "p", "v": "TranscribePsy2-0.6B 有 6.27 亿参数，覆盖与 Parakeet-TDT-0.6B-v3 相同的 25 种欧洲语言，适合需要全部 25 种语言或更低错误率的场景。TranscribePsy2-250M-EU-sub 有 2.54 亿参数，覆盖 Multilingual LibriSpeech 的八种语言：荷兰语、英语、法语、德语、意大利语、波兰语、葡萄牙语和西班牙语；一组权重处理全部八种语言，无需声明语言，适合这八种够用且想要更小更快模型的场景。" },
      { "t": "p", "v": "两款模型都提供 8 位、5 位和 4 位的 GGUF 文件，在 qvac-fabric-speech.cpp 引擎中于 CPU 和 GPU 上运行；面向服务器的版本还可导出到 fast-gpu-asr（SoundsGood AI 的 NVIDIA TensorRT 运行时），在一台 H100 上 0.6B 比 NeMo 快 2.5 到 3.3 倍，准确率几乎相同。TensorRT 引擎只能在其构建所用的硬件上运行，建议在自有 GPU 上导出。" },
      { "t": "h", "v": "它是怎样训练的" },
      { "t": "p", "v": "0.6B 从 Parakeet-TDT-0.6B-v3 微调而来，用 NVIDIA-Nemotron-3.5-Transcribe-30B-A4B 和 TheStage AI 的 thewhisper-large-v3-turbo 重新标注训练数据，并保留已有的人工转录。训练数据覆盖 13 个语音数据集，包括 Common Voice 25.0、Multilingual LibriSpeech、VoxPopuli 和 People's Speech。团队表示完整技术报告将随后发布。" },
      { "t": "h", "v": "用途与限制" },
      { "t": "ul", "v": [
        "仅支持列出的 25 种或 8 种欧洲语言，列表之外的语言不支持。",
        "批量转写，不是流式：当前版本在整段录音或短语完成后才转写。",
        "清洁模式会改写文本，默认关闭；需要精确记录时不要开启。",
        "不得在没有人工监督的情况下用于安全关键、医疗、法律或其他高风险系统。",
        "权重以 Apache 2.0 许可证发布，用于研究与教育目的。"
      ] },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；发布视频、排行榜图表与下载链接请见原文页面。" }
    ]
  },

  "5232e4b68b58": {
    "status": "ok",
    "headline": "从 Amazon S3 到 Hugging Face Buckets 的 PB 级流式复制",
    "sourceUrl": "https://huggingface.co/blog/hf-s3ream",
    "sourceLabel": "Hugging Face 博客",
    "published": "2026-12-11",
    "translatedAt": "2026-12-14",
    "blocks": [
      { "t": "lead", "v": "今天，Hugging Face 推出 hf-s3ream——一个把 AWS S3 存储桶中的数据复制到 Hugging Face Storage Bucket 的工具。你可以从终端或网页发起任务，复制本身运行在 HF Jobs 上，按分钟计费。多个任务分担工作，因此数据在云端之间快速流动，不经过你的笔记本或本地网络。hf-s3ream 面向大型数据集（数十 TB、数十万个文件），开源发布，也是团队向携带 S3 大数据的合作伙伴推荐的工具。" },
      { "t": "h", "v": "如何使用" },
      { "t": "p", "v": "在终端中，可把它安装为 hf 命令行工具的扩展并发起复制（需 hf CLI 2.4 或更高版本）：先安装 hf CLI，再执行 hf extensions install glutamatt/hf-s3ream，最后执行 hf s3ream s3://my-bucket/my/prefix/ hf://buckets/my-org/my-bucket。" },
      { "t": "p", "v": "也可以在浏览器中启动：Hugging Face 上的 hf-s3ream Space 是该工具的网页界面，无需安装任何东西，实时图表会显示复制进度与成本。关闭终端或浏览器标签页后，复制仍会继续；之后可在任意终端运行 hf s3ream attach，或打开同一地址的 Space 重新跟随这项命名好的复制任务。" },
      { "t": "h", "v": "它是怎样工作的" },
      { "t": "p", "v": "开始前，终端和网页都会先给出计划，展示预计时间与成本；随后多个复制任务并行运行，完成后工具会校验目标端。这些任务使用 Hub 的存储系统 Xet 写入，只上传存储中尚不存在的分块。因此当某部分复制失败重启、或再次运行复制时，已经存储的数据不会被重复上传。" },
      { "t": "h", "v": "什么时候用它" },
      { "t": "p", "v": "目前把数据从 S3 搬到 Hugging Face 有三种常见方式：用 mount-s3 挂载存储桶后运行 hf sync、用 rclone 对接 Hub 的 S3 兼容网关、或在任务中运行脚本。挂载或 rclone 需要你选择一台机器，运行数小时到数天并持续监控，速度受其网卡限制。对超大文件夹，hf-s3ream 省掉了这台机器：每个复制任务都有自己从 S3 到 Buckets 的通路，复制任务越多，同时传输的数据越多。不过工具也提醒：如果 hf sync 或 rclone 已经够用，就保持原样，因为它们更简单。" },
      { "t": "h", "v": "一次 PB 级测试" },
      { "t": "p", "v": "2026 年 12 月 10 日，作者用默认设置把团队一个存放旧训练模型检查点的 S3 存储桶复制到 Hugging Face Bucket。目标存储此前从未见过这些数据，因此每个字节都要传输：共 1170 万个文件、1017 TiB，平均每个文件约 90 MiB，从调度开始到结束历时 5 小时 40 分钟。复制任务数量从 16 扩展到 64，平均吞吐约 50 GiB/s、峰值 70 GiB/s；当有任务失去所在机器时，调度器会重启它，校验确认目标桶中的文件数与字节量和源端一致。" },
      { "t": "h", "v": "限制与成本" },
      { "t": "ul", "v": [
        "工具从不删除目标端文件，也不复制 S3 的版本、元数据或标签。",
        "“请求者付费”（Requester Pays）存储桶不可用；限定私有网络（VPC）的存储桶会返回 403 错误，因为 HF Jobs 任务运行在用户的 AWS 网络之外。",
        "从 AWS 传出的流量费用由源存储桶所有者承担。",
        "调度器目前还不支持 Google Cloud Storage。",
        "最大测试中，Jobs 成本低于每 TiB 1 美元。"
      ] },
      { "t": "note", "v": "原文为英文，本页为中文整理，尚未逐段核验；命令示例与原文链接请见文末。" }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = articleDetails;
