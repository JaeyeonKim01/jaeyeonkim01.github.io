/* Personal homepage content. */
window.SITE_DATA = {
  "profile": {
    "name": "Jaeyeon Kim",
    "nickname": "Jay",
    "role": "Ph.D. student at Harvard",
    "introHtml": "<p>I’m Jaeyeon (Jay) Kim, a third-year Ph.D. student at Harvard CS, advised by <a href=\"https://sitanchen.com/\">Sitan Chen</a> and <a href=\"https://shamulent.github.io/\">Sham Kakade</a>. I also work closely with <a href=\"https://yilundu.github.io/\">Yilun Du</a>. Over my first two years at Harvard, I have worked on discrete generative models as “inference engines” for <a href=\"https://arxiv.org/abs/2502.06768\">planning</a>, <a href=\"https://arxiv.org/abs/2510.01384\">self-correction</a>, and <a href=\"https://arxiv.org/abs/2509.01025\">insertion</a>. In the era of agentic AI, it’s tempting to keep improving the dominant approach. I want my Ph.D. work to open up new directions, so I’m betting on a more fundamental question: <mark class=\"coloredhl-xred\">do we need diffusion or flow models to learn domain-specific distributions?</mark></p>",
    "researchHtml": "<p>Under ideal assumptions, these models provably sample from the data distribution, a guarantee that first drew me in as a mathematics graduate. However, I now find myself asking almost the opposite question: how much of this machinery do we actually need? In practice, their success depends on generalization in high dimensions (<a href=\"https://arxiv.org/abs/2510.01378\">Selective Underfitting</a>).</p>\n<p>Here are the questions I’m exploring: Can we build better models by dropping unnecessary machinery, even at the cost of some theoretical guarantees? Our <a href=\"https://arxiv.org/abs/2610.20331\">new work</a> explores this for one-step generation; more broadly, I’m asking which parts of diffusion and flow we can do without.</p>",
    "aboutHtml": "<p>I’m Jaeyeon (Jay) Kim, a third-year Ph.D. student at Harvard CS, advised by <a href=\"https://sitanchen.com/\">Sitan Chen</a> and <a href=\"https://shamulent.github.io/\">Sham Kakade</a>. I also work closely with <a href=\"https://yilundu.github.io/\">Yilun Du</a>. Over my first two years at Harvard, I have worked on discrete generative models as “inference engines” for <a href=\"https://arxiv.org/abs/2502.06768\">planning</a>, <a href=\"https://arxiv.org/abs/2510.01384\">self-correction</a>, and <a href=\"https://arxiv.org/abs/2509.01025\">insertion</a>. In the era of agentic AI, it’s tempting to keep improving the dominant approach. I want my Ph.D. work to open up new directions, so I’m betting on a more fundamental question: <mark class=\"coloredhl-xred\">do we need diffusion or flow models to learn domain-specific distributions?</mark></p>\n<p>Under ideal assumptions, these models provably sample from the data distribution, a guarantee that first drew me in as a mathematics graduate. However, I now find myself asking almost the opposite question: how much of this machinery do we actually need? In practice, their success depends on generalization in high dimensions (<a href=\"https://arxiv.org/abs/2510.01378\">Selective Underfitting</a>).</p>\n<p>Here are the questions I’m exploring: Can we build better models by dropping unnecessary machinery, even at the cost of some theoretical guarantees? Our <a href=\"https://arxiv.org/abs/2610.20331\">new work</a> explores this for one-step generation; more broadly, I’m asking which parts of diffusion and flow we can do without.</p>\n<p>I was born and raised in South Korea. Growing up, I competed in mathematics olympiads and developed a love for challenging problems. I attended Seoul Science High School, a school for gifted students specializing in science and mathematics. I was a finalist in South Korea’s IMO selection process and earned a silver medal at the <a href=\"https://rmms.lbi.ro/rmm2019/index.php?id=results_math\">Romanian Master of Mathematics</a>. These experiences introduced me to the beauty of mathematics and the joy of immersing myself in a difficult problem. I went on to study mathematics at Seoul National University. I enjoyed rebuilding concepts in my own words, posing my own problems, and working through them. I earned an A+ in every mathematics course I took! That habit still shapes how I work: once I understand the underlying structure, I try to express it in my own terms and use it to find new insights. My path into research began in optimization theory with <a href=\"https://ernestryu.com/\">Ernest Ryu</a> and <a href=\"https://chanwoo-park-official.github.io/\">Chanwoo Park</a>, who helped shape my outlook and approach as a researcher. I co-developed <a href=\"https://arxiv.org/abs/2305.06628\">H-duality</a>, a duality between algorithms for convex optimization. Seeing the idea inspire further work strengthened my resolve to pursue a Ph.D. At Harvard, I’m fortunate to work with <a href=\"https://sitanchen.com/\">Sitan Chen</a>, <a href=\"https://shamulent.github.io/\">Sham Kakade</a>, and <a href=\"https://yilundu.github.io/\">Yilun Du</a> in a collaborative research environment. They continue to teach me how to think critically, identify important questions, and work toward meaningful answers. Outside of research, I enjoy traveling, working out, and running. I’ve run half marathons and traveled widely, and I’m always happy to spend time outdoors.</p>",
    "backgroundHtml": "<p>I was born and raised in South Korea. Growing up, I competed in mathematics olympiads and developed a love for challenging problems. I attended Seoul Science High School, a school for gifted students specializing in science and mathematics. I was a finalist in South Korea’s IMO selection process and earned a silver medal at the <a href=\"https://rmms.lbi.ro/rmm2019/index.php?id=results_math\">Romanian Master of Mathematics</a>. These experiences introduced me to the beauty of mathematics and the joy of immersing myself in a difficult problem. I went on to study mathematics at Seoul National University. I enjoyed rebuilding concepts in my own words, posing my own problems, and working through them. I earned an A+ in every mathematics course I took! That habit still shapes how I work: once I understand the underlying structure, I try to express it in my own terms and use it to find new insights. My path into research began in optimization theory with <a href=\"https://ernestryu.com/\">Ernest Ryu</a> and <a href=\"https://chanwoo-park-official.github.io/\">Chanwoo Park</a>, who helped shape my outlook and approach as a researcher. I co-developed <a href=\"https://arxiv.org/abs/2305.06628\">H-duality</a>, a duality between algorithms for convex optimization. Seeing the idea inspire further work strengthened my resolve to pursue a Ph.D. At Harvard, I’m fortunate to work with <a href=\"https://sitanchen.com/\">Sitan Chen</a>, <a href=\"https://shamulent.github.io/\">Sham Kakade</a>, and <a href=\"https://yilundu.github.io/\">Yilun Du</a> in a collaborative research environment. They continue to teach me how to think critically, identify important questions, and work toward meaningful answers. Outside of research, I enjoy traveling, working out, and running. I’ve run half marathons and traveled widely, and I’m always happy to spend time outdoors.</p>"
  },
  "papers": [
    {
      "id": "park2026overthinking",
      "title": "Are We Overthinking One-Step Generation?",
      "authors": [
        "Woobin Park*",
        "Jaeyeon Kim*",
        "Yilun Du",
        "Sitan Chen",
        "Bohyung Han"
      ],
      "author": "Woobin Park* and Jaeyeon Kim* and Yilun Du and Sitan Chen and Bohyung Han",
      "year": 2027,
      "paper": "https://arxiv.org/abs/2610.20331",
      "code": "https://github.com/JaeyeonKim01/priming",
      "selected": true,
      "topic": "Generative modeling",
      "journal": "International Conference on Learning Representations (ICLR)",
      "venueShort": "ICLR",
      "award": "",
      "preview": "assets/papers/priming_teaser.gif"
    },
    {
      "id": "lee2026frechet",
      "title": "What Does Fréchet Distance Measure? A Directional Decomposition",
      "authors": [
        "Yunghee Lee",
        "Jaeyeon Kim"
      ],
      "author": "Yunghee Lee and Jaeyeon Kim",
      "paper": "https://arxiv.org/abs/2610.05518",
      "topic": "Generative modeling",
      "journal": "International Conference on Learning Representations (ICLR)",
      "venueShort": "ICLR",
      "year": 2027,
      "selected": false,
      "award": ""
    },
    {
      "id": "jeon2026blackboard",
      "title": "Blackboard Intelligence Can Surpass Autoregressive on Globally Constrained Problems",
      "authors": [
        "Woosang Jeon*",
        "Jaeyeon Kim*",
        "Sham Kakade",
        "Yilun Du",
        "Amrit Singh Bedi",
        "Arun Kumar Chithanar",
        "Chul Lee",
        "Taehyeong Kim",
        "Sitan Chen"
      ],
      "author": "Woosang Jeon* and Jaeyeon Kim* and Sham Kakade and Yilun Du and Amrit Singh Bedi and Arun Kumar Chithanar and Chul Lee and Taehyeong Kim and Sitan Chen",
      "paper": "https://arxiv.org/abs/2609.38806",
      "topic": "Discrete diffusion",
      "journal": "International Conference on Learning Representations (ICLR)",
      "venueShort": "ICLR",
      "year": 2027,
      "selected": false,
      "award": ""
    },
    {
      "id": "kim2026interface",
      "title": "From Interface to Inference: Eliciting Any-Order Inference from Any-Order Models",
      "author": "Kim*, Seunggeun and Kim*, Jaeyeon and Lee*, Taekyun and Chen*, Yuyuan and Du, Yilun and Kakade, Sham and Chen, Sitan",
      "journal": "International Conference on Learning Representations (ICLR)",
      "year": 2027,
      "selected": true,
      "preview": "assets/papers/genuine_any_order.gif",
      "paper": "https://arxiv.org/abs/2607.26504",
      "code": "https://github.com/SeunggeunKimkr/genuine-any-order",
      "authors": [
        "Seunggeun Kim*",
        "Jaeyeon Kim*",
        "Taekyun Lee*",
        "Yuyuan Chen*",
        "Yilun Du",
        "Sham Kakade",
        "Sitan Chen"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "ICLR"
    },
    {
      "id": "lee2026selfconsistency",
      "title": "Rethinking Self-Consistency in Protein Generative Models",
      "authors": [
        "Minji Lee*",
        "Jaeyeon Kim*",
        "Yeqing Lin",
        "Mohammed AlQuraishi"
      ],
      "author": "Minji Lee* and Jaeyeon Kim* and Yeqing Lin and Mohammed AlQuraishi",
      "paper": "https://openreview.net/forum?id=LStDlmBX70",
      "topic": "Generative modeling",
      "journal": "International Conference on Learning Representations (ICLR)",
      "venueShort": "ICLR",
      "year": 2027,
      "selected": false,
      "award": ""
    },
    {
      "id": "kim2026retrofitting",
      "title": "Retrofitting Linear Attention into Diffusion Language Models",
      "author": "Kim, Jinha and Roh, Younghun and Kim, Jaeyeon",
      "journal": "COLM Workshop on Non-Autoregressive Language Models for Fast and Flexible Text Generation",
      "year": 2026,
      "preview": "assets/papers/linear_attention.png",
      "paper": "https://arxiv.org/abs/2608.06628",
      "code": "https://github.com/Diuven/LLaDA-Hybrid",
      "selected": false,
      "authors": [
        "Jinha Kim",
        "Younghun Roh",
        "Jaeyeon Kim"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "COLM Workshop"
    },
    {
      "id": "chen2026discrete",
      "title": "Discrete Tilt Matching",
      "author": "Chen*, Yuyuan and Wang*, Shiyi and Potaptchik, Peter and Kim, Jaeyeon and Albergo, Michael S",
      "journal": "International Conference on Machine Learning (ICML)",
      "year": 2026,
      "paper": "https://arxiv.org/abs/2604.18739",
      "selected": false,
      "authors": [
        "Yuyuan Chen*",
        "Shiyi Wang*",
        "Peter Potaptchik",
        "Jaeyeon Kim",
        "Michael S Albergo"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "ICML"
    },
    {
      "id": "kim2026stop",
      "title": "Stop Training for the Worst: Progressive Unmasking Accelerates Masked Diffusion Training",
      "author": "Kim*, Jaeyeon and Geuter*, Jonathan and Alvarez-Melis, David and Kakade, Sham and Chen, Sitan",
      "journal": "International Conference on Machine Learning (ICML)",
      "year": 2026,
      "preview": "assets/papers/puma.gif",
      "paper": "https://arxiv.org/abs/2602.10314",
      "code": "https://github.com/JaeyeonKim01/PUMA",
      "selected": false,
      "authors": [
        "Jaeyeon Kim*",
        "Jonathan Geuter*",
        "David Alvarez-Melis",
        "Sham Kakade",
        "Sitan Chen"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "ICML"
    },
    {
      "id": "kim2025fine",
      "title": "Fine-Tuning Masked Diffusion for Provable Self-Correction",
      "author": "Kim*, Jaeyeon and Kim*, Seunggeun and Lee*, Taekyun and Pan, David Z and Kim, Hyeji and Kakade, Sham and Chen, Sitan",
      "journal": "International Conference on Machine Learning (ICML)",
      "year": 2026,
      "selected": true,
      "preview": "assets/papers/prism.gif",
      "paper": "https://arxiv.org/abs/2510.01384",
      "code": "https://github.com/SeunggeunKimkr/PRISM",
      "authors": [
        "Jaeyeon Kim*",
        "Seunggeun Kim*",
        "Taekyun Lee*",
        "David Z Pan",
        "Hyeji Kim",
        "Sham Kakade",
        "Sitan Chen"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "ICML"
    },
    {
      "id": "kim2025any",
      "title": "Any-Order Flexible Length Masked Diffusion",
      "author": "Kim*, Jaeyeon and Cheuk-Kit*, Lee and Domingo-Enrich, Carles and Du, Yilun and Kakade, Sham and Ngotiaoco, Timothy and Chen, Sitan and Albergo, Michael",
      "journal": "International Conference on Learning Representations (ICLR)",
      "year": 2026,
      "selected": true,
      "website": "https://flexmdm.github.io/",
      "code": "https://github.com/brianlck/FlexMDM",
      "preview": "assets/papers/flexmdm.gif",
      "paper": "https://arxiv.org/abs/2509.01025",
      "authors": [
        "Jaeyeon Kim*",
        "Lee Cheuk-Kit*",
        "Carles Domingo-Enrich",
        "Yilun Du",
        "Sham Kakade",
        "Timothy Ngotiaoco",
        "Sitan Chen",
        "Michael Albergo"
      ],
      "topic": "Discrete diffusion",
      "award": "",
      "venueShort": "ICLR"
    },
    {
      "id": "beaudouin2025delta",
      "title": "Delta Velocity Rectified Flow for Text-to-Image Editing",
      "author": "Beaudouin, Gaspard and Li, Minghan and Kim, Jaeyeon and Yoon, Sung-Hoon and Wang, Mengyu",
      "journal": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
      "year": 2026,
      "preview": "assets/papers/dvrf.png",
      "paper": "https://arxiv.org/abs/2509.05342",
      "selected": false,
      "authors": [
        "Gaspard Beaudouin",
        "Minghan Li",
        "Jaeyeon Kim",
        "Sung-Hoon Yoon",
        "Mengyu Wang"
      ],
      "topic": "Generative modeling",
      "award": "",
      "venueShort": "CVPR"
    },
    {
      "id": "song2025selective",
      "title": "Selective Underfitting in Diffusion Models",
      "author": "Song*, Kiwhan and Kim*, Jaeyeon and Chen, Sitan and Du, Yilun and Kakade, Sham and Sitzmann, Vincent",
      "journal": "preprint",
      "year": 2025,
      "selected": true,
      "website": "https://selective-underfitting.github.io/",
      "preview": "assets/papers/selective.png",
      "paper": "https://arxiv.org/abs/2510.01378",
      "authors": [
        "Kiwhan Song*",
        "Jaeyeon Kim*",
        "Sitan Chen",
        "Yilun Du",
        "Sham Kakade",
        "Vincent Sitzmann"
      ],
      "topic": "Generative modeling",
      "award": "",
      "venueShort": "Preprint"
    },
    {
      "id": "kim2025train",
      "title": "Train for the worst, plan for the best: Understanding token ordering in masked diffusions",
      "author": "Kim*, Jaeyeon and Shah*, Kulin and Kontonis, Vasilis and Kakade, Sham and Chen, Sitan",
      "journal": "International Conference of Machine Learning (Outstanding Paper Award)",
      "year": 2025,
      "selected": true,
      "preview": "assets/papers/train_worst.png",
      "paper": "https://arxiv.org/abs/2502.06768",
      "authors": [
        "Jaeyeon Kim*",
        "Kulin Shah*",
        "Vasilis Kontonis",
        "Sham Kakade",
        "Sitan Chen"
      ],
      "topic": "Discrete diffusion",
      "award": "Outstanding Paper Award",
      "venueShort": "ICML"
    },
    {
      "id": "kim2025lora",
      "title": "LoRA Training Provably Converges to a Low-Rank Global Minimum or It Fails Loudly (But it Probably Won't Fail)",
      "author": "Kim, Junsu and Kim, Jaeyeon and Ryu, Ernest K",
      "journal": "International Conference of Machine Learning (Oral)",
      "year": 2025,
      "preview": "assets/papers/lora.png",
      "paper": "https://arxiv.org/abs/2502.09376",
      "selected": false,
      "authors": [
        "Junsu Kim",
        "Jaeyeon Kim",
        "Ernest K Ryu"
      ],
      "topic": "Learning & optimization",
      "award": "",
      "venueShort": "ICML · Oral"
    },
    {
      "id": "kim2024task",
      "title": "Task diversity shortens the icl plateau",
      "author": "Kim*, Jaeyeon and Kwon*, Sehyun and Choi, Joo Young and Park, Jongho and Cho, Jaewoong and Lee, Jason D and Ryu, Ernest K",
      "journal": "Transactions on Machine Learning Research",
      "year": 2024,
      "paper": "https://arxiv.org/abs/2410.05448",
      "selected": false,
      "authors": [
        "Jaeyeon Kim*",
        "Sehyun Kwon*",
        "Joo Young Choi",
        "Jongho Park",
        "Jaewoong Cho",
        "Jason D Lee",
        "Ernest K Ryu"
      ],
      "topic": "Learning & optimization",
      "award": "",
      "venueShort": "TMLR"
    },
    {
      "id": "yoon2024optimal",
      "title": "Optimal acceleration for minimax and fixed-point problems is not unique",
      "author": "Yoon, Taeho and Kim, Jaeyeon and Suh, Jaewook J and Ryu, Ernest K",
      "journal": "International Conference on Machine Learning (Spotlight)",
      "year": 2024,
      "paper": "https://arxiv.org/abs/2404.13228",
      "selected": false,
      "authors": [
        "Taeho Yoon",
        "Jaeyeon Kim",
        "Jaewook J Suh",
        "Ernest K Ryu"
      ],
      "topic": "Learning & optimization",
      "award": "",
      "venueShort": "ICML · Spotlight"
    },
    {
      "id": "kim2023mirror",
      "title": "Mirror duality in convex optimization",
      "author": "Kim, Jaeyeon and Park, Chanwoo and Ozdaglar, Asuman and Diakonikolas, Jelena and Ryu, Ernest K",
      "journal": "preprint",
      "year": 2023,
      "paper": "https://arxiv.org/abs/2305.06628",
      "selected": false,
      "authors": [
        "Jaeyeon Kim",
        "Chanwoo Park",
        "Asuman Ozdaglar",
        "Jelena Diakonikolas",
        "Ernest K Ryu"
      ],
      "topic": "Learning & optimization",
      "award": "",
      "venueShort": "Preprint"
    },
    {
      "id": "kim2023time",
      "title": "Time-Reversed Dissipation Induces Duality Between Minimizing Gradient Norm and Function Value",
      "author": "Kim, Jaeyeon and Ozdaglar, Asuman and Park, Chanwoo and Ryu, Ernest K",
      "journal": "Neural Information Processing Systems",
      "year": 2023,
      "selected": true,
      "preview": "assets/papers/h_dual.png",
      "paper": "https://arxiv.org/abs/2305.06628",
      "authors": [
        "Jaeyeon Kim",
        "Asuman Ozdaglar",
        "Chanwoo Park",
        "Ernest K Ryu"
      ],
      "topic": "Learning & optimization",
      "award": "",
      "venueShort": "NeurIPS"
    }
  ],
  "news": [
    {
      "date": "2026-12-17",
      "html": "<p><a href=\"#/research?q=ICLR%202027\">Five papers</a> were accepted to ICLR 2027!</p>"
    },
    {
      "date": "2026-10-14",
      "html": "<p>Our paper <a href=\"https://arxiv.org/abs/2610.20331\">Are We Overthinking One-Step Generation?</a> is on arXiv! Read the <a href=\"#/blog/are-we-overthinking-one-step-generation\">blog post</a> and explore the <a href=\"https://github.com/JaeyeonKim01/priming\">code</a>.</p>"
    },
    {
      "date": "2026-06-01",
      "html": "<p>I was selected as a Jump Trading Fellow (<a href=\"https://www.linkedin.com/posts/jaeyeon-kim-75317b281_honored-to-be-selected-as-a-jump-trading-ugcPost-7453104055675097088-6Tn0/?utm_source=share&amp;utm_medium=member_desktop&amp;rcm=ACoAAESL4W8BU7_-OswKcRkvJvrRYP0wLxO7sak\">post</a>, <a href=\"https://www.jumptrading.com/signals/announcing-the-2026-2027-jump-trading-fellows\">fellowship announcement</a>) and a Kempner Fellow.</p>"
    },
    {
      "date": "2026-04-30",
      "html": "<p>Three papers are accepted to ICML 2026!</p>"
    },
    {
      "date": "2025-07-12",
      "html": "<p>My paper on Masked Diffusion received an outstanding paper award at ICML 2025! This award was given to just 6 papers. (<a href=\"https://kempnerinstitute.harvard.edu/news/kempner-institute-researchers-win-outstanding-paper-award-at-icml-2025/\">news article</a>, <a href=\"https://icml.cc/virtual/2025/awards_detail\">link</a>, <a href=\"https://www.linkedin.com/posts/jaeyeon-kim-75317b281_kempner-institute-collaborators-win-outstanding-activity-7351691276083228672-6Xgj/\">post</a>)</p>"
    },
    {
      "date": "2025-05-12",
      "html": "<p>Two papers (Masked Diffusion, LoRA theory) are accepted at ICML 2025, both as oral presentations!</p>"
    },
    {
      "date": "2024-09-01",
      "html": "<p>I'm starting my Ph.D. at Harvard University, advised by Prof. Sitan Chen and Prof. Sham Kakade. I'm really thrilled to pursue my career path at Harvard University!</p>"
    }
  ],
  "cv": [
    {
      "title": "Education",
      "type": "time_table",
      "contents": [
        {
          "title": "Ph.D. Student at Harvard University, Computer Science",
          "year": "2024 - Present",
          "description": [
            "Advised by Sitan Chen and Sham Kakade"
          ]
        },
        {
          "title": "B.S. at Seoul National University, Mathematics",
          "year": "2020 - 2024",
          "description": [
            "GPA 4.23/4.30, Major GPA 4.30/4.30"
          ]
        }
      ]
    },
    {
      "title": "Research Interests",
      "type": "map",
      "contents": [
        {
          "name": "Topics",
          "value": "Diffusion models, discrete diffusion"
        }
      ]
    },
    {
      "title": "Honors and Awards",
      "type": "time_table",
      "contents": [
        {
          "year": "2026–",
          "title": "Kempner Graduate Fellow",
          "description": "Three-year fellowship supporting Ph.D. study."
        },
        {
          "year": "2026–",
          "title": "Jump Trading Fellowship",
          "description": "One of eight Ph.D. students selected nationwide; full tuition and a $50,000 stipend.",
          "linkitems": [
            {
              "linkname": "Announcement",
              "link": "https://www.jumptrading.com/signals/announcing-the-2026-2027-jump-trading-fellows"
            }
          ]
        },
        {
          "year": "2025",
          "title": "Outstanding Paper Award, ICML 2025",
          "description": "One of six papers selected from approximately 15,000 submissions.",
          "linkitems": [
            {
              "linkname": "Announcement",
              "link": "https://kempnerinstitute.harvard.edu/news/kempner-institute-researchers-win-outstanding-paper-award-at-icml-2025/"
            }
          ]
        },
        {
          "year": "2024–Present",
          "title": "Ilju Scholarship",
          "description": "One of six Ph.D. students selected nationwide in South Korea; $24,000 in annual funding for up to five years."
        },
        {
          "year": "2021",
          "title": "3rd Place, Simon Marais Mathematics Competition",
          "description": "Mathematics competition for university students in Asia."
        },
        {
          "year": "2020, 2021",
          "title": "Gold Medal, Korean Undergraduate Mathematics Competition",
          "description": "Mathematics competition for university students in Korea."
        },
        {
          "year": "2020–2023",
          "title": "Presidential Science Scholarship, Korea Student Aid Foundation",
          "description": "$8,000 in annual financial support."
        },
        {
          "year": "2019",
          "title": "Silver Medal (11th Place), Romanian Masters of Mathematics",
          "description": "International mathematics competition for pre-university students."
        },
        {
          "year": "2018–2019",
          "title": "Korean Finalist for the International Mathematical Olympiad (IMO)",
          "description": "One of 13 final-round students."
        }
      ]
    },
    {
      "title": "Talks and Service",
      "type": "time_table",
      "contents": [
        {
          "year": "Nov. 2026",
          "title": "Invited talk (scheduled), SIAM Conference on Mathematics of Data Science",
          "description": "Salt Lake City, Utah."
        },
        {
          "year": "Aug. 2026",
          "title": "Invited talk, Generative Modeling Seminar",
          "description": "Microsoft Research New England."
        },
        {
          "year": "2026",
          "title": "Main organizer, NonAR-LM Workshop at COLM 2026",
          "description": "Main organizer of the first workshop on diffusion language models.",
          "linkitems": [
            {
              "linkname": "Workshop",
              "link": "https://pengzhangzhi.github.io/NonAR-LM/"
            }
          ]
        },
        {
          "year": "2025–2026",
          "title": "Reviewer",
          "description": "ICML 2025, ICLR 2026, ICML 2026, NeurIPS 2026."
        }
      ]
    },
    {
      "title": "Experience",
      "type": "time_table",
      "contents": [
        {
          "year": "Summer 2026",
          "title": "Engineering Intern, Autopilot team, Tesla AI",
          "description": "Worked on reasoning for self-driving models."
        },
        {
          "year": "2022–2024",
          "title": "Research Intern, Seoul National University",
          "description": "Worked on optimization theory under Ernest Ryu."
        },
        {
          "year": "Summer 2023",
          "title": "Research Intern, MIT (remote)",
          "description": "Worked on optimization theory under Asuman Ozdaglar."
        }
      ]
    },
    {
      "title": "Teaching",
      "type": "time_table",
      "contents": [
        {
          "year": "Spring 2026",
          "title": "Foundation of Reinforcement Learning (CS2824), Harvard University"
        },
        {
          "year": "Fall 2025",
          "title": "Computational Optimal Transport (CS2840), Harvard University"
        },
        {
          "year": "Spring 2024",
          "title": "Machine Learning Theory, Seoul National University"
        },
        {
          "year": "Fall 2022",
          "title": "Mathematical Foundation of Deep Neural Networks, Seoul National University"
        }
      ]
    },
    {
      "title": "Activities",
      "type": "time_table",
      "contents": [
        {
          "year": "2025–Present",
          "title": "Vice President of the Harvard Graduate Korean Society, Harvard University"
        },
        {
          "year": "2022–2023",
          "title": "Vice President of the Global Leadership Program, Seoul National University"
        },
        {
          "year": "2021–2022",
          "title": "Vice President of the Student Association in the Department of Mathematics, Seoul National University"
        }
      ]
    }
  ],
  "collaborationHtml": "<p>I have been fortunate to work with many talented junior collaborators and mentees, and I have learned a great deal from them!</p>\n<h2>Current Collaborators</h2>\n<ul>\n<li><a href=\"https://haewonc.github.io/\">Minji Lee</a></li>\n<li><a href=\"https://jihwankim8.github.io/\">Jiwhan Kim</a></li>\n<li>David Ko</li>\n<li>Kwonhee Moon and Kenneth Pan</li>\n<li>Pranav Sitaraman</li>\n</ul>\n<h2>Past Collaborators</h2>\n<ul>\n<li><a href=\"https://yuyuanchen0.github.io/\">Yuyuan Chen</a>: 2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2604.18739\">Discrete Tilt Matching</a><br><a href=\"https://arxiv.org/abs/2607.26504\">From Interface to Inference: Eliciting Any-Order Inference from Any-Order Models</a></span></li>\n<li><a href=\"https://parkwbin.github.io/\">Woobin Park</a>: 2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2610.20331\">Are We Overthinking One-Step Generation?</a> · <a href=\"#/blog/are-we-overthinking-one-step-generation\">Blog</a> · <a href=\"https://github.com/JaeyeonKim01/priming\">Code</a></span></li>\n<li>Yunghee Lee: 2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2610.05518\">What Does Fréchet Distance Measure? A Directional Decomposition</a></span></li>\n<li><a href=\"https://kiwhan.dev/\">Kiwhan Song</a>: 2025.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2510.01378\">Selective Underfitting in Diffusion Models</a></span></li>\n<li><a href=\"https://junsukim.notion.site/\">Junsu Kim</a>: 2025.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2502.09376\">LoRA Training Provably Converges to a Low-Rank Global Minimum or It Fails Loudly (But it Probably Won&#x27;t Fail)</a></span></li>\n<li><a href=\"https://brianlck.github.io/\">Lee Cheuk-Kit</a>: 2025.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2509.01025\">Any-Order Flexible Length Masked Diffusion</a></span></li>\n<li><a href=\"https://seunggeunkimkr.github.io/\">Seunggeun Kim</a> and <a href=\"https://taekyunl.github.io/\">Taekyun Lee</a>: 2025–2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2607.26504\">From Interface to Inference: Eliciting Any-Order Inference from Any-Order Models</a><br><a href=\"https://arxiv.org/abs/2510.01384\">Fine-Tuning Masked Diffusion for Provable Self-Correction</a></span></li>\n<li><a href=\"https://j-geuter.github.io/\">Jonathan Geuter</a>: 2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2602.10314\">Stop Training for the Worst: Progressive Unmasking Accelerates Masked Diffusion Training</a></span></li>\n<li>Woosang Jeon: 2026.<span class=\"collaborator-papers\"><a href=\"https://arxiv.org/abs/2609.38806\">Blackboard Intelligence Can Surpass Autoregressive on Globally Constrained Problems</a></span></li>\n<li>Gavin Ye: 2026.</li>\n</ul>\n<p>These collaborations have taken the form of either close research partnerships or mentoring relationships. In all cases, I aim to stay deeply involved in each project, at a co-first-author level of contribution!</p>\n<p>Due to limited capacity, I won’t be able to take on new mentees for the foreseeable future.</p>",
  "socials": {
    "email": "jaeyeon_kim@g.harvard.edu",
    "linkedin_username": "jaeyeon-kim-75317b281",
    "scholar_userid": "1bXthLsAAAAJ&hl",
    "x_username": "Jaeyeon_Kim_0"
  },
  "colors": {
    "xblue": "4169E1",
    "xgreen": "036C3A",
    "xpurple": "9838B1",
    "xslategray": "70818F",
    "xorange": "FF8C00",
    "xcyan": "06AEEF",
    "xred": "FF0000",
    "xgray": "808080",
    "xxgreen": "009F86",
    "xsienna": "8B4512",
    "xxpurple": "623E99",
    "ablation1": "EEEAF7",
    "ablation2": "E8F0F8",
    "ablation3": "E5F4F1"
  }
};
