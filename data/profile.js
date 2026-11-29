/**
 * Jiayi Ye — Two-Column Academic Homepage Data
 * Framework inspired by yangzhang.dev & hollysong.site, tailored with latest CV
 */

export const SITE_DATA = {
  identity: {
    name: "Jiayi Ye",
    email: "yejiayi@westlake.edu.cn",
    emailDomain: "westlake.edu.cn",
    avatarUrl: "https://avatars.githubusercontent.com/u/60679722?v=4",
    avatarFallbackUrl:
      "https://avatars.akamai.steamstatic.com/dbb77cfddf3c46e9d3a3f69a1c256b3def672b60_full.jpg",
    scholarUrl: "https://scholar.google.com/citations?user=xg1OPT8AAAAJ&hl=en",
    githubUrl: "https://github.com/Y0oMu",
  },

  /**
   * Selected Publications (5 representative first / co-first works, clean & concise)
   */
  publications: [
    {
      id: "chi26-vtuber",
      venue: "CHI 2026",
      award: "Honourable Mention",
      title:
        "My Favorite Streamer is an LLM: Discovering, Bonding, and Co-Creating in AI VTuber Fandom",
      authors:
        "<strong>Jiayi Ye</strong>, Chaoran Chen, Yue Huang, Yanfang Ye, Toby Jia-Jun Li, Xiangliang Zhang",
      thumbnail: "./assets/papers/chi26-vtuber.png",
      mainUrl: "https://dl.acm.org/doi/abs/10.1145/3772318.3790891",
      links: [
        { label: "PDF", url: "https://dl.acm.org/doi/pdf/10.1145/3772318.3790891" },
      ],
    },
    {
      id: "iclr25-calm",
      venue: "ICLR 2025",
      award: null,
      title: "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge",
      authors:
        "<strong>Jiayi Ye*</strong>, Yanbo Wang*, Yue Huang*, Dongping Chen, Qihui Zhang, et al.",
      thumbnail: "./assets/papers/iclr25-calm.png",
      mainUrl: "https://llm-judge-bias.github.io/",
      links: [
        { label: "Project", url: "https://llm-judge-bias.github.io/" },
        {
          label: "PDF",
          url: "https://proceedings.iclr.cc/paper_files/paper/2025/file/fdca08d371e4b6c031397909e20043bd-Paper-Conference.pdf",
        },
      ],
    },
    {
      id: "neurips26-narra",
      venue: "NeurIPS 2026",
      award: null,
      title: "NARRA-Gym for Evaluating Interactive Narrative Agents",
      authors:
        "Yue Huang*, Yuchen Ma*, <strong>Jiayi Ye*</strong>, Wenjie Wang, Zipeng Ling, et al.",
      thumbnail: "./assets/papers/arxiv26-narra.png",
      mainUrl: "https://narra-gym.github.io/",
      links: [
        { label: "Project", url: "https://narra-gym.github.io/" },
        { label: "PDF", url: "https://arxiv.org/pdf/2605.08503" },
        { label: "Code", url: "https://github.com/narra-gym/NARRA-Gym" },
      ],
    },
    {
      id: "emnlp25-finelogic",
      venue: "EMNLP 2025 Findings",
      award: null,
      title:
        "Dissecting Logical Reasoning in LLMs: A Fine-Grained Evaluation and Supervision Study",
      authors:
        "Yujun Zhou*, <strong>Jiayi Ye*</strong>, Zipeng Ling*, Yufei Han, Yue Huang, et al.",
      thumbnail: "./assets/papers/emnlp25-finelogic.png",
      mainUrl:
        "https://aclanthology.org/anthology-files/pdf/findings/2025.findings-emnlp.926.pdf",
      links: [
        {
          label: "PDF",
          url: "https://aclanthology.org/anthology-files/pdf/findings/2025.findings-emnlp.926.pdf",
        },
        { label: "Code", url: "https://github.com/YujunZhou/FineLogic" },
      ],
    },
    {
      id: "naacl25-trusteval",
      venue: "NAACL 2025 Demo",
      award: null,
      title:
        "TrustEval: A Dynamic Evaluation Toolkit on Trustworthiness of Generative Foundation Models",
      authors:
        "Yanbo Wang*, <strong>Jiayi Ye*</strong>, Siyuan Wu*, Chujie Gao, Yue Huang, et al.",
      thumbnail: "./assets/papers/naacl25-trusteval.png",
      mainUrl: "https://aclanthology.org/2025.naacl-demo.8/",
      links: [
        { label: "Code", url: "https://github.com/TrustGen/TrustEval-toolkit" },
        { label: "PDF", url: "https://aclanthology.org/2025.naacl-demo.8.pdf" },
      ],
    },
  ],

  /**
   * Sidebar: Latest News (from CHI Honourable Mention onwards, incl. papers & milestones)
   */
  news: [
    {
      date: "2026 Sep",
      html: 'Our paper <a href="https://narra-gym.github.io/" target="_blank" rel="noopener">NARRA-Gym</a> was accepted to <strong>NeurIPS 2026</strong>!',
    },
    {
      date: "2026 Aug",
      html: 'Wrapped up my internship in Tokyo and joined <strong>Westlake University</strong> as a Ph.D. student advised by <a href="https://dll-wu.github.io/" target="_blank" rel="noopener">Prof. Zhenzhong Lan</a>.',
    },
    {
      date: "2026 Jul",
      html: 'Our paper <a href="https://aclanthology.org/2026.findings-acl.292/" target="_blank" rel="noopener">Guardian-as-an-Advisor</a> was accepted to <strong>ACL 2026 Findings</strong>.',
    },
    {
      date: "2026 Jun",
      html: 'Joined <strong>Institute of Science Tokyo &amp; Alaya Lab</strong> in Tokyo as a Visiting Scholar with <a href="https://erwinwu.com/" target="_blank" rel="noopener">Prof. Erwin Wu</a>.',
    },
    {
      date: "2026 May",
      html: 'Our paper <a href="https://dl.acm.org/doi/abs/10.1145/3770855.3817506" target="_blank" rel="noopener">AutoDavis</a> was accepted to <strong>KDD 2026</strong>.',
    },
    {
      date: "2026 Mar",
      html: 'Our paper <a href="https://dl.acm.org/doi/abs/10.1145/3772318.3790891" target="_blank" rel="noopener">My Favorite Streamer is an LLM</a> received an <strong>Honourable Mention Award</strong> at <strong>CHI 2026</strong> 🏅!',
    },
  ],

  /**
   * Sidebar: Experience & Education
   */
  timeline: [
    {
      org: "Westlake University",
      role: "Ph.D. in Artificial Intelligence",
      period: "2026 – Present",
    },
    {
      org: "Institute of Science Tokyo & Alaya Lab",
      role: "Visiting Scholar · Tokyo",
      period: "Jun – Aug 2026",
    },
    {
      org: "University of Notre Dame",
      role: "Research Intern · MINE Lab",
      period: "2024 – 2026",
    },
    {
      org: "Sichuan University",
      role: "B.Eng. in Cyber Science & Eng.",
      period: "2022 – 2026",
    },
  ],

  /**
   * Sidebar: Awards
   */
  honors: [
    { year: "2026", title: "CHI Honourable Mention Award" },
    { year: "2022", title: "ICPC Regional Contest, Silver Medal" },
    { year: "2021", title: "NOIP, First Prize" },
  ],
};
