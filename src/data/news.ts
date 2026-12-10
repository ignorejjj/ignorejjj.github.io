export interface NewsItem {
  date: string
  content: (string | { text: string; href: string })[]
}

// Dates and event selection confirmed by Jiajie Jin on 2026-12-09.
export const news: NewsItem[] = [
  {
    date: '2026.12.09',
    content: ['Introducing ', { text: 'G-RFT', href: 'https://arxiv.org/abs/2612.14636' }, ' for long-horizon search agents. It reuses cross-trajectory evidence to guide selective continuation, producing more correct trajectories at comparable synthesis cost.'],
  },
  {
    date: '2026.12',
    content: ['Introducing ', { text: 'FlashRSI', href: 'https://arxiv.org/abs/2611.40408' }, ', a recursive self-improvement framework for long-horizon agents. It turns failures at the agent\'s error frontier into targeted training signals.'],
  },
  {
    date: '2026.11',
    content: ['Introducing ', { text: 'CoworkOS', href: 'https://arxiv.org/abs/2611.03178' }, ', a system for scaling agent coworkers for real-world automation. Shared workspaces and persistent memory support long-running human–agent collaboration.'],
  },
  {
    date: '2026.11',
    content: ['Honored to be named a global top-20 finalist for the Baidu Scholarship!'],
  },
  {
    date: '2026.11',
    content: ['Contributed to ', { text: 'Sage S2.1 Flash', href: 'https://arxiv.org/abs/2611.21072' }, ', a foundation model for general-purpose and scientific tasks. Check out our technical report!'],
  },
  {
    date: '2026.10',
    content: ['Honored to be selected for the CAST Young Science and Technology Talent Cultivation Program!'],
  },
  {
    date: '2026.09',
    content: ['Contributed to ', { text: 'Atria Dawn', href: 'https://arxiv.org/abs/2609.15818' }, ', working on search capabilities for foundation-model post-training at Shanghai AI Laboratory.'],
  },
  {
    date: '2026.09',
    content: [{ text: 'VeriGraph', href: 'https://arxiv.org/abs/2606.16603' }, ' is accepted at NeurIPS 2026! We make data-analytic agents verifiable by grounding their reasoning in explicit evidence graphs.'],
  },
  {
    date: '2026.08',
    content: ['Honored to be selected for the CIE–Tencent Ph.D. Research Incentive Program (Hunyuan Large Model Track)!'],
  },
  {
    date: '2026.07',
    content: ['Joined Shanghai AI Laboratory to work on search capabilities and post-training for foundation models.'],
  },
  {
    date: '2026.07',
    content: ['Honored to be selected as a BAAI Qingyuan InnoVibe Academic Rising Star, among 25 researchers worldwide!'],
  },
  {
    date: '2026.06.11',
    content: ['Introducing ', { text: 'Arbor', href: 'https://arxiv.org/abs/2606.11926' }, ', an autonomous research framework that grows a hypothesis tree to organize long-horizon experiments and learn from past results. [', { text: 'code', href: 'https://github.com/RUC-NLPIR/Arbor' }, ']'],
  },
  {
    date: '2026.04',
    content: [{ text: 'FinSight', href: 'https://arxiv.org/abs/2510.16844' }, ' received the ACL 2026 SAC Highlight Paper Award and was selected for an oral presentation!'],
  },
  {
    date: '2026.04',
    content: [{ text: 'LaSER', href: 'https://arxiv.org/abs/2603.01425' }, ' and ', { text: 'HiRA', href: 'https://arxiv.org/abs/2507.02652' }, ' are accepted at SIGIR 2026, both as oral presentations! Our work advances efficient retrieval and hierarchical reasoning for deep search.'],
  },
  {
    date: '2025.08',
    content: ['Our team won the AFAC Financial Intelligence Challenge track championship, ranking first among 1,289 teams!'],
  },
  {
    date: '2025.06',
    content: [{ text: 'FlashRAG', href: 'https://arxiv.org/abs/2405.13576' }, ' is accepted at TheWebConf 2025 as an oral presentation! Our modular toolkit makes RAG research easier to reproduce and extend.'],
  },
].sort((a, b) => b.date.localeCompare(a.date))
