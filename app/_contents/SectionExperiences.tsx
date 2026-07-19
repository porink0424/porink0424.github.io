import { LANGUAGES } from '../_constants/language'
import { LINK } from '../_constants/link'

export const SECTION_EXPERIENCES = {
  experience: {
    [LANGUAGES.EN]: [
      {
        title: 'Preferred Networks, Inc. — Software Engineer',
        period: '2025/04 ~ Present',
        content: `Full-stack engineer who builds client-facing products from PFN's research-grade AI technology, collaborating with researchers, engineers, and business teams. Joined as a summer intern in 2023 and worked part-time in 2024-2025. Representative work includes:\n・**PreferredAI Work Suite**: Designed and built a user-feedback-driven prompt optimization feature on top of an internal Optuna-based framework, enabling users to optimize prompts across multiple LLM blocks with a single accept/reject signal. [(Tech blog)](${LINK.PFN_BLOG_WORK_SUITE})\n・**Optuna / Optuna-dashboard**: Contributed regularly to PFN's open-source optimization libraries. [(Tech blog ja)](${LINK.PFN_BLOG_FREE_THREADING}) [(en)](${LINK.OPTUNA_MEDIUM_FREE_THREADING})\n・**PFN 4D Scan camera app**: During an earlier internship, built "Camera Banchō" to control dozens of heterogeneous cameras for 4D Scan, using a vendor-agnostic, pluggable architecture. [(Tech blog)](${LINK.PFN_BLOG})`,
      },
      {
        title: 'Bend Inc. — Full-Stack Engineer (Intern)',
        period: '2020/12 ~ 2023/08',
        content: `・Designed, developed, and maintained [MetaLife](${LINK.METALIFE}), a browser-based virtual-space communication platform (React, TypeScript) that reached 200,000+ users in its first 9 months and has since surpassed 1,000,000 cumulative users.\n・Led the migration of the rendering framework from Three.js to Phaser, cutting CPU usage by up to 50%.`,
      },
      {
        title: 'Additional Industry Experience',
        period: '',
        content:
          'Worked as an intern or part-time engineer at several companies, including LLM development at Matsuo Institute, AWS-based AI solutions infrastructure at PKSHA Technology, frontend development at teamLab, and Unity game development at Cygames; also completed a short internship at DeNA.',
      },
    ],
    [LANGUAGES.JP]: [
      {
        title: '株式会社Preferred Networks — ソフトウェアエンジニア',
        period: '2025/04 ~ 現在',
        content: `PFNの研究由来のAI技術をクライアント向けプロダクトに落とし込むフルスタックエンジニアとして、研究者・エンジニア・ビジネスチームと協働しています。2023年夏のインターン、2024〜2025年のパートタイムを経て入社しました。代表的な仕事:\n・**PreferredAI Work Suite**: Optunaベースの社内フレームワーク上に、ユーザーのAccept/Rejectのフィードバックだけで複数のLLMブロックのプロンプトを最適化できる機能を設計・開発しました。[(技術ブログ)](${LINK.PFN_BLOG_WORK_SUITE})\n・**Optuna / Optuna-dashboard**: PFNのOSS最適化ライブラリに継続的にコントリビュートしています。[(技術ブログ ja)](${LINK.PFN_BLOG_FREE_THREADING}) [(en)](${LINK.OPTUNA_MEDIUM_FREE_THREADING})\n・**4D Scan向けカメラ制御アプリ**: インターン時に、多数の異機種カメラを一括制御する「Camera番長」を、ベンダー非依存のプラガブルなアーキテクチャで開発しました。[(技術ブログ)](${LINK.PFN_BLOG})`,
      },
      {
        title: '株式会社ベンド — フルスタックエンジニア（インターン）',
        period: '2020/12 ~ 2023/08',
        content: `・ブラウザベースの仮想空間コミュニケーションプラットフォーム「[MetaLife](${LINK.METALIFE})」（React, TypeScript）の設計・開発・保守を担当。リリース9ヶ月で20万ユーザー、累計100万ユーザーを突破しました。\n・レンダリングフレームワークのThree.jsからPhaserへの移行を主導し、CPU使用率を最大50%削減しました。`,
      },
      {
        title: 'その他の実務経験',
        period: '',
        content:
          '松尾研究所でのLLM開発、PKSHA TechnologyでのAWSベースのAIソリューション基盤、チームラボでのフロントエンド開発、CygamesでのUnityゲーム開発など、複数の企業でインターン・パートタイムエンジニアとして勤務しました。DeNAの短期インターンにも参加しています。',
      },
    ],
  },
  awards: {
    [LANGUAGES.EN]: [
      {
        title: 'Mitou Innovator — IPA Mitou Advanced Project',
        period: '2024 ~ 2025',
        content: `Selected for a competitive national program for engineers and innovators. In a four-person team, co-developed an AI platform for dubbing Japanese anime while preserving the tone and atmosphere of the original work. The project was also selected for AIST's [Kakusei Project](${LINK.KAKUSEI}) and the University of Tokyo's [TODAI TO TEXAS](${LINK.TTT}), and was later spun out into DubGuild, Inc. [(Personal profile)](${LINK.MITOU_INNOVATOR})`,
      },
      {
        title: 'Excellence Award — YANS Hackathon',
        period: '2023 & 2024',
        content: `Won the Excellence Award in two consecutive years at the YANS Hackathon, an event for young NLP researchers, building web applications with the OpenAI API. [(2023)](${LINK.YANS_2023_LINK}) [(2024)](${LINK.YANS_2024_LINK})`,
      },
    ],
    [LANGUAGES.JP]: [
      {
        title: '未踏イノベータ — IPA 未踏アドバンスト事業',
        period: '2024 ~ 2025',
        content: `エンジニア・イノベータ向けの国の競争的プログラムに採択されました。4人チームで、日本語版の世界観を保ったままアニメを吹き替えるAIプラットフォームを開発。本プロジェクトは産総研の[「覚醒」プロジェクト](${LINK.KAKUSEI})、東京大学の[TODAI TO TEXAS](${LINK.TTT})にも採択され、後に株式会社DubGuildとしてスピンアウトしました。[(未踏名鑑)](${LINK.MITOU_INNOVATOR})`,
      },
      {
        title: '優秀賞 — NLP若手の会 (YANS) ハッカソン',
        period: '2023 & 2024',
        content: `NLP分野の若手研究者向けイベントYANSのハッカソンにて、OpenAI APIを用いたWebアプリケーションを開発し、2年連続で優秀賞を受賞しました。[(2023)](${LINK.YANS_2023_LINK}) [(2024)](${LINK.YANS_2024_LINK})`,
      },
    ],
  },
  projects: {
    [LANGUAGES.EN]: [
      {
        title: 'Game AI',
        period: '',
        content: `Built multiple game AI agents and engines: a [Python bot](${LINK.PYTRIS}) for the commercial puzzle game Puyo Puyo Tetris that reads game memory and sends inputs through virtual controllers, and competitive Reversi and Shogi engines — the [Reversi engine](${LINK.REVERSI}) written in Rust, compiled to WebAssembly behind a React/Three.js UI. [(Demo)](${LINK.REVERSI_DEMO})`,
      },
      {
        title: 'OCaml-subset Compiler',
        period: '',
        content: `Built a [compiler for a subset of OCaml](${LINK.PYCAML}) as a university course project, written in Python and OCaml, emitting assembly for a custom, RISC-V-based ISA designed for the course.`,
      },
    ],
    [LANGUAGES.JP]: [
      {
        title: 'ゲームAI',
        period: '',
        content: `複数のゲームAI・エンジンを開発: 市販パズルゲーム「ぷよぷよテトリス」のメモリを読み取り仮想コントローラで入力を送る[Python製Bot](${LINK.PYTRIS})や、対戦型のリバーシ・将棋エンジンなど。[リバーシエンジン](${LINK.REVERSI})はRust製でWebAssemblyにコンパイルし、React/Three.jsのUIで動きます。[(デモ)](${LINK.REVERSI_DEMO})`,
      },
      {
        title: 'OCamlサブセットコンパイラ',
        period: '',
        content: `大学の課程（CPU実験）で、講義用に設計されたRISC-VベースのカスタムISA向けにアセンブリを出力する、[OCamlのサブセット言語のコンパイラ](${LINK.PYCAML})をPythonとOCamlで開発しました。`,
      },
    ],
  },
} as const
