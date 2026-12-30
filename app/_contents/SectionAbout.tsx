import { LANGUAGES } from '../_constants/language'
import { LINK } from '../_constants/link'

export const SECTION_ABOUT = {
  profile: {
    [LANGUAGES.EN]: [
      '**Name** : Daichi Kato (加藤 大地)',
      '**Affiliation** : Preferred Networks, Inc., Tokyo, Japan',
      '**Occupation** : Software Engineer',
    ],
    [LANGUAGES.JP]: [
      '名前 : 加藤 大地 (Daichi Kato)',
      '所属 : Preferred Networks',
      '職種 : ソフトウェアエンジニア',
    ],
  },
  history: {
    [LANGUAGES.EN]: [
      {
        title: 'Born in Miyagi, Japan',
        period: '2001/02',
      },
      {
        title: 'Sendai Daini High School, Miyagi, Japan',
        period: '2016/04 ~ 2019/03',
      },
      {
        title: 'Department of Information Science, The University of Tokyo, Japan',
        period: '2019/04 ~ 2023/03',
      },
      {
        title:
          'Department of Computer Science, Graduate School of Information Science and Technology, The University of Tokyo, Japan',
        period: '2023/04 ~ 2025/03',
      },
      {
        title:
          'Preferred Networks, Inc., Tokyo, Japan',
        period: '2025/04 ~ Present',
      },
    ],
    [LANGUAGES.JP]: [
      {
        title: '宮城県で生まれる',
        period: '2001/02',
      },
      {
        title: '宮城県 仙台第二高等学校',
        period: '2016/04 ~ 2019/03',
      },
      {
        title: '東京大学 理科一類・理学部情報科学科',
        period: '2019/04 ~ 2023/03',
      },
      {
        title: '東京大学大学院 情報理工学系研究科コンピュータ科学専攻',
        period: '2023/04 ~ 2025/03',
      },
      {
        title: 'Preferred Networks',
        period: '2025/04 ~ 現在',
      },
    ],
  },
  awards: [
    {
      period: '2024–2025',
      title: {
        [LANGUAGES.EN]: `[Mitou Innovator — IPA Mitou Advanced Project](${LINK.MITOU_INNOVATOR})`,
        [LANGUAGES.JP]: `[未踏イノベータ — IPA 未踏アドバンスト事業](${LINK.MITOU_INNOVATOR})`,
      },
    },
    {
      period: `[2023](${LINK.YANS_2023_LINK}) & [2024](${LINK.YANS_2024_LINK})`,
      title: {
        [LANGUAGES.EN]: 'Excellence Award — YANS Hackathon',
        [LANGUAGES.JP]: '優秀賞 — NLP若手の会 (YANS) ハッカソン',
      },
    },
  ],
  skills: {
    [LANGUAGES.EN]: [
      {
        title: 'Languages',
        items: ['TypeScript / JavaScript', 'Python', 'PHP', 'Rust', 'C / C++', 'C#', 'OCaml', 'Dart'],
      },
      {
        title: 'Frontend',
        items: ['React', 'Next.js', 'Vue', 'Flutter', 'React Native'],
      },
      {
        title: 'Backend & Databases',
        items: ['FastAPI', 'Laravel', 'PostgreSQL', 'MySQL', 'SQLAlchemy'],
      },
      {
        title: 'Infrastructure & DevOps',
        items: ['Docker', 'Git', 'GitHub Actions', 'AWS', 'GCP', 'Firebase', 'Auth0'],
      },
      {
        title: 'Machine Learning & NLP',
        items: ['PyTorch', 'Deep Learning', 'Reinforcement Learning', 'LLMs'],
      },
      {
        title: 'Qualifications',
        items: [
          'Applied Information Technology Engineer Examination (2023/06)',
          'TOEFL iBT 90+',
          'TOEIC 900+',
        ],
      },
    ],
    [LANGUAGES.JP]: [
      {
        title: '言語',
        items: ['TypeScript / JavaScript', 'Python', 'PHP', 'Rust', 'C / C++', 'C#', 'OCaml', 'Dart'],
      },
      {
        title: 'フロントエンド',
        items: ['React', 'Next.js', 'Vue', 'Flutter', 'React Native'],
      },
      {
        title: 'バックエンド・DB',
        items: ['FastAPI', 'Laravel', 'PostgreSQL', 'MySQL', 'SQLAlchemy'],
      },
      {
        title: 'インフラ・DevOps',
        items: ['Docker', 'Git', 'GitHub Actions', 'AWS', 'GCP', 'Firebase', 'Auth0'],
      },
      {
        title: '機械学習・NLP',
        items: ['PyTorch', 'Deep Learning', 'Reinforcement Learning', 'LLMs'],
      },
      {
        title: '資格・語学',
        items: ['応用情報技術者試験 (2023/06)', 'TOEFL iBT 90+', 'TOEIC 900+'],
      },
    ],
  },
} as const
