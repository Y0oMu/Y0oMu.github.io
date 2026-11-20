import { makeVenueBadgeSvg } from "../js/utils.js";

/**
 * Jiayi Ye — Minimal MidnightTheme Academic Homepage Data
 * Live citation counts & h-index are dynamically synced from ./data/metrics.json
 */

export const PROFILE_DATA = {
  identity: {
    name: "Jiayi Ye",
    affiliation: "Westlake University",
    location: "Westlake University · China",
    flagUrl: "https://community.akamai.steamstatic.com/public/images/countryflags/cn.gif",
    interests: ["Large Language Models", "Human-AI Interaction", "Social Computing"],
    summary: "Large Language Models · Human-AI Interaction · Social Computing",
    verifiedEmailDomain: "westlake.edu.cn",
    scholarUrl: "https://scholar.google.com/citations?user=xg1OPT8AAAAJ&hl=en",
    onlineStatus: {
      label: "Currently Online",
      detail: "Westlake University · Open to Research Collaborations",
    },
    avatarUrl: "https://avatars.akamai.steamstatic.com/dbb77cfddf3c46e9d3a3f69a1c256b3def672b60_full.jpg",
    backgroundUrl: "https://shared.akamai.steamstatic.com/community_assets/images/items/2161700/05ed1962c04f5fbbca0788664b81725a92e9273c.jpg",
    metrics: {
      updatedAt: "2026-11-20",
      source: "Google Scholar",
      citationsAll: 869,
      citationsSince2021: 868,
      hIndex: 8,
      i10Index: 8,
      publicationsCount: 10,
      citationsPerYear: [
        { year: "2024", count: 9 },
        { year: "2025", count: 284 },
        { year: "2026", count: 571 },
      ],
    },
    level: 8,
    featuredBadge: {
      id: "chi-2026-hm",
      title: "CHI 2026 Honourable Mention",
      subtitle: "First-Author Award",
      iconUrl: makeVenueBadgeSvg({ label: "CHI", sub: "HM '26", accent: "#e6b84c", gold: true }),
    },
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=xg1OPT8AAAAJ&hl=en" },
    ],
  },

  /**
   * Featured Publications Showcase (Honourable Mention first, then CALM)
   */
  featuredShowcases: [
    {
      id: "chi26-vtuber",
      stats: [
        { value: "Top 5%", label: "Honourable Mention" },
        { value: "CHI '26", label: "First Author" },
        { metricKey: "citations", value: "14", label: "Citations" },
      ],
    },
    {
      id: "iclr25-calm",
      stats: [
        { metricKey: "citations", value: "658", label: "Citations" },
        { value: "ICLR '25", label: "Co-First Author" },
      ],
    },
  ],

  /**
   * Recent Publications shown below Featured Publications on Profile Home
   */
  recentActivity: {
    itemIds: ["iclr26-trustgen", "acl26-guardian", "arxiv26-narra", "kdd26-autodavis"],
  },

  /**
   * Sidebar Counts
   */
  sidebar: {
    badgesTotal: 7,
    gamesTotal: 10,
    citationsTotal: 869,
  },

  /**
   * All 10 Publications (with real PDF figures & exact First / Co-First markings)
   */
  items: [
    {
      id: "iclr25-calm",
      featured: true,
      recent: false,
      firstAuthor: true,
      coFirst: true,
      authorRole: "Co-First Author",
      topic: "trustworthy",
      year: 2025,
      citations: 658,
      venueShort: "ICLR 2025",
      title: "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
      subtitle: "ICLR 2025 · 13th International Conference on Learning Representations · Co-First Author",
      capsuleUrl: "./assets/papers/iclr25-calm.png",
      metricPrimary: "658 Citations · ICLR 2025",
      metricSecondary: "Co-First Author · Oct 2024",
      tags: ["ICLR 2025", "Co-First", "LLM-as-a-Judge", "CALM"],
      description:
        "Identifies 12 key biases in LLM-as-a-Judge and introduces CALM, an automated, principle-guided bias quantification framework across frontier language models.",
      paperMeta: {
        venue: "ICLR 2025 (13th International Conference on Learning Representations)",
        authors: "Jiayi Ye*, Yanbo Wang*, Yue Huang*, Dongping Chen, Qihui Zhang, Nuno Moniz, Tian Gao, Werner Geyer, Chao Huang, Pin-Yu Chen, Nitesh V Chawla, Xiangliang Zhang",
        equalNote: "* Equal contribution",
        tldr: "Proposes CALM, an automated principle-guided framework quantifying 12 explicit and implicit biases in LLM-as-a-Judge evaluation.",
        abstract:
          "LLM-as-a-Judge has been widely utilized as an evaluation method in various benchmarks and served as supervised rewards in model training. However, despite their excellence in many domains, potential issues are under-explored, undermining their reliability and the scope of their utility. Therefore, we identify 12 key potential biases and propose a new automated bias quantification framework—CALM—which systematically quantifies and analyzes each type of bias in LLM-as-a-Judge by using automated and principle-guided modification. Our experiments cover multiple popular language models, and the results indicate that while advanced models have achieved commendable overall performance, significant biases persist in certain specific tasks. Empirical results suggest that there remains room for improvement in the reliability of LLM-as-a-Judge.",
        pdfUrl: "https://proceedings.iclr.cc/paper_files/paper/2025/file/fdca08d371e4b6c031397909e20043bd-Paper-Conference.pdf",
        externalUrl: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/fdca08d371e4b6c031397909e20043bd-Abstract-Conference.html",
        projectUrl: "https://llm-judge-bias.github.io/",
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:9yKSN-GCB0IC",
        codeUrl: null,
        bibtex: `@inproceedings{ye2025justice,
  title     = {Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge},
  author    = {Ye, Jiayi and Wang, Yanbo and Huang, Yue and Chen, Dongping and Zhang, Qihui and Moniz, Nuno and Gao, Tian and Geyer, Werner and Huang, Chao and Chen, Pin-Yu and Chawla, Nitesh V and Zhang, Xiangliang},
  booktitle = {The Thirteenth International Conference on Learning Representations (ICLR)},
  year      = {2025}
}`,
      },
    },

    {
      id: "chi26-vtuber",
      featured: true,
      recent: false,
      firstAuthor: true,
      coFirst: false,
      authorRole: "First Author",
      topic: "hci",
      year: 2026,
      citations: 14,
      venueShort: "CHI 2026",
      title: "My Favorite Streamer is an LLM: Discovering, Bonding, and Co-Creating in AI VTuber Fandom",
      subtitle: "CHI 2026 · Honourable Mention Award · First Author",
      capsuleUrl: "./assets/papers/chi26-vtuber.png",
      metricPrimary: "14 Citations · CHI 2026",
      metricSecondary: "First Author · Honourable Mention",
      tags: ["CHI 2026", "Honourable Mention", "First Author", "Human-AI Interaction"],
      description:
        "Qualitative study of AI VTuber fandom revealing how audiences build loyalty through active co-creation, collective emotional events, and participatory fan economies.",
      paperMeta: {
        venue: "CHI 2026 (Honourable Mention Award)",
        authors: "Jiayi Ye, Chaoran Chen, Yue Huang, Yanfang Ye, Toby Jia-Jun Li, Xiangliang Zhang",
        equalNote: null,
        tldr: "Examines how audiences discover, bond with, and actively co-create livestream experiences around an LLM-driven AI VTuber.",
        abstract:
          "AI VTubers, where the performer is not human but algorithmically generated, introduce a new context for fandom. While human VTubers have been substantially studied for their cultural appeal, parasocial dynamics, and community economies, little is known about how audiences engage with their AI counterparts. To address this gap, we present a qualitative study of Neuro-sama, the most prominent AI VTuber. Our findings show that engagement is anchored in active co-creation: audiences are drawn by the AI's unpredictable yet entertaining interactions, cement loyalty through collective emotional events that trigger anthropomorphic projection, and sustain attachment via the AI's consistent persona. Financial support emerges not as a reward for performance but as a participatory mechanism for shaping livestream content.",
        pdfUrl: "https://dl.acm.org/doi/pdf/10.1145/3772318.3790891",
        externalUrl: "https://dl.acm.org/doi/abs/10.1145/3772318.3790891",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:W7OEmFMy1HYC",
        codeUrl: null,
        bibtex: `@inproceedings{ye2026favorite,
  title     = {My Favorite Streamer is an LLM: Discovering, Bonding, and Co-Creating in AI VTuber Fandom},
  author    = {Ye, Jiayi and Chen, Chaoran and Huang, Yue and Ye, Yanfang and Li, Toby Jia-Jun and Zhang, Xiangliang},
  booktitle = {Proceedings of the CHI Conference on Human Factors in Computing Systems (CHI)},
  year      = {2026},
  doi       = {10.1145/3772318.3790891},
  note      = {Honourable Mention Award}
}`,
      },
    },

    {
      id: "iclr26-trustgen",
      featured: false,
      recent: true,
      firstAuthor: false,
      coFirst: false,
      authorRole: null,
      topic: "trustworthy",
      year: 2026,
      citations: 79,
      venueShort: "ICLR 2026",
      title: "TrustGen: A Platform of Dynamic Benchmarking on the Trustworthiness of Generative Foundation Models",
      subtitle: "ICLR 2026 · pp. 60745–60905",
      capsuleUrl: "./assets/papers/iclr26-trustgen.png",
      metricPrimary: "79 Citations · ICLR 2026",
      metricSecondary: "Apr 2026 · 39 Models Benchmarked",
      tags: ["ICLR 2026", "Trustworthy AI", "Dynamic Benchmark", "Multimodal"],
      description:
        "A dynamic, modular benchmarking system evaluating generative foundation models across text, image, and vision-language modalities over 25+ trust dimensions.",
      paperMeta: {
        venue: "ICLR 2026 (pp. 60745–60905)",
        authors: "Yue Huang, Chujie Gao, Siyuan Wu, Haoran Wang, Xiangqi Wang, Jiayi Ye, Yujun Zhou, Yanbo Wang, Jiawen Shi, Qihui Zhang, Han Bao, Zhaoyi Liu, Yuan Li, Tianrui Guan, Peiran Wang, Haomin Zhuang, Dongping Chen, Kehan Guo, Andy Zou, Bryan Hooi, Caiming Xiong, Elias Stengel-Eskin, Hongyang Zhang, Hongzhi Yin, Huan Zhang, Huaxiu Yao, Jieyu Zhang, Jaehong Yoon, Kai Shu, Ranjay Krishna, Swabha Swayamdipta, Weijia Shi, Xiang Li, Yuexing Hao, Zhihao Jia, Zhize Li, Xiuying Chen, Zhengzhong Tu, Xiyang Hu, Tianyi Zhou, Jieyu Zhao, Lichao Sun, Furong Huang, Or Cohen-Sasson, Prasanna Sattigeri, Anka Reuel, Max Lamparth, Yue Zhao, Nouha Dziri, Yu Su, Huan Sun, Heng Ji, Chaowei Xiao, Mohit Bansal, Nitesh Chawla, Jian Pei, Jianfeng Gao, Michael Backes, Philip Yu, Neil Gong, Pin-Yu Chen, Bo Li, Dawn Song, Xiangliang Zhang",
        equalNote: null,
        tldr: "Introduces TrustGen, a dynamic multimodal trust benchmarking platform spanning 25+ dimensions and 39 generative foundation models.",
        abstract:
          "Generative foundation models (GenFMs), such as large language models and text-to-image systems, have demonstrated remarkable capabilities in various downstream applications. We introduce TrustGen, a dynamic and modular benchmarking system designed to systematically evaluate the trustworthiness of GenFMs across text-to-image, large language, and vision-language modalities. TrustGen standardizes trust evaluation through a unified taxonomy of over 25 fine-grained dimensions—including truthfulness, safety, fairness, robustness, privacy, and machine ethics—while supporting dynamic data generation and adaptive evaluation across 39 models.",
        pdfUrl: "https://proceedings.iclr.cc/paper_files/paper/2026/file/635a38ee326fb046c83f7c7d7eecf1e2-Paper-Conference.pdf",
        externalUrl: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/635a38ee326fb046c83f7c7d7eecf1e2-Abstract-Conference.html",
        projectUrl: "https://huggingface.co/datasets/TrustGen/Trustgen_dataset",
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:0EnyYjriUFMC",
        codeUrl: null,
        bibtex: `@inproceedings{huang2026trustgen,
  title     = {TrustGen: A Platform of Dynamic Benchmarking on the Trustworthiness of Generative Foundation Models},
  author    = {Huang, Yue and Gao, Chujie and Wu, Siyuan and Wang, Haoran and Wang, Xiangqi and Ye, Jiayi and others},
  booktitle = {International Conference on Learning Representations (ICLR)},
  pages     = {60745--60905},
  year      = {2026}
}`,
      },
    },

    {
      id: "acl26-guardian",
      featured: false,
      recent: true,
      firstAuthor: false,
      coFirst: false,
      authorRole: null,
      topic: "trustworthy",
      year: 2026,
      citations: 4,
      venueShort: "ACL 2026",
      title: "Guardian-as-an-Advisor: Advancing Next-Generation Guardian Models for Trustworthy LLMs",
      subtitle: "Findings of ACL 2026 · pp. 5878–5900",
      capsuleUrl: "./assets/papers/acl26-guardian.png",
      metricPrimary: "4 Citations · ACL 2026 Findings",
      metricSecondary: "Jul 2026 · 208k+ GuardSet",
      tags: ["ACL 2026", "Safety", "Guardian Models", "GuardSet"],
      description:
        "Introduces Guardian-as-an-Advisor (GaaA) and the 208k+ GuardSet dataset, reducing over-refusal via soft-gating advice with <5% compute overhead.",
      paperMeta: {
        venue: "Findings of the Association for Computational Linguistics: ACL 2026 (pp. 5878–5900)",
        authors: "Yue Huang, Haomin Zhuang, Jiayi Ye, Han Bao, Yanbo Wang, Hang Hua, Siyuan Wu, Pin-Yu Chen, Xiangliang Zhang",
        equalNote: null,
        tldr: "Replaces rigid safety refusal with a soft-gating advisory guardian trained on 208k+ GuardSet via SFT + RL.",
        abstract:
          "Hard-gated safety checkers often over-refuse and misalign with a vendor's model spec; prevailing taxonomies also neglect robustness and honesty, yielding safer-on-paper yet less useful systems. This work introduces Guardian-as-an-Advisor (GaaA), a soft-gating pipeline where a guardian predicts a binary risk label plus a concise explanation and prepends this advice to the original query for re-inference. Supported by GuardSet—a 208k+ multi-domain dataset—GuardAdvisor is trained via SFT followed by RL, using below 5% of base-model compute.",
        pdfUrl: "https://aclanthology.org/2026.findings-acl.292.pdf",
        externalUrl: "https://aclanthology.org/2026.findings-acl.292/",
        projectUrl: "https://huggingface.co/GuardAdvisor",
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:roLk4NBRz8UC",
        codeUrl: null,
        bibtex: `@inproceedings{huang2026guardian,
  title     = {Guardian-as-an-Advisor: Advancing Next-Generation Guardian Models for Trustworthy LLMs},
  author    = {Huang, Yue and Zhuang, Haomin and Ye, Jiayi and Bao, Han and Wang, Yanbo and Hua, Hang and Wu, Siyuan and Chen, Pin-Yu and Zhang, Xiangliang},
  booktitle = {Findings of the Association for Computational Linguistics: ACL 2026},
  pages     = {5878--5900},
  year      = {2026}
}`,
      },
    },

    {
      id: "arxiv26-narra",
      featured: false,
      recent: true,
      firstAuthor: true,
      coFirst: true,
      authorRole: "Co-First Author",
      topic: "hci",
      year: 2026,
      citations: 0,
      venueShort: "arXiv 2026",
      title: "NARRA-Gym for Evaluating Interactive Narrative Agents",
      subtitle: "arXiv:2605.08503 · Co-First Author · Interactive Narrative Benchmark",
      capsuleUrl: "./assets/papers/arxiv26-narra.png",
      metricPrimary: "arXiv:2605.08503",
      metricSecondary: "Co-First Author · May 2026",
      tags: ["arXiv 2026", "Co-First", "Interactive Narrative", "Agents"],
      description:
        "An executable evaluation environment logging full model-in-the-loop trajectories for multi-turn interactive storytelling, memory, pacing, and personalization.",
      paperMeta: {
        venue: "arXiv preprint arXiv:2605.08503 (May 2026)",
        authors: "Yue Huang*, Yuchen Ma*, Jiayi Ye*, Wenjie Wang, Zipeng Ling, Xingjian Hu, Yuexing Hao, Zichen Chen, Zhangchen Xu, Yunhong He, Zhengqing Yuan, Yujun Zhou, Kehan Guo, Chaoran Chen, Toby Jia-Jun Li, Stefan Feuerriegel, Xiangliang Zhang",
        equalNote: "* Equal contribution",
        tldr: "Executable environment evaluating long-horizon interactive storytelling, memory updates, pacing, and empathic personalization across 9 frontier LLMs.",
        abstract:
          "Interactive narrative tasks require LLMs to sustain a coherent, evolving story while adapting to a user over multiple turns. We introduce NARRA-Gym, an executable evaluation environment that turns a sparse emotional seed into a complete interactive story episode and logs the full model-in-the-loop trajectory, including story construction, memory updates, planning, pacing interventions, and optional artifact synthesis. Evaluating nine frontier LLMs across eight benchmark personas plus human evaluation reveals substantial variation in robustness, user experience, and resistance-sensitive personalization.",
        pdfUrl: "https://arxiv.org/pdf/2605.08503",
        externalUrl: "https://arxiv.org/abs/2605.08503",
        projectUrl: "https://narra-gym.github.io/",
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:Se3iqnhoufwC",
        codeUrl: "https://github.com/narra-gym/NARRA-Gym",
        bibtex: `@article{huang2026narra,
  title   = {NARRA-Gym for Evaluating Interactive Narrative Agents},
  author  = {Huang, Yue and Ma, Yuchen and Ye, Jiayi and Wang, Wenjie and Ling, Zipeng and others},
  journal = {arXiv preprint arXiv:2605.08503},
  year    = {2026}
}`,
      },
    },

    {
      id: "kdd26-autodavis",
      featured: false,
      recent: true,
      firstAuthor: false,
      coFirst: false,
      authorRole: null,
      topic: "trustworthy",
      year: 2026,
      citations: 29,
      venueShort: "KDD 2026",
      title: "AutoDavis: Automatic and Dynamic Evaluation Protocol of Large Vision-Language Models on Visual Question-Answering",
      subtitle: "KDD 2026 · Dynamic LVLM Evaluation",
      capsuleUrl: "./assets/papers/kdd26-autodavis.png",
      metricPrimary: "29 Citations · KDD 2026",
      metricSecondary: "May 2026 · Dynamic VQA Protocol",
      tags: ["KDD 2026", "LVLM", "VQA", "Dynamic Evaluation"],
      description:
        "An automatic, dynamic VQA evaluation protocol enabling on-demand benchmarking of large vision-language models via hierarchical aspect-driven generation.",
      paperMeta: {
        venue: "KDD 2026",
        authors: "Han Bao, Yue Huang, Yanbo Wang, Jiayi Ye, Xiangqi Wang, Xiuying Chen, Yue Zhao, Tianyi Zhou, Mohamed Elhoseiny, Xiangliang Zhang",
        equalNote: null,
        tldr: "On-demand dynamic VQA evaluation protocol combining image synthesis and hierarchical aspect-driven LVLM testing.",
        abstract:
          "Large Vision-Language Models (LVLMs) have become essential for advancing the integration of visual and linguistic information. While existing benchmarks have laid a solid foundation for evaluation, they are often static, resource-intensive to build, and limited in adaptability. We introduce AutoDavis, an automatic and dynamic evaluation protocol enabling on-demand benchmarking of LVLMs across specific capability dimensions via text-to-image synthesis and hierarchical aspect-driven generation.",
        pdfUrl: "https://dl.acm.org/doi/pdf/10.1145/3770855.3817506",
        externalUrl: "https://dl.acm.org/doi/abs/10.1145/3770855.3817506",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:UebtZRa9Y70C",
        codeUrl: null,
        bibtex: `@inproceedings{bao2026autodavis,
  title     = {AutoDavis: Automatic and Dynamic Evaluation Protocol of Large Vision-Language Models on Visual Question-Answering},
  author    = {Bao, Han and Huang, Yue and Wang, Yanbo and Ye, Jiayi and Wang, Xiangqi and Chen, Xiuying and Zhao, Yue and Zhou, Tianyi and Elhoseiny, Mohamed and Zhang, Xiangliang},
  booktitle = {Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},
  year      = {2026},
  doi       = {10.1145/3770855.3817506}
}`,
      },
    },

    {
      id: "neurips25-distraction",
      featured: false,
      recent: false,
      firstAuthor: false,
      coFirst: false,
      authorRole: null,
      topic: "trustworthy",
      year: 2025,
      citations: 35,
      venueShort: "NeurIPS 2025",
      title: "Adaptive Distraction: Probing LLM Contextual Robustness with Automated Tree Search",
      subtitle: "NeurIPS 2025 · Contextual Robustness",
      capsuleUrl: "./assets/papers/neurips25-distraction.png",
      metricPrimary: "35 Citations · NeurIPS 2025",
      metricSecondary: "Dec 2025 · Tree Search Probing",
      tags: ["NeurIPS 2025", "Contextual Robustness", "Tree Search", "DPO"],
      description:
        "Tree-search-guided adaptive distraction framework revealing >45% average performance drops across mainstream LLMs and showing DPO significantly improves robustness.",
      paperMeta: {
        venue: "NeurIPS 2025",
        authors: "Yanbo Wang, Zixiang Xu, Yue Huang, Chujie Gao, Siyuan Wu, Jiayi Ye, Pin-Yu Chen, Xiuying Chen, Xiangliang Zhang",
        equalNote: null,
        tldr: "Uses behavior-guided tree search to stress-test LLM contextual robustness, uncovering >45% accuracy drops mitigated by DPO.",
        abstract:
          "Large Language Models (LLMs) often struggle to maintain their original performance when faced with semantically coherent but task-irrelevant contextual information. We propose a dynamic distraction generation framework based on tree search guided by model behavior. Across four benchmarks, generated distractions lead to an average performance drop of over 45% for mainstream models, while post-training approaches such as DPO significantly enhance contextual robustness.",
        pdfUrl: "https://proceedings.neurips.cc/paper_files/paper/2025/file/f13d74c6666087aa6eea3d17820e6a23-Paper-Conference.pdf",
        externalUrl: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/f13d74c6666087aa6eea3d17820e6a23-Abstract-Conference.html",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:eQOLeE2rZwMC",
        codeUrl: "https://github.com/wyf23187/Adaptive_Distractions",
        bibtex: `@inproceedings{wang2025adaptive,
  title     = {Adaptive Distraction: Probing LLM Contextual Robustness with Automated Tree Search},
  author    = {Wang, Yanbo and Xu, Zixiang and Huang, Yue and Gao, Chujie and Wu, Siyuan and Ye, Jiayi and Chen, Pin-Yu and Chen, Xiuying and Zhang, Xiangliang},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2025}
}`,
      },
    },

    {
      id: "emnlp25-finelogic",
      featured: false,
      recent: false,
      firstAuthor: true,
      coFirst: true,
      authorRole: "Co-First Author",
      topic: "trustworthy",
      year: 2025,
      citations: 25,
      venueShort: "EMNLP 2025",
      title: "Dissecting Logical Reasoning in LLMs: A Fine-Grained Evaluation and Supervision Study",
      subtitle: "EMNLP 2025 Findings · Co-First Author · FineLogic",
      capsuleUrl: "./assets/papers/emnlp25-finelogic.png",
      metricPrimary: "25 Citations · EMNLP 2025",
      metricSecondary: "Co-First Author · Open Code",
      tags: ["EMNLP 2025", "Co-First", "Logical Reasoning", "FineLogic"],
      description:
        "Introduces FineLogic to evaluate logical reasoning across accuracy, stepwise soundness, and representation probing, contrasting natural language vs. symbolic supervision.",
      paperMeta: {
        venue: "EMNLP 2025 Findings",
        authors: "Yujun Zhou*, Jiayi Ye*, Zipeng Ling*, Yufei Han, Yue Huang, Haomin Zhuang, Zhenwen Liang, Kehan Guo, Taicheng Guo, Xiangqi Wang, Xiangliang Zhang",
        equalNote: "* Equal contribution",
        tldr: "Dissects logical reasoning with FineLogic, uncovering the trade-off between natural-language generalization and symbolic stepwise soundness.",
        abstract:
          "Logical reasoning is a core capability for large language models (LLMs), yet existing benchmarks that rely solely on final-answer accuracy fail to capture the quality of the reasoning process. We introduce FineLogic, a fine-grained evaluation framework assessing overall accuracy, stepwise soundness, and representation-level probing. Comparing natural language and symbolic supervision styles reveals a key trade-off: natural language excels at OOD and long-chain generalization, whereas symbolic supervision instills structurally sound atomic steps.",
        pdfUrl: "https://aclanthology.org/anthology-files/pdf/findings/2025.findings-emnlp.926.pdf",
        externalUrl: "https://aclanthology.org/anthology-files/pdf/findings/2025.findings-emnlp.926.pdf",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:Y0pCki6q_DkC",
        codeUrl: "https://github.com/YujunZhou/FineLogic",
        bibtex: `@inproceedings{zhou2025dissecting,
  title     = {Dissecting Logical Reasoning in LLMs: A Fine-Grained Evaluation and Supervision Study},
  author    = {Zhou, Yujun and Ye, Jiayi and Ling, Zipeng and Han, Yufei and Huang, Yue and others},
  booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2025},
  year      = {2025}
}`,
      },
    },

    {
      id: "naacl25-trusteval",
      featured: false,
      recent: false,
      firstAuthor: true,
      coFirst: true,
      authorRole: "Co-First Author",
      topic: "trustworthy",
      year: 2025,
      citations: 14,
      venueShort: "NAACL 2025",
      title: "TrustEval: A Dynamic Evaluation Toolkit on Trustworthiness of Generative Foundation Models",
      subtitle: "NAACL 2025 System Demonstrations · Co-First Author · pp. 70–84",
      capsuleUrl: "./assets/papers/naacl25-trusteval.png",
      metricPrimary: "14 Citations · NAACL 2025 Demo",
      metricSecondary: "Co-First Author · Toolkit",
      tags: ["NAACL 2025", "Co-First", "Demo", "Toolkit"],
      description:
        "A dynamic evaluation toolkit for automated trustworthiness assessment of generative foundation models across diverse risk and reliability dimensions.",
      paperMeta: {
        venue: "NAACL 2025 System Demonstrations (pp. 70–84)",
        authors: "Yanbo Wang*, Jiayi Ye*, Siyuan Wu*, Chujie Gao, Yue Huang, Xiuying Chen, Yue Zhao, Xiangliang Zhang",
        equalNote: "* Equal contribution",
        tldr: "Dynamic evaluation toolkit automating trustworthiness assessment pipelines for generative foundation models.",
        abstract:
          "TrustEval is a dynamic evaluation toolkit designed to assess the trustworthiness of generative foundation models across diverse risk and reliability dimensions, enabling reproducible automated testing pipelines.",
        pdfUrl: "https://aclanthology.org/2025.naacl-demo.8.pdf",
        externalUrl: "https://aclanthology.org/2025.naacl-demo.8/",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:zYLM7Y9cAGgC",
        codeUrl: "https://github.com/TrustGen/TrustEval-toolkit",
        bibtex: `@inproceedings{wang2025trusteval,
  title     = {TrustEval: A Dynamic Evaluation Toolkit on Trustworthiness of Generative Foundation Models},
  author    = {Wang, Yanbo and Ye, Jiayi and Wu, Siyuan and Gao, Chujie and Huang, Yue and Chen, Xiuying and Zhao, Yue and Zhang, Xiangliang},
  booktitle = {Proceedings of the 2025 Conference of the North American Chapter of the Association for Computational Linguistics (NAACL): System Demonstrations},
  pages     = {70--84},
  year      = {2025}
}`,
      },
    },

    {
      id: "cvpr25-upme",
      featured: false,
      recent: false,
      firstAuthor: false,
      coFirst: false,
      authorRole: null,
      topic: "trustworthy",
      year: 2025,
      citations: 11,
      venueShort: "CVPR 2025",
      title: "UPME: An Unsupervised Peer Review Framework for Multimodal Large Language Model Evaluation",
      subtitle: "CVPR 2025 · pp. 9165–9174",
      capsuleUrl: "./assets/papers/cvpr25-upme.png",
      metricPrimary: "11 Citations · CVPR 2025",
      metricSecondary: "0.944 Human Correlation",
      tags: ["CVPR 2025", "MLLM", "Peer Review", "Unsupervised Eval"],
      description:
        "Unsupervised peer-review framework evaluating multimodal LLMs using only images, reaching 0.944 Pearson correlation with human judgments on MMStar.",
      paperMeta: {
        venue: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2025), pp. 9165–9174",
        authors: "Qihui Zhang, Munan Ning, Zheyuan Liu, Yue Huang, Shuo Yang, Yanbo Wang, Jiayi Ye, Xiao Chen, Yibing Song, Li Yuan",
        equalNote: null,
        tldr: "Unsupervised image-only peer-review evaluation for MLLMs achieving 0.944 Pearson correlation with human judgment on MMStar.",
        abstract:
          "Existing MLLM evaluation mechanisms face heavy human workload for crafting Q&A pairs, while automated MLLM-as-judge methods introduce biases. We propose UPME, an Unsupervised Peer review MLLM Evaluation framework that uses only image data to automatically generate questions and conduct peer-review assessments using a vision-language scoring system across response correctness, visual understanding/reasoning, and text-image relevance, achieving 0.944 Pearson correlation with human evaluations on MMStar and 0.814 on ScienceQA.",
        pdfUrl: "https://openaccess.thecvf.com/content/CVPR2025/papers/Zhang_UPME_An_Unsupervised_Peer_Review_Framework_for_Multimodal_Large_Language_CVPR_2025_paper.pdf",
        externalUrl: "https://openaccess.thecvf.com/content/CVPR2025/html/Zhang_UPME_An_Unsupervised_Peer_Review_Framework_for_Multimodal_Large_Language_CVPR_2025_paper.html",
        projectUrl: null,
        scholarUrl: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=xg1OPT8AAAAJ&citation_for_view=xg1OPT8AAAAJ:d1gkVwhDpl0C",
        codeUrl: null,
        bibtex: `@inproceedings{zhang2025upme,
  title     = {UPME: An Unsupervised Peer Review Framework for Multimodal Large Language Model Evaluation},
  author    = {Zhang, Qihui and Ning, Munan and Liu, Zheyuan and Huang, Yue and Yang, Shuo and Wang, Yanbo and Ye, Jiayi and Chen, Xiao and Song, Yibing and Yuan, Li},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages     = {9165--9174},
  year      = {2025}
}`,
      },
    },
  ],

  /**
   * Venue & Honor Badges
   */
  badges: [
    {
      id: "chi-2026-hm",
      title: "CHI 2026 Honourable Mention",
      category: "Award · First Author",
      unlockedDate: "CHI 2026",
      desc: "First-author paper 'My Favorite Streamer is an LLM' received the CHI 2026 Honourable Mention Award (Top 5%).",
      iconUrl: makeVenueBadgeSvg({ label: "CHI", sub: "HM '26", accent: "#e6b84c", gold: true }),
      featuredInSidebar: true,
    },
    {
      id: "iclr-badge",
      title: "ICLR × 2 (2025 & 2026)",
      category: "Top Venue · Co-First",
      unlockedDate: "2025 – 2026",
      desc: "Two ICLR main conference papers: co-first CALM (ICLR 2025) and TrustGen (ICLR 2026).",
      iconUrl: makeVenueBadgeSvg({ label: "ICLR", sub: "×2", accent: "#66c0f4" }),
      featuredInSidebar: true,
    },
    {
      id: "neurips-badge",
      title: "NeurIPS 2025",
      category: "Top Venue · Robustness",
      unlockedDate: "Dec 2025",
      desc: "Published 'Adaptive Distraction: Probing LLM Contextual Robustness with Automated Tree Search' at NeurIPS 2025.",
      iconUrl: makeVenueBadgeSvg({ label: "NeurIPS", sub: "2025", accent: "#8e9bff" }),
      featuredInSidebar: true,
    },
    {
      id: "cvpr-badge",
      title: "CVPR 2025",
      category: "Top Venue · Multimodal",
      unlockedDate: "Jun 2025",
      desc: "Published 'UPME: An Unsupervised Peer Review Framework for Multimodal LLM Evaluation' at CVPR 2025.",
      iconUrl: makeVenueBadgeSvg({ label: "CVPR", sub: "2025", accent: "#38d9a9" }),
      featuredInSidebar: true,
    },
    {
      id: "kdd-badge",
      title: "KDD 2026",
      category: "Top Venue · LVLM Eval",
      unlockedDate: "May 2026",
      desc: "Published 'AutoDavis: Automatic and Dynamic Evaluation Protocol of LVLMs on VQA' at KDD 2026.",
      iconUrl: makeVenueBadgeSvg({ label: "KDD", sub: "2026", accent: "#f4a261" }),
      featuredInSidebar: false,
    },
    {
      id: "acl-emnlp-naacl",
      title: "ACL · EMNLP · NAACL Trio",
      category: "NLP Venues · Co-First × 2",
      unlockedDate: "2025 – 2026",
      desc: "Published across ACL 2026 Findings (GuardAdvisor), co-first EMNLP 2025 Findings (FineLogic), and co-first NAACL 2025 Demo (TrustEval).",
      iconUrl: makeVenueBadgeSvg({ label: "NLP", sub: "×3", accent: "#60d394" }),
      featuredInSidebar: false,
    },
    {
      id: "citations-800",
      title: "Google Scholar Impact",
      category: "Dynamic Metrics",
      unlockedDate: "2024 – 2026",
      desc: "Automatically synced citation count, h-index, and i10-index via data/metrics.json.",
      iconUrl: makeVenueBadgeSvg({ label: "h-8", sub: "869", accent: "#e6b84c", gold: true }),
      featuredInSidebar: false,
    },
  ],

  /**
   * Research Agenda
   */
  wishlist: [
    {
      title: "Human-AI Co-Creation & Social Computing in Agentic Communities",
      tag: "Human-AI Interaction",
      priority: "#1",
      status: "Ongoing",
      note: "Building on CHI 2026 Honourable Mention work to study collaborative dynamics, persona attachment, and community ecosystems around AI agents.",
    },
    {
      title: "Dynamic, Bias-Free & Executable Evaluation for Frontier Models",
      tag: "LLM Evaluation",
      priority: "#2",
      status: "Ongoing",
      note: "Advancing automated, contamination-resistant, human-aligned evaluation paradigms from CALM and TrustGen to NARRA-Gym.",
    },
    {
      title: "Spec-Aligned Guardian Models & Contextual Robustness",
      tag: "Trustworthy AI",
      priority: "#3",
      status: "Active",
      note: "Developing low-overhead advisory safety architectures and post-training methods for reliable long-context reasoning.",
    },
  ],
};

