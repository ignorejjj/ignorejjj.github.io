export interface NewsItem {
  date: string
  content: (string | { text: string; href: string })[]
}

// Display news dates consistently at month precision (YYYY.MM).
export const news: NewsItem[] = [
  {
    date: '2026.12',
    content: ['Released ', { text: 'G-RFT', href: 'https://arxiv.org/abs/2612.14636' }, ' for long-horizon search agents.'],
  },
  {
    date: '2026.12',
    content: ['Awarded the Fundamental Research Project for PhD Students, NSFC (国家自然科学基金青年学生基础研究项目-博士生).'],
  },
  {
    date: '2026.12',
    content: ['Released ', { text: 'FlashRSI', href: 'https://arxiv.org/abs/2611.40408' }, ', a recursive self-improvement framework for long-horizon agents.'],
  },
  {
    date: '2026.11',
    content: ['Released ', { text: 'CoworkOS', href: 'https://arxiv.org/abs/2611.03178' }, ', a harness for scaling real-world agent coworkers.'],
  },
  {
    date: '2026.11',
    content: ['Selected as a global top-20 finalist for the Baidu Scholarship.'],
  },
  {
    date: '2026.11',
    content: ['Released ', { text: 'Sage S2.1 Flash', href: 'https://arxiv.org/abs/2611.21072' }, ' (core contributor, leading search & harness).'],
  },
  {
    date: '2026.10',
    content: ['Selected for the CAST Young Science and Technology Talent Cultivation Program.'],
  },
  {
    date: '2026.09',
    content: ['Released ', { text: 'Atria Dawn', href: 'https://arxiv.org/abs/2609.15818' }, ' (core contributor, leading search & harness).'],
  },
  {
    date: '2026.09',
    content: [{ text: 'VeriGraph', href: 'https://arxiv.org/abs/2606.16603' }, ' accepted to NeurIPS 2026.'],
  },
  {
    date: '2026.08',
    content: ['Selected for the CIE–Tencent Ph.D. Research Incentive Program (Hunyuan Large Model Track).'],
  },
  {
    date: '2026.07',
    content: ['Joined the Foundation LLM Team at Shanghai AI Laboratory, leading search capability development.'],
  },
  {
    date: '2026.07',
    content: ['Selected as a BAAI Qingyuan InnoVibe Academic Rising Star (25 selected worldwide).'],
  },
  {
    date: '2026.06',
    content: ['Released ', { text: 'Arbor', href: 'https://arxiv.org/abs/2606.11926' }, ', an autonomous research framework based on hypothesis-tree refinement. [', { text: 'code', href: 'https://github.com/RUC-NLPIR/Arbor' }, ']'],
  },
  {
    date: '2026.04',
    content: [{ text: 'FinSight', href: 'https://arxiv.org/abs/2510.16844' }, ' accepted to ACL 2026 as an oral presentation and received the SAC Highlight Paper Award.'],
  },
  {
    date: '2026.04',
    content: [{ text: 'LaSER', href: 'https://arxiv.org/abs/2603.01425' }, ' and ', { text: 'HiRA', href: 'https://arxiv.org/abs/2507.02652' }, ' accepted to SIGIR 2026, both as oral presentations.'],
  },
  {
    date: '2025.08',
    content: ['Our team won the AFAC Financial Intelligence Challenge track championship (1st of 1,289 teams).'],
  },
  {
    date: '2025.06',
    content: [{ text: 'FlashRAG', href: 'https://arxiv.org/abs/2405.13576' }, ' accepted to TheWebConf 2025 as an oral presentation.'],
  },
].sort((a, b) => b.date.localeCompare(a.date))
