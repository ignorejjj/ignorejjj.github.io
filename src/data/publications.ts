export interface Publication {
  title: string
  authors: string
  venue: string
  year: number
  image: string
  authorPosition: number
  badges?: string[]
  paperUrl?: string
  codeUrl?: string
  extraLinks?: { label: string; url: string }[]
  highlight?: boolean
}

// Verified against Google Scholar on 2026-12-09; duplicate publication versions merged.
export const publications: Publication[] = [
  {
    "title": "Scaling Trajectory Evolution for Long-Horizon Search Agents",
    "authors": "Jiajie Jin*, Shihong Yi*, ZhuoHui Sheng, Binze Hu, Yujia Chen, Xinyu Yang, Guanting Dong, Yuyang Hu, Xiaoxi Li, Senjie Jin, Tao Gui, Qi Zhang, Yutao Zhu, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "image": "/research/grft.png",
    "authorPosition": 1,
    "paperUrl": "https://arxiv.org/abs/2612.14636"
  },
  {
    "title": "CoworkOS: Scaling Agent Coworkers for Real-world Automation",
    "authors": "Jiajie Jin, Guanting Dong, Chengjun Pan, Xin Deng, Zhuohui Sheng, Guoqiang Wang, Tao Gui, Yutao Zhu, Yujia Chen, Shihong Yi, Binze Hu, Zhixiong Yang, Zhichao Sun, Rui Wang, Han Han, Mingyu Ma, Junhao Huang, Xiaotao Wang, Huicheng Jiang, Yuyang Hu, Xinyu Yang, Wanghan Xu, Yajie Yang, Zhecan Wang, Honglin Guo, Xiaoyu Xing, Xiaoqian Zhang, Yulun Zhu, Xiaoxi Li, Jiahang Lin, Shaofan Liu, Shihan Dou, Zhiheng Xi, Qi Zhang, Yu-Gang Jiang, See-Kiong Ng, Yang Zhang, Tat-Seng Chua, Ji-Rong Wen, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "highlight": true,
    "paperUrl": "https://arxiv.org/abs/2611.03178",
    "image": "/research/coworkos.png",
    "authorPosition": 1
  },
  {
    "title": "VeriGraph: Towards Verifiable Data-Analytic Agents",
    "authors": "Jiajie Jin*, Zhao Yang*, Wenle Liao, Yuyang Hu, Guanting Dong, Xiaoxi Li, Yutao Zhu, Zhicheng Dou",
    "venue": "NeurIPS 2026 (CCF-A)",
    "year": 2026,
    "highlight": true,
    "image": "/research/verigraph.png",
    "paperUrl": "https://arxiv.org/abs/2606.16603",
    "authorPosition": 1
  },
  {
    "title": "Toward Generalist Autonomous Research via Hypothesis-Tree Refinement",
    "authors": "Jiajie Jin*, Yuyang Hu*, Kai Qiu, Qi Dai, Chong Luo, Guanting Dong, Xiaoxi Li, Tong Zhao, Xiaolong Ma, Gongrui Zhang, Zhirong Wu, Bei Liu, Zhengyuan Yang, Linjie Li, Lijuan Wang, Hongjin Qian, Yutao Zhu, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "badges": [
      "BAAI Conference 2026 AI4Science Highlight Paper",
      "Hugging Face Daily Papers #1"
    ],
    "year": 2026,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2606.11926",
    "codeUrl": "https://github.com/RUC-NLPIR/Arbor",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/papers/2606.11926"
      }
    ],
    "image": "/research/arbor.png",
    "authorPosition": 1
  },
  {
    "title": "LaSER: Internalizing Explicit Reasoning into Latent Space for Dense Retrieval",
    "authors": "Jiajie Jin, Yanzhao Zhang, Mingxin Li, Dingkun Long, Pengjun Xie, Yutao Zhu, Zhicheng Dou",
    "venue": "SIGIR 2026, Oral (CCF-A)",
    "year": 2026,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2603.01425",
    "codeUrl": "https://github.com/ignorejjj/LaSER",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/Alibaba-NLP/LaSER-Qwen3-0.6B"
      }
    ],
    "image": "/research/laser.png",
    "authorPosition": 1
  },
  {
    "title": "HiRA: Decoupling Planning and Execution with Hierarchical Reasoning in Deep Search",
    "authors": "Jiajie Jin, Xiaoxi Li, Yuyao Zhang, Guanting Dong, Zhao Yang, Yutao Zhu, Zhicheng Dou",
    "venue": "SIGIR 2026, Oral (CCF-A)",
    "year": 2026,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2507.02652",
    "codeUrl": "https://github.com/ignorejjj/HiRA",
    "image": "/research/hira.jpg",
    "authorPosition": 1
  },
  {
    "title": "FinSight: Towards Real-World Financial Deep Research",
    "authors": "Jiajie Jin, Yuyao Zhang, Yimeng Xu, Hongjin Qian, Yutao Zhu, Zhicheng Dou",
    "venue": "ACL 2026 Main, Oral (CCF-A)",
    "badges": [
      "SAC Highlight"
    ],
    "year": 2026,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2510.16844",
    "codeUrl": "https://github.com/ignorejjj/FinSight",
    "image": "/research/finsight.png",
    "authorPosition": 1
  },
  {
    "title": "Hierarchical Document Refinement for Long-Context Retrieval-Augmented Generation",
    "authors": "Jiajie Jin, Xiaoxi Li, Guanting Dong, Yuyao Zhang, Yutao Zhu, Yongkang Wu, Zhonghua Li, Qi Ye, Zhicheng Dou",
    "venue": "ACL 2025 Main, Oral (CCF-A)",
    "year": 2025,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2505.10413",
    "codeUrl": "https://github.com/ignorejjj/LongRefiner",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/collections/jinjiajie/longrefiner"
      }
    ],
    "image": "/research/longrefiner.jpg",
    "authorPosition": 1
  },
  {
    "title": "WebThinker: Empowering Large Reasoning Models with Deep Research Capability",
    "authors": "Xiaoxi Li*, Jiajie Jin*, Guanting Dong*, Hongjin Qian, Yongkang Wu, Ji-Rong Wen, Yutao Zhu, Zhicheng Dou",
    "venue": "NeurIPS 2025 (CCF-A)",
    "badges": [
      "Hugging Face Daily Papers #1"
    ],
    "year": 2025,
    "highlight": true,
    "paperUrl": "https://arxiv.org/pdf/2504.21776",
    "codeUrl": "https://github.com/RUC-NLPIR/WebThinker",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/lixiaoxi45/WebThinker-QwQ-32B"
      }
    ],
    "image": "/research/webthinker-framework.png",
    "authorPosition": 1
  },
  {
    "title": "FlashRAG: A Modular Toolkit for Efficient Retrieval-Augmented Generation Research",
    "authors": "Jiajie Jin, Yutao Zhu, Guanting Dong, Yuyao Zhang, Xinyu Yang, Chenghao Zhang, Tong Zhao, Zhao Yang, Zhicheng Dou, Ji-Rong Wen",
    "venue": "TheWebConf 2025 Resource, Oral (CCF-A)",
    "year": 2025,
    "highlight": true,
    "paperUrl": "https://arxiv.org/abs/2405.13576",
    "codeUrl": "https://github.com/RUC-NLPIR/FlashRAG",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/datasets/RUC-NLPIR/FlashRAG_datasets"
      }
    ],
    "image": "/research/flashrag.jpg",
    "authorPosition": 1
  },
  {
    "title": "The Rules of the Game: A Survey of Rubrics for Large Language Models",
    "authors": "Wenhan Liu, Jiajie Jin, Zhaoheng Huang, Tongyu Wen, Guanting Dong, Ziliang Zhao, Yutao Zhu, Zhicheng Dou, Ji-Rong Wen",
    "venue": "2026",
    "year": 2026,
    "paperUrl": "https://github.com/8421BCD/Rubrics_Survey",
    "image": "/research/rubrics.png",
    "authorPosition": 2
  },
  {
    "title": "RAG-Critic: Leveraging Automated Critic-Guided Agentic Workflow for Retrieval Augmented Generation",
    "authors": "Guanting Dong, Jiajie Jin, Xiaoxi Li, Yutao Zhu, Zhicheng Dou, Ji-Rong Wen",
    "venue": "ACL 2025 Main (CCF-A)",
    "year": 2025,
    "paperUrl": "https://aclanthology.org/2025.acl-long.179.pdf",
    "codeUrl": "https://github.com/RUC-NLPIR/RAG-Critic",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/dongguanting/RAG-Critic-3B"
      }
    ],
    "image": "/research/paper-12.png",
    "authorPosition": 2
  },
  {
    "title": "RetroLLM: Empowering Large Language Models to Retrieve Fine-Grained Evidence within Generation",
    "authors": "Xiaoxi Li, Jiajie Jin, Yujia Zhou, Yongkang Wu, Zhonghua Li, Qi Ye, Zhicheng Dou",
    "venue": "ACL 2025 Main (CCF-A)",
    "year": 2025,
    "paperUrl": "https://arxiv.org/pdf/2412.11919",
    "codeUrl": "https://github.com/sunnynexus/RetroLLM",
    "image": "/research/paper-14.png",
    "authorPosition": 2
  },
  {
    "title": "Single LLM, Multiple Roles: A Unified Retrieval-Augmented Generation Framework Using Role-Specific Token Optimization",
    "authors": "Yutao Zhu, Jiajie Jin, Hongjin Qian, Zheng Liu, Zhicheng Dou, Ji-Rong Wen",
    "venue": "EMNLP 2025 Main (CCF-B)",
    "year": 2025,
    "paperUrl": "https://arxiv.org/pdf/2505.15444",
    "image": "/research/paper-17.png",
    "authorPosition": 2
  },
  {
    "title": "From Matching to Generation: A Survey on Generative Information Retrieval",
    "authors": "Xiaoxi Li, Jiajie Jin, Yujia Zhou, Yuyao Zhang, Peitian Zhang, Yutao Zhu, Zhicheng Dou",
    "venue": "TOIS, 2025 (CCF-A)",
    "year": 2025,
    "paperUrl": "https://arxiv.org/pdf/2404.14851",
    "codeUrl": "https://github.com/RUC-NLPIR/GenIR-Survey",
    "image": "/research/paper-19.png",
    "authorPosition": 2
  },
  {
    "title": "Reta-LLM: A Retrieval-Augmented Large Language Model Toolkit",
    "authors": "Jiongnan Liu, Jiajie Jin, Zihan Wang, Jiehan Cheng, Zhicheng Dou, Ji-Rong Wen",
    "venue": "Arxiv 2023",
    "year": 2023,
    "paperUrl": "https://arxiv.org/pdf/2306.05212",
    "codeUrl": "https://github.com/RUC-GSAI/YuLan-IR",
    "image": "/research/paper-26.png",
    "authorPosition": 2
  },
  {
    "title": "Beyond Matching: Category-Guided Latent Intent Reasoning for Generative Retrieval in E-Commerce",
    "authors": "Fuwei Zhang, Xiaoyu Liu, Jiajie Jin, Jiale Mao, Wei Chen, Dongbo Xi, Yifan Yang, Peng Yan, Zichao Hao, Zhao Zhang, Fuzhen Zhuang",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2606.07075",
    "image": "/research/new-28.png",
    "authorPosition": 3
  },
  {
    "title": "Agent-Reflex: Teaching Language Agents to Act Reflectively",
    "authors": "Guanting Dong, Xinyu Yang, Jiajie Jin, Yuyang Hu, Xiaoshuai Song, Yifei Chen, Xiaoxi Li, Jiejun Tan, Yutao Zhu, Tat-Seng Chua, Ji-Rong Wen, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2610.17953",
    "image": "/research/new-32.png",
    "authorPosition": 3
  },
  {
    "title": "Web Sitemap Knowledge Can Enhance Autonomous Browsing",
    "authors": "Yuyao Zhang, Hongyu Lu, Jiajie Jin, Hongjin Qian, Shiyu Li, Zhao Yang, Yutao Zhu, Ji-Rong Wen, Zhicheng Dou",
    "venue": "ACL 2026 Findings (CCF-A)",
    "year": 2026,
    "paperUrl": "https://aclanthology.org/2026.findings-acl.1465/",
    "image": "/research/sitemap.png",
    "authorPosition": 3
  },
  {
    "title": "Search-o1: Agentic Search-Enhanced Large Reasoning Models",
    "authors": "Xiaoxi Li, Guanting Dong, Jiajie Jin, Yuyao Zhang, Yujia Zhou, Yutao Zhu, Peitian Zhang, Zhicheng Dou",
    "venue": "EMNLP 2025 Main, Oral (CCF-B)",
    "year": 2025,
    "paperUrl": "https://arxiv.org/pdf/2501.05366",
    "codeUrl": "https://github.com/sunnynexus/Search-o1",
    "extraLinks": [
      {
        "label": "Twitter",
        "url": "https://x.com/_akhaliq/status/1877584951840764166"
      }
    ],
    "image": "/research/paper-16.png",
    "authorPosition": 3
  },
  {
    "title": "Metacognitive Retrieval-Augmented Large Language Models",
    "authors": "Yujia Zhou, Zheng Liu, Jiajie Jin, Jian-Yun Nie, Zhicheng Dou",
    "venue": "TheWebConf 2024 Oral (CCF-A)",
    "year": 2024,
    "paperUrl": "https://arxiv.org/pdf/2402.11626",
    "codeUrl": "https://github.com/ignorejjj/MetaRAG",
    "image": "/research/paper-22.png",
    "authorPosition": 3
  },
  {
    "title": "Cognitive Personalized Search Integrating Large Language Models with an Efficient Memory Mechanism",
    "authors": "Yujia Zhou, Qiannan Zhu, Jiajie Jin, Zhicheng Dou",
    "venue": "TheWebConf 2024 Oral (CCF-A)",
    "year": 2024,
    "paperUrl": "https://arxiv.org/pdf/2402.10548",
    "image": "/research/paper-23.png",
    "authorPosition": 3
  },
  {
    "title": "GISA: A Benchmark for General Information-Seeking Assistant",
    "authors": "Yutao Zhu, Xingshuo Zhang, Maosen Zhang, Jiajie Jin, Liancheng Zhang, Xiaoshuai Song, Kangzhi Zhao, Wencong Zeng, Ruiming Tang, Han Li, Ji-Rong Wen, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/pdf/2602.08543",
    "image": "/research/paper-5.png",
    "authorPosition": 4
  },
  {
    "title": "Tool-Star: Empowering LLM-Brained Multi-Tool Reasoner via Reinforcement Learning",
    "authors": "Guanting Dong, Yifei Chen, Xiaoxi Li, Jiajie Jin, Hongjin Qian, Yutao Zhu, Hangyu Mao, Guorui Zhou, Zhicheng Dou, Ji-Rong Wen",
    "venue": "SIGIR 2026 (CCF-A)",
    "year": 2026,
    "paperUrl": "https://arxiv.org/pdf/2505.16410",
    "codeUrl": "https://github.com/dongguanting/Tool-Star",
    "image": "/research/paper-10.png",
    "authorPosition": 4
  },
  {
    "title": "StateGuard: Analytical-state management with validity-aware intervention for long-horizon data agents",
    "authors": "Wenle Liao, Zhao Wang, Jingchao Zhang, Jiajie Jin, Yimeng Xu, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2609.34134",
    "image": "/research/new-33.png",
    "authorPosition": 4
  },
  {
    "title": "Towards Long-Horizon Agents: A Survey",
    "authors": "Guanting Dong, Xiaoshuai Song, Yuyang Hu, Jiajie Jin, Chenghao Zhang, Yifei Chen, Xiaoxi Li, H. Yuan, Xinyu Yang, et al.",
    "venue": "2026",
    "year": 2026,
    "paperUrl": "https://github.com/RUC-NLPIR/Awesome-Long-Horizon-Agents",
    "image": "/research/long.png",
    "authorPosition": 4
  },
  {
    "title": "Neuro-Symbolic Query Compiler",
    "authors": "Yuyao Zhang, Zhicheng Dou, Xiaoxi Li, Jiajie Jin, Yongkang Wu, Zhonghua Li, Qi Ye, Ji-Rong Wen",
    "venue": "ACL 2025 Findings (CCF-A)",
    "year": 2025,
    "paperUrl": "https://arxiv.org/pdf/2505.11932",
    "codeUrl": "https://github.com/YuyaoZhangQAQ/QCompiler",
    "image": "/research/paper-13.png",
    "authorPosition": 4
  },
  {
    "title": "DeepAgent: A General Reasoning Agent with Scalable Toolsets",
    "authors": "Xiaoxi Li, Wenxiang Jiao, Jiarui Jin, Guanting Dong, Jiajie Jin, Yinuo Wang, Hao Wang, Yutao Zhu, Ji-Rong Wen, Yuan Lu, Zhicheng Dou",
    "venue": "TheWebConf 2026 (CCF-A)",
    "year": 2026,
    "paperUrl": "https://arxiv.org/pdf/2510.21618",
    "image": "/research/paper-8.png",
    "authorPosition": 5
  },
  {
    "title": "Retrieving Intent-covering Demonstrations for Clarification Generation in Conversational Search Systems",
    "authors": "Ziliang Zhao, Changle Qu, Zhicheng Dou, Haonan Chen, Jiajie Jin",
    "venue": "KDD 2025 (CCF-A)",
    "year": 2025,
    "image": "/research/paper-20.png",
    "paperUrl": "https://doi.org/10.1145/3711896.3737104",
    "authorPosition": 5
  },
  {
    "title": "Toward Generalized Web Agent Training: A Deep Dive into Entropy-Balanced Reinforcement Learning",
    "authors": "Guanting Dong, Licheng Bao, Zhongyuan Wang, Kangzhi Zhao, Xiaoxi Li, Jiajie Jin, Jinghan Yang, Hangyu Mao, Fuzheng Zhang, Kun Gai, Guorui Zhou, Yutao Zhu, Ji-Rong Wen, Zhicheng Dou",
    "venue": "TheWebConf 2026, Oral (CCF-A)",
    "year": 2026,
    "paperUrl": "https://arxiv.org/pdf/2510.14545",
    "image": "/research/paper-9.png",
    "authorPosition": 6
  },
  {
    "title": "ToolSpace: Scaling Tool-Centric Environment Synthesis for Long-Horizon Agents",
    "authors": "Guanting Dong, Zhichao Sun, Xinyu Yang, Rui Wang, Xin Deng, Jiajie Jin, Zhixiong Yang, Junhao Huang, Han Han, Mingyu Ma, Xiaotao Wang, Yuyang Hu, Xiaoshuai Song, Xiaoxi Li, Jiejun Tan, Zhecan Wang, Shihan Dou, Honglin Guo, Zhiheng Xi, Tao Gui, Tao Ji, Qi Zhang, Yutao Zhu, Ji-Rong Wen, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2611.05036",
    "image": "/research/new-30.png",
    "authorPosition": 6
  },
  {
    "title": "Pushing the Error Frontier: Recursive Self-Improvement of Long-Horizon Agents via Frontier-Aligned Self-Distillation",
    "authors": "Yuyang Hu, Yashu Liu, Tong Zhao, Xuanyu Zhou, Hongjin Qian, Jiajie Jin, Ling Huang, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2611.40408",
    "image": "/research/new-36.png",
    "authorPosition": 6
  },
  {
    "title": "Trustworthiness in Retrieval-Augmented Generation Systems: A Survey",
    "authors": "Yujia Zhou, Wenbo Zhang, Jingying Shao, Yan Liu, Xiaoxi Li, Jiajie Jin, Hongjin Qian, Zheng Liu, Chaozhuo Li, Jason Chen Zhang, Zhicheng Dou, Philip S. Yu, Jiaxin Mao",
    "venue": "Arxiv 2024",
    "year": 2024,
    "paperUrl": "https://arxiv.org/pdf/2409.10102",
    "codeUrl": "https://github.com/smallporridge/TrustworthyRAG",
    "image": "/research/paper-21.png",
    "authorPosition": 6
  },
  {
    "title": "EvoIn: Bridging Evolution and Internalization for Agent Fine-Tuning",
    "authors": "Shihan Dou, Shaofan Liu, Zhonghang Lu, Jiahang Lin, Shichun Liu, Binghai Wang, Jiajie Jin, Guanting Dong, Tao Gui, Qi Zhang, Xuanjing Huang",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2609.35290",
    "image": "/research/new-34.png",
    "authorPosition": 7
  },
  {
    "title": "OmniGAIA: Towards Native Omni-Modal AI Agents",
    "authors": "Xiaoxi Li, Wenxiang Jiao, Jiarui Jin, Haoxuan Li, Hao Wang, Shijian Wang, Guanting Dong, Jiajie Jin, Yinuo Wang, Yuan Lu, Ji-Rong Wen, Zhicheng Dou, Zhouchen Lin",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/pdf/2602.22897",
    "codeUrl": "https://github.com/RUC-NLPIR/OmniGAIA",
    "extraLinks": [
      {
        "label": "HuggingFace",
        "url": "https://huggingface.co/collections/RUC-NLPIR/omnigaia"
      }
    ],
    "image": "/research/paper-3.png",
    "authorPosition": 8
  },
  {
    "title": "Atria Dawn: The Dawn of Agentic Superintelligence",
    "authors": "Honglin Guo, Tao Gui, Kun Cai, Haodong Chen, Yicheng Chen, Guanting Dong, Qiming Ge, Yuyang Hu, Zixian Huang, Jiajie Jin, Alexander Lam, Yining Li, Jiahang Lin, Yanjiang Liu, Xinyu Lu, Haijun Lv, Zerun Ma, Junlin Shang, Qisheng Su, Guoqiang Wang, Rui Wang, Zhecan Wang, Hao Xiang, Xinchen Xie, Shuhao Xing, Xiaoyu Xing, Wanghan Xu, Xinyu Yang, Yajie Yang, Chengfeng Zhao, Haoran Zhao, Penghao Zhao, Ruojun Zhou, Yunhua Zhou, Dongsheng Zhu, Yicheng Zou, Qiye Cai, Xinmeng Che, Jiabei Chen, Jiahao Chen, Jiayi Chen, Yujia Chen, Lizhi Cui, Youheng Dai, Xin Deng, Yi Dong, Shihan Dou, Chenya Gu, Xu Guo, Ding Han, Feiyang Hao, Haotan He, Jie Hou, Binze Hu, Zijian Hu, Junhao Huang, Huicheng Jiang, Jiazhen Jiang, Shufan Jiang, Jiahao Kuang, Bowen Lai, Bo Li, Jiaqiang Li, Peng Li, Qilong Li, Zhuoqun Li, Jiaxiang Liu, Shuainan Liu, Tong Liu, Yi Liu, Zhonghang Lu, Jianwen Luo, Yanyi Luo, Huijie Lv, Ningsheng Ma, Houcheng Min, Chengjun Pan, Qiyuan Peng, Xiaoxuan Peng, Jianmin Qian, Jiantao Qiu, Wanying Ren, Huayu Sha, Jifei Shan, Zixin Shang, Bing Shao, Zhuohui Sheng, Jiayang Shi, Yang Shu, Aierpanjiang Simayi, Sirui Song, Yuxiao Song, Zhe Sun, Zhichao Sun, Wenzhe Tan, Wenhui Tian, Zhongbo Tian, Hanchen Wang, Pengbo Wang, Rui Wang, Yiding Wang, Yuhui Wang, Zhiheng Xi, Caijun Xu, Chao Xu, Yongfeng Xu, Xiaolei Yang, Zhixiong Yang, Qian Yao, Shihong Yi, Yuankai Ying, Jia Yu, Dingbo Yuan, Hao Yuan, Junjie Yuan, Bo Zhang, Caixian Zhang, Qiuyinzhe Zhang, Jiyuan Zhao, Ying Zhao, Pujun Zheng, Xiaoxue Zhong, Xiaohao Zhou, Xinyu Zhou, Guanru Zhu, Yulun Zhu, Yaojie Lu, Tao Ji, Hongyu Lin, Yutao Zhu, Pengfei Cao, Guoxiu He, Xianpei Han, Ben He, Zhicheng Dou, Kang Liu, Qi Zhang, Le Sun, Jun Zhao, Ji-Rong Wen, Xuanjing Huang, Yu-Gang Jiang, Bowen Zhou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2609.15818",
    "image": "/research/new-39.png",
    "authorPosition": 10
  },
  {
    "title": "Agent-World: Scaling Real-World Environment Synthesis for Evolving General Agent Intelligence",
    "authors": "Guanting Dong, Junting Lu, Junjie Huang, Wanjun Zhong, Longxiang Liu, Shijue Huang, Zhenyu Li, Yang Zhao, Xiaoshuai Song, Xiaoxi Li, Jiajie Jin, Yutao Zhu, Hanbin Wang, Fangyu Lei, Qinyu Luo, Mingyang Chen, Zehui Chen, Jiazhan Feng, Ji-Rong Wen, Zhicheng Dou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2604.18292",
    "image": "/research/new-9.png",
    "authorPosition": 11
  },
  {
    "title": "Sage S2.1 Flash Technical Report",
    "authors": "Kun Cai, Haodong Chen, Guangran Cheng, Qingxiu Cheng, Xu Dai, Guanting Dong, Qiming Ge, Lixin Gu, Tao Gui, Honglin Guo, Yuyang Hu, Zixian Huang, Jiajie Jin, Alexander Lam, Jiaqiang Li, Yining Li, Jiahang Lin, Yanjiang Liu, Xinyu Lu, Haijun Lv, Ningsheng Ma, Zerun Ma, Minlong Peng, Jianmin Qian, Huayu Sha, Junlin Shang, Shuo Shen, Qisheng Su, Jiajun Sun, Yanan Sun, Zhichao Sun, Ran Tao, Zhongbo Tian, Guoqiang Wang, Hui Wang, Rui Wang, Yiding Wang, Zhecan Wang, Hao Xiang, Xinchen Xie, Shuhao Xing, Xiaoyu Xing, Wanghan Xu, Xinyu Yang, Yajie Yang, Dingbo Yuan, Yuhang Zang, Hongjie Zhang, Chengfeng Zhao, Haoran Zhao, Penghao Zhao, Ruojun Zhou, Dongsheng Zhu, Yicheng Zou, Qiye Cai, Yifei Cao, Xinmeng Che, Hongji Chen, Jiabei Chen, Jiadong Chen, Jiahao Chen, Jiayi Chen, Xinjie Chen, Yujia Chen, Xin Deng, Yi Dong, Yichen Dong, Wenjie Fu, Jianing Geng, Chenyang Gu, Ding Han, Han Han, Feiyang Hao, Haotan He, Qiushi He, Xufeng He, Xin Hong, Jie Hou, Binze Hu, Yongkang Hu, Zijian Hu, Enfu Huang, Junhao Huang, Changhao Jiang, Huicheng Jiang, Jiazhen Jiang, Shufan Jiang, Wenqing Jing, Jiahao Kuang, Bowen Lai, Bo Li, Qi Li, Qilong Li, Zhuoqun Li, Tianhao Liang, Jiaxiang Liu, Junzhang Liu, Shaofan Liu, Shuainan Liu, Tong Liu, Yi Liu, Ziyu Liu, Zhonghang Lu, Jianwen Luo, Xuan Luo, Yanyi Luo, Huijie Lv, Mingyu Ma, Houcheng Min, Hongjun Mo, Songhao Ni, Chengjun Pan, Qiyuan Peng, Xiaoxuan Peng, Wanying Ren, Runhui Ruan, Jifei Shan, Zixin Shang, Bing Shao, Zhuohui Sheng, Jiayang Shi, Qingyun Shi, Yang Shu, Aierpanjiang Simayi, Sirui Song, Yuxiao Song, Jiahao Sun, Zhe Sun, Wenzhe Tan, Guoxiang Wang, Hanchen Wang, Jie Wang, Pengbo Wang, Qing Wang, Rui Wang, Weihang Wang, Xiaotao Wang, Yuhui Wang, Zhekai Wang, Zihan Wang, Zile Wang, Jinke Wu, Liwei Wu, Xuansheng Wu, Yida Wu, Yihao Wu, Yinqi Wu, Yue Wu, Yuhan Wu, Yuwa Wu, Zhiheng Xi, Ying Xiao, Zhide Xie, Caijun Xu, Xingle Xu, Yichen Xu, Yongfeng Xu, Xiaolei Yang, Zhixiong Yang, Jiacheng Yao, Dingcheng Yi, Shihong Yi, Jinhui Yin, Peizhou Yu, Shan Yu, Hao Yuan, Junjie Yuan, Xiongyao Zha, Bo Zhang, Caixian Zhang, Kaicheng Zhang, Pengxiang Zhang, Qiuyinzhe Zhang, Wei Zhang, Xiaoqian Zhang, Xinsen Zhang, Jiyuan Zhao, Shuyu Zhao, Pujun Zheng, Zheyu Zheng, Xiaoxue Zhong, Peiheng Zhou, Xiaohao Zhou, Xinyu Zhou, Fangyi Zhu, Guanru Zhu, Yulun Zhu, Jiabao Zhuang, Pengfei Cao, Zhicheng Dou, Xianpei Han, Ben He, Guoxiu He, Xuanjing Huang, Tao Ji, Yu-Gang Jiang, Dahua Lin, Hongyu Lin, Kang Liu, Yaojie Lu, Le Sun, Ji-Rong Wen, Jun Zhao, Yutao Zhu, Qi Zhang, Bowen Zhou",
    "venue": "Arxiv 2026",
    "year": 2026,
    "paperUrl": "https://arxiv.org/abs/2611.21072",
    "image": "/research/new-37.png",
    "authorPosition": 13
  },
  {
    "title": "Advancing Presurgical Non-Invasive Molecular Subgroup Prediction in Medulloblastoma Using Artificial Intelligence and MRI Signatures",
    "authors": "Yan-Ran (Joyce) Wang, Pengcheng Wang, Zihan Yan, Quan Zhou, Fatma Gunturkun, Peng Li, Yanshen Hu, Wei Emma Wu, Kankan Zhao, Michael Zhang, Haoyi Lv, Lehao Fu, Jiajie Jin, Qing Du, Haoyu Wang, Kun Chen, Liangqiong Qu, Keldon Lin, Michael Iv, Hao Wang, Xiaoyan Sun, Hannes Vogel, Summer Han, Lu Tian, Feng Wu, Jian Gong",
    "venue": "Cancer Cell, 2024",
    "year": 2024,
    "image": "/research/paper-25.jpg",
    "paperUrl": "https://doi.org/10.1016/j.ccell.2024.06.002",
    "authorPosition": 13
  }
]

export const publicationYears = [...new Set(publications.map(p => p.year))].sort((a, b) => b - a)