/**
 * Dynamically merge live metrics from ./data/metrics.json into PROFILE_DATA
 */
export function applyLiveMetrics(profile, metricsJson) {
  if (!metricsJson || typeof metricsJson !== "object") return;

  const m = profile.identity.metrics;
  if (typeof metricsJson.citationsAll === "number") {
    m.citationsAll = metricsJson.citationsAll;
    profile.sidebar.citationsTotal = metricsJson.citationsAll;
  }
  if (typeof metricsJson.citationsSince2021 === "number") {
    m.citationsSince2021 = metricsJson.citationsSince2021;
  }
  if (typeof metricsJson.hIndex === "number") {
    m.hIndex = metricsJson.hIndex;
    profile.identity.level = metricsJson.hIndex;
  }
  if (typeof metricsJson.i10Index === "number") {
    m.i10Index = metricsJson.i10Index;
  }
  if (Array.isArray(metricsJson.citationsPerYear) && metricsJson.citationsPerYear.length > 0) {
    m.citationsPerYear = metricsJson.citationsPerYear;
  }
  if (metricsJson.updatedAt) m.updatedAt = metricsJson.updatedAt;
  if (metricsJson.source) m.source = metricsJson.source;

  const paperMap = metricsJson.papers || {};
  for (const item of profile.items) {
    if (typeof paperMap[item.id] === "number") {
      item.citations = paperMap[item.id];
      if (item.citations > 0) {
        item.metricPrimary = `${item.citations} Citations · ${item.venueShort}`;
      }
    }
  }

  for (const showcase of profile.featuredShowcases) {
    const item = profile.items.find((i) => i.id === showcase.id);
    if (!item) continue;
    for (const stat of showcase.stats) {
      if (stat.metricKey === "citations") {
        stat.value = String(item.citations);
      }
    }
  }

  const impactBadge = profile.badges.find((b) => b.id === "citations-800");
  if (impactBadge) {
    impactBadge.title = `${m.citationsAll} Citations · h-index ${m.hIndex}`;
    impactBadge.iconUrl = makeVenueBadgeSvg({
      label: `h-${m.hIndex}`,
      sub: String(m.citationsAll),
      accent: "#e6b84c",
      gold: true,
    });
  }
}
