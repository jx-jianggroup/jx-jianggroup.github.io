// Issue year, topic, journal, title, authors, DOI, optional Jiang list number and citation details.
const entries=[
[2026, "f", "Nature Communications", "A nanographene-like hydrogen-bonded organic framework for direct atomic visualization of molecular adsorption", "Xunliang Hu, Zhen Zhan, Min Hu, Ruixue Sun, Wenyan Ma, Guozhen Zhang, Bien Tan, Songhua Cai, Jia-Xing Jiang", "10.1038/s41467-026-81315-9"],
[2026, "o", "Macromolecular Rapid Communications", "Enhanced Sequentially Switchable Electrocatalyzed and Photocatalyzed Atom Transfer Radical Polymerization Using Conjugated Hypercrosslinked Polymers", "Wei-Wei Fang, Yi-Xing Liu, Zi-Chao Chen, Xun-Liang Hu, Hui Gao, Tao He, Bi-En Tan", "10.1002/marc.70485"],
[2026, "b", "Advanced Energy Materials", "Macromolecular Design of Bipolar Donor–Acceptor Polymer Cathodes for Fast and Durable Aluminum Dual-Ion Batteries", "Wenyan Ma, Chong Zhang, Ran Zhou, Xiaoxiao Zhang, Can Liu, Zikang Deng, Ziming Tu, Xunliang Hu, Jia-Xing Jiang", "10.1002/aenm.71683", 121, ""],
[2026, "h", "Science China Chemistry", "Modulating COF interface interactions via hydroxyl functionalization to enhance exciton dissociation for improved photocatalytic H2 evolution", "Lin Wang, Changzhi Han, Jiefang Zhu, Xinyi Cai, Xianjie Liu, Jia-Xing Jiang, Shiyong Gao, Yong Zhang", "10.1007/s11426-025-3192-9"],
[2026, "p", "Journal of Catalysis", "Simple donor functionalization in D-A type conjugated polymers for improved photocatalytic H2O2 production activity under visible light", "Changzhi Han, Tianci Chen, Shibo Lv, Jingwen Pan, Sihui Xiang, Jia-Xing Jiang", "10.1016/j.jcat.2026.116756", 123, "456, 116756"],
[2026, "p", "Macromolecules", "Unveiling the Molecular Planarity of Donors in Organic Conjugated Polymers for Efficient Photocatalytic H₂O₂ Production under Visible Light", "Changzhi Han, Shibo Lv, Tianci Chen, Zi-En Zhang, Sihui Xiang, Jia-Xing Jiang", "10.1021/acs.macromol.5c03415", 122, "59, 2242-2248"],
[2026, "p", "Advanced Functional Materials", "Structural Dissimilation of Spirobifluorene-Based Conjugated Microporous Polymers for Efficient Overall Photoproduction of Hydrogen Peroxide", "Siteng Zhu, Xuelu He, Lin Wang, Wenyan Ma, Can Liu, Yong Zhang, Xunliang Hu, Jia-Xing Jiang", "10.1002/adfm.202519832", 119, "36, e19832"],
[2026, "h", "Advanced Functional Materials", "Donor-Acceptor Fulvalene-Analogous Small Molecules for Efficient Photocatalytic Hydrogen Evolution", "Renlong Li, Zuyi Cao, Jinfeng Fan, Yiyuan Feng, Ren-Jie Li, Xiaonan Zheng, Wanqing Zhang, Ji-Chao Wang, Lianwei Luo, Yaqi Zhang, Ying Li, Cheng-Xing Cui, Chong Zhang, Jia-Xing Jiang", "10.1002/adfm.202518520", 120, "36, e18520"],
[2026, "p", "Journal of Materials Chemistry A", "Molecular fusion in covalent organic frameworks promotes oxygen reduction and water oxidation for efficient photocatalytic H₂O₂ production", "Lin Wang, Hang Chi, Peng Han, Qiuyan Ma, Jia-Xing Jiang, Shiyong Gao, Yong Zhang", "10.1039/D6TA01297C", 124, "14, 22260-22272"],
[2025, "b", "Materials Futures", "High-rate and long-life Zn/Al dual-ion batteries enabled by a highly crosslinked poly(triphenylamine) cathode", "Yunfeng Xu, Bingyang Pang, Wenyan Ma, Ran Zhou, Yaqin Li, Chang Zhi Han, Yunhe Lv, Jia-Xing Jiang, Chong Zhang", "10.1088/2752-5724/ae1207", 118, "4, 045104"],
[2025, "b", "Science China Chemistry", "Ionothermal synthesis of redox-active triazine-based conjugated polymers in an AlCl3-NaCl-KCl eutectic salt for sustainable rechargeable batteries", "Xingtao Huang, Wenyan Ma, Fangfang Xing, Yibo Wei, Lujun Zhang, Ben Yang, Yu Chen, Jia-Xing Jiang, Chong Zhang", "10.1007/s11426-025-2786-y", 114, "68, 6003-6011"],
[2025, "h", "高分子学报 · Acta Polymerica Sinica", "给/受体比例可调的呋喃基D-π-A型共轭微孔聚合物光催化产氢性能研究", "Shenglin Jin, Changzhi Han, Chong Zhang, Daodao Hu, Jia-Xing Jiang", "10.11777/j.issn1000-3304.2025.25125", 115, "56, 1841-1849"],
[2025, "b", "Advanced Science", "Continuously Alternating Storage of Anion and Cation Toward a High-Performance Bipolar Conjugated Polymer Cathode", "Lian-Wei Luo, Wenyan Ma, Siteng Zhu, Chong Zhang, Jia-Xing Jiang", "10.1002/advs.202503485", 113, "12, e03485"],
[2025, "p", "Chemistry – A European Journal", "Covalent Organic Frameworks as Photocatalysts for Sustainable Solar-to-Hydrogen Peroxide Conversion", "Xunliang Hu, Bien Tan", "10.1002/chem.202501902"],
[2025, "h", "Chinese Journal of Catalysis", "The effect of electronic structure matching between building blocks in conjugated porous polymers on photocatalytic hydrogen evolution activity", "Xuelu He, Wenyan Ma, Siteng Zhu, Dan Li, Jia-Xing Jiang", "10.1016/S1872-2067(25)64655-9", 111, "73, 279-288"],
[2025, "p", "ACS Catalysis", "Covalent Organic Frameworks Enhance Photocatalytic Hydrogen Peroxide Production through Synergistic Effects", "Lin Wang, Changzhi Han, Shiyong Gao, Jia-Xing Jiang, Yong Zhang", "10.1021/acscatal.4c08060", 112, "15, 5683−5693"],
[2025, "b", "Journal of Energy Chemistry", "A donor-acceptor conjugated bipolar polymer with multielectron redox sites for long-cycle-life and high-rate aqueous zinc dual-ion batteries", "Lian-Wei Luo, Siteng Zhu, WenYan Ma, Dan Li, Chong Zhang, Jia-Xing Jiang", "10.1016/j.jechem.2024.10.042", 110, "102, 144–150"],
[2025, "o", "Applied Physics Letters", "Regulation of intermolecular interaction energies for improving polarization-sensitive photodetection", "Zhimin Shao, Feng Yu, Yijing Fan, Zhi Tan, Guanglu Lin, Junquan Luo, Chuan Chen, Yibo Lv, Peng Chen, Wenjie Mai, Wenyan Su, Qunping Fan, Wei Zhang, Jiaxing Jiang, Renqiang Yang, Lintao Hou", "10.1063/5.0250629"],
[2025, "p", "Angewandte Chemie International Edition", "Unprecedented Photocatalytic Hydrogen Peroxide Production via Covalent Triazine Frameworks Constructed from Fused Building Blocks", "Ruixue Sun, Xiaoju Yang, Xunliang Hu, Yantong Guo, Yaqin Zhang, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Irshad Hussain, Bien Tan", "10.1002/anie.202416350"],
[2025, "b", "Chemical Communications", "Suspending redox-active phenothiazine on a conjugated polythiophene cathode for aluminum dual-ion batteries", "Ran Zhou, Wenyan Ma, Shiqi Zhang, Xiaolei Yuan, Jincan Cui, Heng Wang, Yu Chen, Jia-Xing Jiang, Chong Zhang", "10.1039/D5CC05811B", 117, "61, 19056–19059"],
[2025, "h", "Acta Chimica Sinica", "Synthesis and Photocatalytic Hydrogen Production Performance of Furan based D-π-A type Linear Conjugated Polymer", "Shenglin Jin, Changzhi Han, Chong Zhang, Daodao Hu, Ben Yang, Jia-Xing Jiang", "10.6023/a25040138", 116, "83, 1150-1156"],
[2024, "f", "Angewandte Chemie International Edition", "Precisely Constructing Molecular Junctions in Hydrogen-Bonded Organic Frameworks for Efficient Artificial Photosynthetic CO₂ Reduction", "Yaqin Zhang, Ping Li, Peng Cui, Xunliang Hu, Chang Shu, Ruixue Sun, Mengjie Peng, Bien Tan, Xiaoyan Wang", "10.1002/anie.202413131"],
[2024, "p", "Small", "A Dual-Active Covalent Triazine Framework Film for Efficient Visible-Light-Driven Hydrogen Peroxide Production", "Yantong Guo, Xiaoju Yang, Ruixue Sun, Xunliang Hu, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Bien Tan", "10.1002/smll.202403743"],
[2024, "b", "Advanced Materials", "Regulating the Double-Way Traffic of Cations and Anions in Ambipolar Polymer Cathodes for High-Performing Aluminum Dual-Ion Batteries", "Lian-Wei Luo, Chong Zhang, Wenyan Ma, Changzhi Han, Xuan Ai, Yu Chen, Yunhua Xu, Xiulei Ji, Jia-Xing Jiang", "10.1002/adma.202406106", 109, "36, 2406106"],
[2024, "h", "Chemical Engineering Journal", "Construction of Covalent organic frameworks with bex topology for efficient photocatalytic hydrogen production", "Lin Wang, Changzhi Han, Jingwen Pan, Shuo Li, Jia-Xing Jiang, Fengyun Guo, Shiyong Gao, Dongbo Wang, Yong Zhang", "10.1016/j.cej.2024.153570", 108, "496, 153570"],
[2024, "p", "Chemical Engineering Journal", "Carbazole-containing covalent triazine frameworks for efficient hydrogen peroxide photosynthesis from natural sunlight", "Ruixue Sun, Xunliang Hu, Xiaoju Yang, Yantong Guo, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Bien Tan", "10.1016/j.cej.2024.151332"],
[2024, "h", "SusMat", "Sulfone-functionalized stable molecular single crystals for photocatalytic hydrogen evolution", "Xunliang Hu, Xiaoju Yang, Bingyi Song, Zhen Zhan, Ruixue Sun, Yantong Guo, Li-Ming Yang, Xuan Yang, Chun Zhang, Irshad Hussain, Xiaoyan Wang, Bien Tan", "10.1002/sus2.220"],
[2024, "p", "Angewandte Chemie International Edition", "Mixed-Linker Strategy for the Construction of Sulfone-Containing D–A–A Covalent Organic Frameworks for Efficient Photocatalytic Hydrogen Peroxide Production", "Chang Shu, Xiaoju Yang, Lunjie Liu, Xunliang Hu, Ruixue Sun, Xuan Yang, Andrew I. Cooper, Bien Tan, Xiaoyan Wang", "10.1002/anie.202403926"],
[2024, "b", "ChemSusChem", "Towards Durable and High-Rate Rechargeable Aluminum Dual-ion Batteries via a Crosslinked Diphenylphenazine-based Conjugated Polymer Cathode", "Wenyan Ma, Pengchao Zhang, Linting Tang, Mantang Ge, Yunpeng Qi, Yu Chen, Chong Zhang, Jia-Xing Jiang", "10.1002/cssc.202301725", 106, "e202301725"],
[2024, "h", "Journal of Colloid and Interface Science", "Rational design of triazine-based conjugated polymers with enhanced charge separation ability for photocatalytic hydrogen evolution", "Changzhi Han, Jiaxin Ma, Xuan Ai, Feng Shi, Chong Zhang, Daodao Hu, Jia-Xing Jiang", "10.1016/j.jcis.2024.01.028", 105, "659, 984"],
[2024, "h", "Macromolecules", "Delicately Regulating the π-Spacer of D−π–A-Conjugated Polymers for Improved Visible-Light-Driven Hydrogen Evolution", "Renlong Li, Xiongbo Zhang, Tong Wang, Chunxiang Li, Lianwei Luo, Cheng-Xing Cui, Wanqing Zhang, Ji-Chao Wang, Haibo Tang, Ruiming Zhang, Chong Zhang, Jia-Xing Jiang", "10.1021/acs.macromol.3c01911", 107, "57, 2057"],
[2024, "f", "Science China Materials", "Covalent triazine frameworks with Ru molecular catalyst for efficient photocatalytic oxygen evolution reaction", "Ruixue Sun, Xunliang Hu, Chang Shu, Yantong Guo, Xiaoyan Wang, Bien Tan", "10.1007/s40843-023-2714-x"],
[2024, "f", "Chemical Communications", "A cobalt-tetraphenylporphyrin-based hypercrosslinked polymer for efficient CO₂ photoreduction to CO", "Saif Ullah, Xunliang Hu, Yaqin Zhang, Irshad Hussain, Xiaoyan Wang, Hui Gao, Bien Tan", "10.1039/d4cc05331a"],
[2023, "b", "Chemical Engineering Journal", "A conjugated poly(p-phenylene) anode with Na-solvent co-insertion enables high-rate and low-temperature Na-ion batteries", "Xiuhua Huang, Wenyan Ma, Linting Tang, Liwen Hu, Yu Chen, Chong Zhang, Xiulei Ji, Jia-Xing Jiang", "10.1016/j.cej.2023.147305", 102, "477, 147305"],
[2023, "f", "Chinese Journal of Catalysis", "Anchoring single Co sites on bipyridine-based covalent triazine framework for efficient photocatalytic oxygen evolution", "Ruixue Sun, Xunliang Hu, Chang Shu, Lirong Zheng, Shengyao Wang, Xiaoyan Wang, Bien Tan", "10.1016/s1872-2067(23)64552-8"],
[2023, "h", "Journal of Catalysis", "Furan-based conjugated polymer photocatalysts for highly active photocatalytic hydrogen evolution under visible light", "Shenglin Jin, Changzhi Han, Sihui Xiang, Chong Zhang, Jia-Xing Jiang", "10.1016/j.jcat.2023.08.007", 103, "427, 115091"],
[2023, "h", "ChemSusChem", "Covalent Triazine Framework Films through In-Situ Growth for Photocatalytic Hydrogen Evolution", "Yantong Guo, Xunliang Hu, Ruixue Sun, Xiaoyan Wang, Bien Tan", "10.1002/cssc.202300759"],
[2023, "f", "Science China Chemistry", "Crystalline covalent triazine frameworks manipulated by aliphatic amine modulator", "Xunliang Hu, Yantong Guo, Ruixue Sun, Xiaoyan Wang, Bien Tan", "10.1007/s11426-023-1700-9"],
[2023, "h", "ACS Applied Materials & Interfaces", "Molecular Engineering in D-π-A-A-Type Conjugated Microporous Polymers for Boosting Photocatalytic Hydrogen Evolution", "Changzhi Han, Liwen Hu, Shenglin Jin, Jiaxin Ma, Jia-Xing Jiang, Chong Zhang", "10.1021/acsami.3c07699", 104, "15, 36404"],
[2023, "o", "Nature Communications", "Conjugated cross-linked phosphine as broadband light or sunlight-driven photocatalyst for large-scale atom transfer radical polymerization", "Wei-Wei Fang, Gui-Yu Yang, Zi-Hui Fan, Zi-Chao Chen, Xun-Liang Hu, Zhen Zhan, Irshad Hussain, Yang Lu, Tao He, Bi-En Tan", "10.1038/s41467-023-38402-y"],
[2023, "h", "Chemical Engineering Journal", "Toward high-performance dibenzo[g,p]chrysene-based conjugated polymer photocatalysts for photocatalytic hydrogen production through donor-acceptor-acceptor structure design", "Peixuan Xie, Changzhi Han, Sihui Xiang, Shenglin Jin, Mantang Ge, Chong Zhang, Jia-Xing Jiang", "10.1016/j.cej.2023.141553", 100, "459, 141553"],
[2023, "f", "Science China Chemistry", "Porous organic polymers: a progress report in China", "Qing Hao, You Tao, Xuesong Ding, Yajie Yang, Jie Feng, Rui-Lei Wang, Xue-Ming Chen, Guan-Le Chen, Xiaomeng Li, Huang OuYang, XunLiang Hu, Jia Tian, Bao-Hang Han, Guangshan Zhu, Wei Wang, Fan Zhang, Bien Tan, Zhan-Ting Li, Dong Wang, Li-Jun Wan", "10.1007/s11426-022-1475-x"],
[2023, "h", "ACS Catalysis", "Rational Design of Conjugated Microporous Polymer Photocatalysts with Definite D–π–A Structures for Ultrahigh Photocatalytic Hydrogen Evolution Activity under Natural Sunlight", "Changzhi Han, Sihui Xiang, Shenglin Jin, Chong Zhang, Jia-Xing Jiang", "10.1021/acscatal.2c04993", 99, "13, 204"],
[2023, "b", "Advanced Energy Materials", "Dihydrophenazine-Based Conjugated Microporous Polymer Cathodes with Enhanced Electronic and Ionic Conductivities for High-Performance Aluminum Dual-Ion Batteries", "Wenyan Ma, Lian-Wei Luo, Xiuhua Huang, Peihua Dong, Yu Chen, Chong Zhang, Fei Huang, Jia-Xing Jiang, Yong Cao", "10.1002/aenm.202203253", 98, "13, 2203253"],
[2023, "h", "Chemical Communications", "An efficient electron donor containing a silicon heteroatom for organic photocatalysts with high hydrogen production activity", "Changzhi Han, Sihui Xiang, Xiaolong Feng, Pengchao Zhang, Yi Ren, Chong Zhang, Xiaochen Wang, Jia-Xing Jiang", "10.1039/d2cc06637h", 101, "59, 6235"],
[2022, "b", "Frontiers in Chemistry", "A low-cost naphthaldiimide based organic cathode for rechargeable lithium-ion batteries", "Zhuo Wang, Pengchao Zhang, Junpeng Li, Chong Zhang, Jia-Xing Jiang, Menglan Lv, Zhengping Ding, Bin Zhang", "10.3389/fchem.2022.1056244"],
[2022, "o", "EnergyChem", "Conjugated porous polymers for photocatalysis: The road from catalytic mechanism, molecular structure to advanced applications", "Shanlin Qiao, Mengyu Di, Jia-Xing Jiang, Bao-Hang Han", "10.1016/j.enchem.2022.100094", 97, "4, 100094"],
[2022, "b", "ACS Nano", "Synthetic Control of Electronic Property and Porosity in Anthraquinone-Based Conjugated Polymer Cathodes for High-Rate and Long-Cycle-Life Na–Organic Batteries", "Lian-Wei Luo, Wenyan Ma, Peihua Dong, Xiuhua Huang, Chao Yan, Changzhi Han, Peiyun Zheng, Chong Zhang, Jia-Xing Jiang", "10.1021/acsnano.2c05090", 95, "16, 14590"],
[2022, "h", "International Journal of Hydrogen Energy", "Adenine-functionalized conjugated polymer as an efficient photocatalyst for hydrogen evolution from water", "Renlong Li, Xiongbo Zhang, Chong Zhang, Jianfeng Lu, Ji-Chao Wang, Cheng-Xing Cui, Xiye Yang, Fei Huang, Jia-Xing Jiang, Yuping Zhang", "10.1016/j.ijhydene.2022.06.296", 94, "47, 29771"],
[2022, "h", "Small", "An Efficient Electron Donor for Conjugated Microporous Polymer Photocatalysts with High Photocatalytic Hydrogen Evolution Activity", "Changzhi Han, Sihui Xiang, Mantang Ge, Peixuan Xie, Chong Zhang, Jia-Xing Jiang", "10.1002/smll.202202072", 93, "18, 2202072"],
[2022, "o", "Analytical Chemistry", "Highly Efficient Aggregation-Induced Enhanced Electrochemiluminescence of Cyanophenyl-Functionalized Tetraphenylethene and Its Application in Biothiols Analysis", "Xiaofei Wang, Huiwen Liu, Jiaxing Jiang, Manping Qian, Honglan Qi, Qiang Gao, Chengxiao Zhang", "10.1021/acs.analchem.2c00631"],
[2022, "h", "Advanced Functional Materials", "A Universal Strategy for Boosting Hydrogen Evolution Activity of Polymer Photocatalysts under Visible Light by Inserting a Narrow-Band-Gap Spacer between Donor and Acceptor", "Changzhi Han, Sihui Xiang, Peixuan Xie, Peihua Dong, Chang Shu, Chong Zhang, Jia-Xing Jiang", "10.1002/adfm.202109423", 89, "32, 2109423"],
[2022, "h", "Polymer", "Side-chain engineering on conjugated porous polymer photocatalyst with adenine groups enables high-performance hydrogen evolution from water", "Renlong Li, Chong Zhang, Cheng-Xing Cui, Yuxia Hou, Hongying Niu, Ching-Hong Tan, Xiye Yang, Fei Huang, Jia-Xing Jiang, Yuping Zhang", "10.1016/j.polymer.2021.124509", 90, "240, 124509"],
[2022, "h", "Science China Materials", "Structure evolution of thiophene-containing conjugated polymer photocatalysts for high-efficiency photocatalytic hydrogen production", "Sihui Xiang, Changzhi Han, Chang Shu, Chong Zhang, Jia-Xing Jiang", "10.1007/s40843-021-1757-1", 85, "65, 422"],
[2022, "h", "Journal of Materials Chemistry A", "Linear multiple-thiophene-containing conjugated polymer photocatalysts with narrow band gaps for achieving ultrahigh photocatalytic hydrogen evolution activity under visible light", "Changzhi Han, Sihui Xiang, Shenglin Jin, Lian-Wei Luo, Chong Zhang, Chao Yan, Jia-Xing Jiang", "10.1039/d1ta11022e", 91, "10, 5255"],
[2022, "b", "Chemical Communications", "Quinone-based conjugated polymer cathodes synthesized via direct arylation for high performance Li-organic batteries", "Peiyun Zheng, Changzhi Han, Lian-Wei Luo, Peihua Dong, Wenyan Ma, Chong Zhang, Yu Chen, Jia-Xing Jiang", "10.1039/d2cc01092e", 92, "58, 4763"],
[2022, "o", "Chemical Communications", "Mechano-chromic and mechano-enhanced electrogenerated chemiluminescence of tetra[4-(4-cyanophenyl)phenyl]ethene", "Xiaofei Wang, Manping Qian, Jiaxing Jiang, Qiang Gao, Chengxiao Zhang, Honglan Qi", "10.1039/d2cc04735g"],
[2022, "f", "Chemical Communications", "Integrating single Co sites into crystalline covalent triazine frameworks for photoreduction of CO₂", "Xunliang Hu, Lirong Zheng, Shengyao Wang, Xiaoyan Wang, Bien Tan", "10.1039/d2cc02481k"],
[2022, "h", "New J. Chem.", "Organic composite photocatalysts from g-C3N4 and a soluble dibenzothiophene-S,S’-dioxide-containing polymer for hydrogen evolution", "Na Mao, Jia-Xing Jiang", "10.1039/D2NJ03733E", 96, "46, 20395"],
[2021, "b", "中国材料进展", "蒽醌基共轭微孔聚合物用于锂离子电池正极材料性能研究", "Lianwei Luo, Wenyan Ma, Yu Liu, Xiuhua Huang, Chong Zhang, Jia-Xing Jiang", "", 88, "40, 670"],
[2021, "b", "Chemical Communications", "A Zn–S aqueous primary battery with high energy and flat discharge plateau", "Lian-Wei Luo, Chong Zhang, Xianyong Wu, Changzhi Han, Yunkai Xu, Xiulei Ji, Jia-Xing Jiang", "10.1039/d1cc04337d", 87, "57, 9918"],
[2021, "b", "Advanced Functional Materials", "Toward High-Performance Dihydrophenazine-Based Conjugated Microporous Polymer Cathodes for Dual-Ion Batteries through Donor–Acceptor Structural Design", "Wenyan Ma, Lian-Wei Luo, Peihua Dong, Peiyun Zheng, Xiuhua Huang, Chong Zhang, Jia-Xing Jiang, Yong Cao", "10.1002/adfm.202105027", 86, "31, 2105027"],
[2021, "h", "Advanced Materials", "Boosting the Photocatalytic Hydrogen Evolution Activity for D–π–A Conjugated Microporous Polymers by Statistical Copolymerization", "Chang Shu, Changzhi Han, Xiye Yang, Chong Zhang, Yu Chen, Shijie Ren, Feng Wang, Fei Huang, Jia-Xing Jiang", "10.1002/adma.202008498", 84, "33, 2008498"],
[2021, "b", "Energy & Environmental Science", "Tailoring the linking patterns of polypyrene cathodes for high-performance aqueous Zn dual-ion batteries", "Chong Zhang, Wenyan Ma, Changzhi Han, Lian-Wei Luo, Aigerim Daniyar, Sihui Xiang, Xianyong Wu, Xiulei Ji, Jia-Xing Jiang", "10.1039/d0ee03356a", 83, "14, 462"],
[2021, "h", "Chemical Science", "Realizing high hydrogen evolution activity under visible light using narrow band gap organic photocatalysts", "Changzhi Han, Peihua Dong, Haoran Tang, Peiyun Zheng, Chong Zhang, Feng Wang, Fei Huang, Jia-Xing Jiang", "10.1039/d0sc05866a", 82, "12, 1796"],
[2021, "b", "Science China Chemistry", "A Redox-Active Conjugated Microporous Polymer Cathode for High-Performance Lithium/Potassium-Organic Batteries", "Lian-Wei Luo, Chong Zhang, Yongbo Zhao, Wenyan Ma, Jia-Xing Jiang", "10.1007/s11426-020-9871-8", 81, "64, 72"],
[2021, "b", "Carbon Energy", "The electrolyte comprising more robust water and superhalides transforms Zn-metal anode reversibly and dendrite-free", "Chong Zhang, Woochul Shin, Liangdong Zhu, Cheng Chen, Joerg C. Neuefeind, Yunkai Xu, Sarah I. Allec, Cong Liu, Zhixuan Wei, Aigerim Daniyar, Jia-Xing Jiang, Chong Fang, P. Alex Greaney, Xiulei Ji", "10.1002/cey2.70", 80, "3, 339"],
[2020, "h", "Chemistry – An Asian Journal", "Hydrophilic Conjugated Materials for Photocatalytic Hydrogen Evolution", "Yuanqing Bai, Zhicheng Hu, Jia-Xing Jiang, Fei Huang", "10.1002/asia.202000247", 79, "15, 1780-1790"],
[2020, "b", "ChemSusChem", "Exploiting Polythiophenyl-Triazine-Based Conjugated Microporous Polymer with Superior Lithium-Storage Performance", "Shi-Bin Ren, Wenyan Ma, Chong Zhang, Lei Chen, Kai Wang, Rong-Rong Li, Mao Shen, De-Man Han, Yuxiang Chen, Jia-Xing Jiang", "10.1002/cssc.202000200", 78, "13, 2295-2302"],
[2020, "b", "Journal of Power Sources", "Structure evolution of azo-fused conjugated microporous polymers for high performance lithium-ion batteries anodes", "Wenyan Ma, Chong Zhang, Xiaomin Gao, Chang Shu, Chao Yan, Feng Wang, Yu Chen, Jing Hui Zeng, Jia-Xing Jiang", "10.1016/j.jpowsour.2020.227868", 77, "453, 227868"],
[2020, "b", "Solid State Ionics", "Thiophene-rich conjugated microporous polymers as anode materials for high performance lithium- and sodium-ion batteries", "Tongjia Yang, Chong Zhang, Wenyan Ma, Xiaomin Gao, Chao Yan, Feng Wang, Jia-Xing Jiang", "10.1016/j.ssi.2020.115247", 76, "347, 115247"],
[2020, "h", "Journal of Materials Chemistry A", "Substituent effect of conjugated microporous polymers on the photocatalytic hydrogen evolution activity", "Xiaomin Gao, Chang Shu, Chong Zhang, Wenyan Ma, Shi-Bin Ren, Feng Wang, Yu Chen, Jing Hui Zeng, Jia-Xing Jiang", "10.1039/c9ta13212k", 75, "8, 2404"],
[2020, "h", "ChemSusChem", "Bisulfone-Functionalized Organic Polymer Photocatalysts for High-Performance Hydrogen Evolution", "Chang Shu, Yongbo Zhao, Chong Zhang, Xiaomin Gao, Wenyan Ma, Shi-Bin Ren, Feng Wang, Yu Chen, Jing Hui Zeng, Jia-Xing Jiang", "10.1002/cssc.201902797", 74, "13, 369"],
[2019, "h", "Dalton Transactions", "Enhanced photocatalytic activity of g-C3N4/MnO composites for hydrogen evolution under visible light", "Na Mao, Xiaomin Gao, Chong Zhang, Chang Shu, Wenyan Ma, Feng Wang, Jia-Xing Jiang", "10.1039/c9dt02748c", 73, "48, 14864"],
[2019, "b", "Journal of Power Sources", "Facile preparation of MnO/nitrogen-doped porous carbon nanotubes composites and their application in energy storage", "Pan Mu, Wenyan Ma, Yongbo Zhao, Chong Zhang, Shijie Ren, Feng Wang, Chao Yan, Yu Chen, Jing Hui Zeng, Jia-Xing Jiang", "10.1016/j.jpowsour.2019.04.026", 72, "426, 33"],
[2019, "h", "Advanced Functional Materials", "Water-Soluble Conjugated Molecule for Solar-Driven Hydrogen Evolution from Salt Water", "Xiye Yang, Zhicheng Hu, Qingwu Yin, Chang Shu, Xiao-Fang Jiang, Jie Zhang, Xiaohui Wang, Jia-Xing Jiang, Fei Huang, Yong Cao", "10.1002/adfm.201808156", 71, "29, 1808156"],
[2019, "h", "Applied Surface Science", "MgO/g-C3N4 nanocomposites as efficient water splitting photocatalysts under visible light irradiation", "Na Mao, Jia-Xing Jiang", "10.1016/j.apsusc.2019.01.049", 70, "476, 144"],
[2019, "o", "Journal of Materials Chemistry C", "A universal host material with a simple structure for monochrome and white phosphorescent/TADF OLEDs", "Chao Wu, Binyan Wang, Yafei Wang, Jianyong Hu, Jia-Xing Jiang, Dongge Ma, Qiang Wang", "10.1039/c8tc05259j", 69, "7, 558"],
[2019, "b", "ACS Nano", "Conjugated Microporous Polymers with Tunable Electronic Structure for High-Performance Potassium-Ion Batteries", "Chong Zhang, Yu Qiao, Peixun Xiong, Wenyan Ma, Panxing Bai, Xue Wang, Qi Li, Jin Zhao, Yunfeng Xu, Yu Chen, Jing Hui Zeng, Feng Wang, Yunhua Xu, Jia-Xing Jiang", "10.1021/acsnano.8b08046", 68, "13, 745"],
[2019, "h", "Polymer Bulletin", "Building an electron push–pull system of linear conjugated polymers for improving photocatalytic hydrogen evolution efficiency", "Zijian Wang, Na Mao, Yongbo Zhao, Tongjia Yang, Feng Wang, Jia-Xing Jiang", "10.1007/s00289-018-2535-3", 67, "76, 3195"],
[2018, "h", "高分子通报", "共轭微孔聚合物光催化分解水制氢研究进展", "Na Mao, Yunfeng Xu, Jia-Xing Jiang", "10.14028/j.cnki.1003-3726.2018.06.019", 66, "6, 215"],
[2018, "b", "Chemical Communications", "ZnCl2 Water-in-Salt Electrolyte for Reversible Zn Metal Anode", "Chong Zhang, John Holoubek, Xianyong Wu, Aigerim Daniyar, Liangdong Zhu, Cheng Chen, Daniel P. Leonard, Ismael A. Rodríguez-Pérez, Jia-Xing Jiang, Chong Fang, Xiulei Ji", "10.1039/c8cc07730d", 65, "54, 14097-14099"],
[2018, "h", "Macromolecules", "Effect of Linking Pattern of Dibenzothiophene-S,S-dioxide-Containing Conjugated Microporous Polymers on the Photocatalytic Performance", "Yongbo Zhao, Wenyan Ma, Yunfeng Xu, Chong Zhang, Qiang Wang, Tongjia Yang, Xiaomin Gao, Feng Wang, Chao Yan, Jia-Xing Jiang", "10.1021/acs.macromol.8b02023", 64, "51, 9502-9508"],
[2018, "b", "Solid State Ionics", "Silicon nanoparticles prepared from industrial wastes as high-performing anode materials for lithium ion batteries", "Qian He, Jing Yu, Yanhong Wang, Ziyi Zhong, Jia-Xing Jiang, Fabing Su", "10.1016/j.ssi.2018.08.001", 63, "32, 141–147"],
[2018, "h", "ACS Catalysis", "Dibenzothiophene Dioxide Based Conjugated Microporous Polymers for Visible-Light-Driven Hydrogen Production", "Zijian Wang, Xiye Yang, Tongjia Yang, Yongbo Zhao, Feng Wang, Yu Chen, Jing Hui Zeng, Chao Yan, Fei Huang, Jia-Xing Jiang", "10.1021/acscatal.8b02607", 62, "8, 8590-8596"],
[2018, "h", "Applied Catalysis B: Environmental", "Rational design of donor-π-acceptor conjugated microporous polymers for photocatalytic hydrogen production", "Yunfeng Xu, Na Mao, Chong Zhang, Xue Wang, Jinghui Zeng, Yu Chen, Feng Wang, Jia-Xing Jiang", "10.1016/j.apcatb.2018.01.073", 61, "228, 1–9"],
[2018, "o", "Organic Electronics", "An efficient blue emitter based on a naphthalene indenofluorene core", "Xue Wang, Zhiming Zhong, Sen Zhao, Ting Guo, Jia-Xing Jiang, Jianhua Zou, Lei Ying, Junbiao Peng, Yong Cao", "10.1016/j.orgel.2018.01.024", 60, "55,157–164"],
[2018, "b", "Macromolecular Chemistry and Physics", "Conjugated Microporous Polytetra(2-Thienyl)ethylene as High Performance Anode Material for Lithium- and Sodium-Ion Batteries", "Xue Wang, Chong Zhang, Yunfeng Xu, Qian He, Pan Mu, Yu Chen, Jinghui Zeng, Feng Wang, Jia-Xing Jiang", "10.1002/macp.201700524", 59, "1700524"],
[2018, "o", "Advanced Materials Interfaces", "PdCo Alloy Nanonetworks−Polyallylamine Inorganic–Organic Nanohybrids toward the Oxygen Reduction Reaction", "Guang-Rui Xu, Cong-Cong Han, Ying-Ying Zhu, Jing-Hui Zeng, Jia-Xing Jiang, Yu Chen", "10.1002/admi.201701322", 58, "5, 1701322"],
[2018, "b", "Acta Chimica Sinica", "Pyrene-Based Conjugated Microporous Polymer as High Performance Electrode for Lithium-Ion Batteries", "Qian He, Chong Zhang, Xiao Li, Xue Wang, Pan Mu, Jia-Xing Jiang", "10.6023/a17110477", 57, "76, 202-208"],
[2018, "b", "Advanced Functional Materials", "Toward High Performance Thiophene-Containing Conjugated Microporous Polymer Anodes for Lithium-Ion Batteries through Structure Design", "Chong Zhang, Yongwu He, Pan Mu, Xue Wang, Qian He, Yu Chen, Jinghui Zeng, Feng Wang, Yunhua Xu, Jia-Xing Jiang", "10.1002/adfm.201705432", 56, "28, 1705432"],
[2018, "f", "Journal of Applied Polymer Science", "Hypercrosslinked silole-containing microporous organic polymers with N-functionalized pore surfaces for gas storage and separation", "Ge Shu, Chong Zhang, Yuda Li, Jia-Xing Jiang, Xunchang Wang, Hui Li, Feng Wang", "10.1002/app.45907", 55, "135, 45907"],
[2017, "f", "Macromolecular Chemistry and Physics", "Synthesis and Characterization of Functional Triphenylphosphine-Containing Microporous Organic Polymers for Gas Storage and Separation", "Jiawei Xu, Chong Zhang, Zexiong Qiu, Zhenyu Lei, Bing Chen, Jia-Xing Jiang, Feng Wang", "10.1002/macp.201700275", 54, "218, 1700275"],
[2017, "b", "Chem. Commun.", "Bicarbazole-based redox-active covalent organic frameworks for ultrahigh-performance energy storage", "Shi Feng, Hong Xu, Chong Zhang, Yu Chen, Jinghui Zeng, Donglin Jiang, Jia-Xing Jiang", "10.1039/c7cc07024a", 53, "53, 11334-11337"],
[2017, "f", "ACS Applied Materials & Interfaces", "Control Synthesis of Tubular Hyper-Cross-Linked Polymers for Highly Porous Carbon Nanotubes", "Xiaoyan Wang, Pan Mu, Chong Zhang, Yu Chen, Jinghui Zeng, Feng Wang, Jia-Xing Jiang", "10.1021/acsami.7b05345", 52, "9, 20779"],
[2017, "h", "Science China Chemistry", "Tetra-armed conjugated microporous polymers for gas adsorption and photocatalytic hydrogen evolution", "Yunfeng Xu, Chong Zhang, Pan Mu, Na Mao, Xue Wang, Qian He, Feng Wang, Jia-Xing Jiang", "10.1007/s11426-017-9077-0", 51, "60, 1075-1083"],
[2017, "o", "Macromolecular Rapid Communications", "Effect of Isomeric Structures on Photovoltaic Performance of D–A Copolymers", "Fangyuan Xie, Dan He, Han Pan, Jia-Xing Jiang, Liming Ding", "10.1002/marc.201700074", 50, "38, 1700074"],
[2017, "h", "Macromolecular Chemistry and Physics", "Perylene-Containing Conjugated Microporous Polymers for Photocatalytic Hydrogen Evolution", "Yunfeng Xu, Na Mao, Shi Feng, Chong Zhang, Feng Wang, Yu Chen, Jinghui Zeng, Jia-Xing Jiang", "10.1002/macp.201700049", 49, "218, 1700049"],
[2017, "f", "Acta Chimica Sinica", "Synthesis and Gas Sorption Properties of Microporous Poly(arylene ethynylene) Frameworks", "Jiawei Xu, Chong Zhang, Xunchang Wang, Jia-Xing Jiang, Feng Wang", "10.6023/a17020068", 48, "75, 473"],
[2017, "o", "New Journal of Chemistry", "A D–A copolymer donor containing an alkylthio-substituted thieno[3,2-b]thiophene unit", "Rui Kong, Zuo Xiao, Fangyuan Xie, Jia-Xing Jiang, Liming Ding", "10.1039/c6nj03991j", 47, "41, 2895"],
[2017, "b", "Carbon", "Porous carbons derived from hypercrosslinked porous polymers for gas adsorption and energy storage", "Chong Zhang, Rui Kong, Xue Wang, Yunfeng Xu, Feng Wang, Wenfeng Ren, Yanhong Wang, Fabing Su, Jia-Xing Jiang", "10.1016/j.carbon.2016.12.064", 46, "114, 608"],
[2017, "b", "Microporous and Mesoporous Materials", "Porous carbons derived from pyrene-based conjugated microporous polymer for supercapacitors", "Yang Zhao, Fangyuan Xie, Chong Zhang, Rui Kong, Shi Feng, Jia-Xing Jiang", "10.1016/j.micromeso.2016.10.048", 45, "240, 73"],
[2016, "f", "New Journal of Chemistry", "BODIPY-containing porous organic polymers for gas adsorption", "Yunfeng Xu, Dan Chang, Shi Feng, Chong Zhang, Jia-Xing Jiang", "10.1039/c6nj01812b", 44, "40, 9415"],
[2016, "f", "Macromolecular Rapid Communications", "Synthetic Control and Multifunctional Properties of Fluorescent Covalent Triazine-Based Frameworks", "Xiaoyan Wang, Chong Zhang, Yang Zhao, Shijie Ren, Jia-Xing Jiang", "10.1002/marc.201500615", 43, "37, 323"],
[2016, "f", "RSC Advances", "Microporous organic polymers based on tetraethynyl building blocks with N-functionalized pore surfaces: synthesis, porosity and carbon dioxide sorption", "Hongjiang Zhang, Chong Zhang, Xunchang Wang, Zexiong Qiu, Xinmiao Liang, Bing Chen, Jiawei Xu, Jia-Xing Jiang, Yuda Li, Hui Li, Feng Wang", "10.1039/c6ra20765k", 42, "6, 113826"],
[2016, "f", "Polymer Chemistry", "Dendrimer-like conjugated microporous polymers", "Shanlin Qiao, Ting Wang, Wei Huang, Jia-Xing Jiang, Zhengkun Du, Fa-Kuen Shieh, Renqiang Yang", "10.1039/c5py01767j", 41, "7, 1281"],
[2016, "o", "Catalysis Science & Technology", "SiO2-stabilized Ni/t-ZrO2 catalysts with ordered mesopores: one-pot synthesis and their superior catalytic performance in CO methanation", "Xiaoyan Wang, Qing Liu, Jia-Xing Jiang, Guojing Jin, Huifang Li, Fangna Gu, Guangwen Xu, Ziyi Zhong, Fabing Su", "10.1039/c5cy01482d", 40, "6, 3529"],
[2016, "f", "Microporous and Mesoporous Materials", "Indolo[3,2-b]carbazole-containing hypercrosslinked microporous polymer networks for gas storage and separation", "Dan Chang, Miao Yu, Chong Zhang, Yang Zhao, Rui Kong, Fangyuan Xie, Jia-Xing Jiang", "10.1016/j.micromeso.2016.03.038", 39, "228, 231"],
[2016, "b", "Journal of Power Sources", "Microporous organic polymer-based lithium ion batteries with improved rate performance and energy density", "Chong Zhang, Xiao Yang, Wenfeng Ren, Yanhong Wang, Fabing Su, Jia-Xing Jiang", "10.1016/j.jpowsour.2016.03.080", 38, "317, 49"],
[2015, "f", "Polymer Chemistry", "Conjugated microporous copolymer networks with enhanced gas adsorption", "Miao Yu, Xiaoyan Wang, Xiao Yang, Yang Zhao, Jia-Xing Jiang", "10.1039/c5py00295h", 37, "6, 3217"],
[2015, "f", "Journal of Materials Chemistry A", "Nitrogen-rich conjugated microporous polymers: impact of building blocks on porosity and gas adsorption", "Xiaoyan Wang, Yang Zhao, Lingling Wei, Chong Zhang, Jia-Xing Jiang", "10.1039/c5ta05230k", 36, "3, 21185"],
[2015, "f", "RSC Adv.", "Isoindigo-based microporous organic polymers for carbon dioxide capture", "Yang Zhao, Xiaoyan Wang, Chong Zhang, Fangyuan Xie, Rui Kong, Jia-Xing Jiang", "10.1039/c5ra19226a", 35, "5, 100322"],
[2015, "h", "Journal of the American Chemical Society", "Tunable Organic Photocatalysts for Visible-Light-Driven Hydrogen Evolution", "Reiner Sebastian Sprick, Jia-Xing Jiang, Baltasar Bonillo, Shijie Ren, Thanchanok Ratvijitvech, Pierre Guiglion, Martijn A. Zwijnenburg, Dave J. Adams, Andrew I. Cooper", "10.1021/ja511552k", 34, "137, 3265"],
[2015, "f", "Polymer", "Bifunctionalized conjugated microporous polymers for carbon dioxide capture", "Chong Zhang, Xiao Yang, Yang Zhao, Xiaoyan Wang, Miao Yu, Jia-Xing Jiang", "10.1016/j.polymer.2015.01.072", 33, "61, 36"],
[2015, "f", "Macromolecular Chemistry and Physics", "Synthetic Control of Pore Properties in Conjugated Microporous Polymers Based on Carbazole Building Blocks", "Xiaoyan Wang, Yang Zhao, Lingling Wei, Chong Zhang, Xiao Yang, Miao Yu, Jia-Xing Jiang", "10.1002/macp.201400508", 32, "216, 504"],
[2014, "o", "J. Mater. Chem. A", "A new-type of semiconductor Na0.9Mg0.45Ti3.55O8: preparation, characterization and photocatalysis", "Ze-Qing Guo, Jian-Ping Zhou, Long-Liang An, Jia-Xing Jiang, Gang-Qiang Zhu, Chao-Yong Deng", "10.1039/c4ta04874a", 31, "2, 20358"],
[2014, "f", "Polymer", "Hypercrosslinked microporous organic polymer networks derived from silole-containing building blocks", "Yinghua Zhang, Yuda Li, Feng Wang, Yang Zhao, Chong Zhang, Xiaoyan Wang, Jia-Xing Jiang", "10.1016/j.polymer.2014.09.014", 30, "55, 5746"],
[2014, "f", "RSC Adv.", "Hypercrosslinked microporous polymers based on carbazole for gas storage and separation", "Xiao Yang, Miao Yu, Yang Zhao, Chong Zhang, Xiaoyan Wang, Jia-Xing Jiang", "10.1039/c4ra09394a", 29, "4, 61051"],
[2014, "f", "J. Mater. Chem. A", "Remarkable gas adsorption by carbonized nitrogen-rich hypercrosslinked porous organic polymers", "Xiao Yang, Miao Yu, Yang Zhao, Chong Zhang, Xiaoyan Wang, Jia-Xing Jiang", "10.1039/c4ta02782e", 28, "2, 15139"],
[2014, "f", "Macromolecular Rapid Communications", "Synthesis and Gas Adsorption Properties of Tetra-Armed Microporous Organic Polymer Networks Based on Triphenylamine", "Xiao Yang, Shuwen Yao, Miao Yu, Jia-Xing Jiang", "10.1002/marc.201300864", 27, "35, 834"],
[2014, "f", "J. Mater. Chem. A", "High surface area hypercrosslinked microporous organic polymer networks based on tetraphenylethylene for CO2capture", "Shuwen Yao, Xiao Yang, Miao Yu, Yinghua Zhang, Jia-Xing Jiang", "10.1039/c4ta00375f", 26, "2, 8054"],
[2013, "f", "Macromolecules", "Shedding Light on Structure–Property Relationships for Conjugated Microporous Polymers: The Importance of Rings and Strain", "Martijn A. Zwijnenburg, Ge Cheng, Tom O. McDonald, Kim. E. Jelfs, Jia-Xing Jiang, Shijie Ren, Tom Hasell, Frédéric Blanc, Andrew I. Cooper, Dave J. Adams", "10.1021/ma401311s", 25, "46, 7696"],
[2013, "f", "Macromolecules", "Conjugated Microporous Polymers with Rose Bengal Dye for Highly Efficient Heterogeneous Organo-Photocatalysis", "Jia-Xing Jiang, Yanyun Li, Xiaofeng Wu, Jianliang Xiao, Dave J. Adams, Andrew I. Cooper", "10.1021/ma402104h", 24, "46, 8779"],
[2012, "f", "Polymer Chemistry", "Functional conjugated microporous polymers: from 1,3,5-benzene to 1,3,5-triazine", "Shijie Ren, Robert Dawson, Andrea Laybourn, Jia-Xing Jiang, Yaroslav Khimyak, Dave J. Adams, Andrew I. Cooper", "10.1039/c2py00585a", 23, "3, 928-934"],
[2011, "f", "Chemical Science", "Band gap engineering in fluorescent conjugated microporous polymers", "Jia-Xing Jiang, Abbie Trewin, Dave J. Adams, Andrew I. Cooper", "10.1039/c1sc00329a", 22, "2, 1777"],
[2011, "f", "Angewandte Chemie International Edition", "Metal–Organic Conjugated Microporous Polymers", "Jia-Xing Jiang, Chao Wang, Andrea Laybourn, Tom Hasell, Rob Clowes, Yaroslav Z. Khimyak, Jianliang Xiao, Simon J. Higgins, Dave J. Adams, Andrew I. Cooper", "10.1002/anie.201005864", 21, "50,1072"],
[2010, "f", "Macromolecules", "High Surface Area Contorted Conjugated Microporous Polymers Based on Spiro-Bipropylenedioxythiophene", "Jia-Xing Jiang, Andrea Laybourn, Rob Clowes, Dave J. Adams, Yaroslav Z. Khimyak, Andrew I. Cooper", "10.1021/ma101468r", 20, "43, 7577"],
[2010, "f", "Topics in Current Chemistry", "Microporous Organic Polymers: Design, Synthesis, and Function", "Jia-Xing Jiang, Andrew I. Cooper", "10.1007/128_2009_5", 19, "293, 1"],
[2009, "f", "Macromolecules", "Microporous Poly(tri(4-ethynylphenyl)amine) Networks: Synthesis, Properties, and Atomistic Simulation", "Jia-Xing Jiang, Abbie Trewin, Fabing Su, Colin D. Wood, Hongjun Niu, James T. A. Jones, Yaroslav Z. Khimyak, Andrew I. Cooper", "10.1021/ma802625d", 18, "42, 2658"],
[2009, "o", "高等学校化学学报 · Chemical Journal of Chinese Universities", "Synthesis and Light-Emitting Properties of Novel Red Electrophosphorescent Fluorene-alt-Carbazole Copolymers", "Ying Lei, Zhao Chen, Jia-Xing Jiang, Rong Guan, Wei Yang, Yong Cao", "", 11, "30, 403"],
[2008, "f", "Journal of the American Chemical Society", "Synthetic Control of the Pore Dimension and Surface Area in Conjugated Microporous Polymer and Copolymer Networks", "Jia-Xing Jiang, Fabing Su, Abbie Trewin, Colin D. Wood, Hongjun Niu, James T. A. Jones, Yaroslav Z. Khimyak, Andrew I. Cooper", "10.1021/ja8010176", 17, "130, 7710"],
[2008, "f", "Chem. Commun.", "Conjugated microporous poly(phenylene butadiynylene)s", "Jia-Xing Jiang, Fabing Su, Hongjun Niu, Colin D. Wood, Neil L. Campbell, Yaroslav Z. Khimyak, Andrew I. Cooper", "10.1039/b715563h", 15, "486-488"],
[2008, "o", "Journal of Polymer Science Part A: Polymer Chemistry", "Molecular design of efficient white-light-emitting fluorene-based copolymers by mixing singlet and triplet emission", "Yunhua Xu, Rong Guan, Jia-Xing Jiang, Wei Yang, Hongyu Zhen, Junbiao Peng, Yong Cao", "10.1002/pola.22396", 10, "46, 453"],
[2007, "f", "Angewandte Chemie International Edition", "Conjugated Microporous Poly(aryleneethynylene) Networks", "Jia-Xing Jiang, Fabing Su, Abbie Trewin, Colin D. Wood, Neil L. Campbell, Hongjun Niu, Calum Dickinson, Alexey Y. Ganin, Matthew J. Rosseinsky, Yaroslav Z. Khimyak, Andrew I. Cooper", "10.1002/anie.200701595", 16, "46, 8574-8578"],
[2007, "o", "Journal of Inorganic and Organometallic Polymers and Materials", "Recent Advances in Organometallic Polymers as Highly Efficient Electrophosphorescent Emitters", "Jia-Xing Jiang, Wei Yang, Yong Cao", "10.1007/s10904-006-9091-2", 12, "17, 37"],
[2007, "o", "Journal of Luminescence", "Efficient polymer white-light-emitting diodes with a single-emission layer of fluorescent polymer blend", "Qiaoli Niu, Yunhua Xu, Jia-Xing Jiang, Junbiao Peng, Yong Cao", "10.1016/j.jlumin.2006.10.004", 9, "126, 531"],
[2006, "o", "Advanced Materials", "High-Efficiency White-Light-Emitting Devices from a Single Polymer by Mixing Singlet and Triplet Emission", "Jia-Xing Jiang, Y. H. Xu, W. Yang, R. Guan, Z. Q. Liu, H. Y. Zhen, Y. Cao", "10.1002/adma.200502740", 14, "18, 1769"],
[2006, "o", "发光学报 · Chinese Journal of Luminescence", "含铱配合物的聚对苯类电磷光聚合物", "Zhenqin Liu, Jia-Xing Jiang, Zhao Chen, Rong Guan, Wenbin Sun, Hongyu Zhen, Wei Yang", "", 8, "27(5), 711–714"],
[2006, "o", "发光学报 · Chinese Journal of Luminescence", "芴-alt-咔唑类电磷光共聚物的发光性能", "Jingai Yan, Hongyu Zhen, Qiliang Chen, Wenbin Sun, Changyun Jiang, Jia-Xing Jiang, Wei Yang", "", 7, "27(5), 700–704"],
[2006, "o", "Macromolecules", "Electrophosphorescent Chelating Copolymers Based on Linkage Isomers of Naphthylpyridine−Iridium Complexes with Fluorene", "Hongyu Zhen, Chan Luo, Wei Yang, Wuyuan Song, Bin Du, Jia-Xing Jiang, Changyun Jiang, Yong Zhang, Yong Cao", "10.1021/ma052057h", 6, "39, 1693"],
[2006, "o", "Macromolecular Rapid Communications", "White-Light Emission from a Single Polymer with Singlet and Triplet Chromophores on the Backbone", "Hongyu Zhen, Wei Xu, Wei Yang, Qiliang Chen, Yunhua Xu, Jia-Xing Jiang, Junbiao Peng, Yong Cao", "10.1002/marc.200600565", 5, "27, 2095"],
[2005, "o", "Macromolecules", "High-Efficiency Electrophosphorescent Fluorene-alt-Carbazole Copolymers N-Grafted with Cyclometalated Ir-Complexes", "Jia-Xing Jiang, Changyun Jiang, Wei Yang, Hongyu Zhen, Fei Huang, Yong Cao", "10.1021/ma0474473", 13, "38, 4072"],
[2005, "o", "Applied Physics Letters", "Efficient white-light-emitting diodes based on polymer codoped with two phosphorescent dyes", "Yunhua Xu, Junbiao Peng, Jia-Xing Jiang, Wei Xu, Wei Yang, Yong Cao", "10.1063/1.2119407", 4, "87, 193502"],
[2005, "o", "Journal of Materials Chemistry", "Synthesis, photophysics, and electroluminescence of high-efficiency saturated red light-emitting polyfluorene-based polyelectrolytes and their neutral precursors", "Fei Huang, Lintao Hou, Huilin Shen, Jia-Xing Jiang, Feng Wang, Hongyu Zhen, Yong Cao", "10.1039/b503920g", 3, "15, 2499"],
[2005, "o", "Chemistry – A European Journal", "Synthesis and Properties of Electrophosphorescent Chelating Polymers with Iridium Complexes in the Conjugated Backbone", "Hongyu Zhen, Changyun Jiang, Wei Yang, Jia-Xing Jiang, Fei Huang, Yong Cao", "10.1002/chem.200401090", 2, "11, 5007"],
[2005, "o", "Synthetic Metals", "Synthesis of electrophosphorescent polymers based on para-phenylenes with iridium complexes", "W. Yang, H.Y. Zhen, C.Y. Jiang, L.J. Su, Jia-Xing Jiang, H.H. Shi, Y. Cao", "10.1016/j.synthmet.2005.07.289", 1, "153, 189"]
];
const exhibits = {
  '10.1021/acscatal.2c04993': ['han','Dc-TP-BTDO / Py-TP-BTDO'],
  '10.1016/j.jcis.2024.01.028': ['hydrogen','1,3,5-三嗪','1,3,5-Triazine'],
  '10.1038/s41467-026-81315-9': ['ng-hof','NG-HOF'],
  '10.1002/adfm.202519832': ['peroxide','螺二芴','Spirobifluorene'],
  '10.1039/D5CC05811B': ['storage','吩噻嗪','Phenothiazine']
};
const withdrawn='10.1039/D2NJ03733E';
const noticeURL='https://doi.org/10.1039/D4NJ90118E';
const issueURL='https://cjl.lightpublishing.cn/zh/issue/2006/5/';
const otherTitles={
  116:'呋喃基D-π-A型线性共轭聚合物的合成与光催化产氢性能研究 化学学报',
  88:'罗连伟 马雯燕 刘宇 黄秀华 张崇 蒋加兴',
  66:'毛娜 许云峰 蒋加兴',
  8:'Synthesis and Study of Electrophosphorescent Polymers Based on Polyphenylene Grafted with Ir Complex',
  7:'阎敬爱 甄红宇 陈奇良 孙文彬 蒋昌云 蒋加兴 杨伟'
};
const related = document.querySelector('[data-related]')?.dataset.related;
const query=$('query'),year=$('year'),topic=$('topic'),more=$('more');
let full=false;
const author=$('author'),jiangList=$('jiangList');
const keywords={o:'其他研究 other research',f:' 氢键 结构成像 碘分子 吸附 多孔框架',p:'过氧化氢 双氧水 光催化 h2o2 hydrogen peroxide',h:'制氢 产氢 光催化 h2 hydrogen evolution',b:'有机储能 电池 正极 电极 energy storage'};
function clean(q){return q.toLowerCase().normalize('NFKC').replace(/[-‐‑–\s]/g,'')}
function renderPapers(){
 let list;
 if (related) {
   list=entries.filter(row=>row[1]===related&&row[5]!==withdrawn);
   const page=document.body.className==='triazine'?'hydrogen':document.body.className;
   const rank=row=>exhibits[row[5]]?.[0]===page?0:exhibits[row[5]]?1:2;
   list.sort((a,b)=>rank(a)-rank(b));
   list=list.slice(0,4);
 } else {
 const q=clean(query.value.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi[:：])/i,'').replace(/蒋加兴/g,'Jia-Xing Jiang').replace(/胡勋亮/g,'Xunliang Hu').replace(/马雯燕/g,'Wenyan Ma').replace(/朱思腾/g,'Siteng Zhu').replace(/何雪璐/g,'Xuelu He').replace(/螺二芴/g,'spirobifluorene'));
 const filtered=entries.filter(row=>(!jiangList.checked||row[6])&&(!author.value||row[4].split(', ').some(name=>clean(name)===clean(author.value)))&&(!year.value||row[0]==year.value)&&(!topic.value||row[1]===topic.value)&&clean(row.join(' ')+keywords[row[1]]+(row[6]?'['+row[6]+']':'')+(otherTitles[row[6]]||'')+(row[5]===withdrawn?'已撤稿 retracted':'')+(row[5]==='10.1021/acscatal.2c04993'?' Dc-TP-BTDO Py-TP-BTDO TP BTDO 芘 噻吩':'')).includes(q));
 list=full?filtered:filtered.slice(0,5);
 $('count').textContent=en?list.length+' of '+filtered.length+' papers · Issue year':'按卷期年份排列　'+list.length+' / '+filtered.length+' 篇';
 $('empty').hidden=!!filtered.length;
 more.hidden=filtered.length<=5;
 more.textContent=full?(en?'Show fewer':'收起列表'):(en?'Show all '+filtered.length+' papers':'查看全部 '+filtered.length+' 篇论文');
 more.setAttribute('aria-expanded',String(full));
 }
 $('papers').replaceChildren();
 for(const [y,t,journal,title,authors,doi,num,details] of list){
  const article=document.createElement('article');
  article.className='paper';
  article.innerHTML='<time></time><div><h3><a></a></h3><p></p><i></i><small></small></div><a class="doi">DOI</a>';
  const el=s=>article.querySelector(s);
  el('time').textContent=y;
  el('h3 a').textContent=title;
  el('p').textContent=authors;
  el('i').textContent=details?journal+' · '+details:journal;
  if(related)el('small').remove();
  else el('small').textContent=topic.querySelector('[value="'+t+'"]').textContent;
  const link=el('.doi');
  const issue=num===7||num===8;
  const nature=doi==='10.1038/s41467-026-81315-9';
  if(doi||issue){
    const url=issue?issueURL:nature?'https://www.nature.com/articles/s41467-026-81315-9':'https://doi.org/'+doi;
    link.href=el('h3 a').href=url;
    if(issue)link.textContent=en?'Issue':'目录';
    if(nature)link.textContent=en?'Paper':'原文';
    link.title=doi||journal;
    link.ariaLabel=link.textContent+' · '+(doi||title);
  }else{
    link.remove();
    el('h3').textContent=title;
  }
  if(doi===withdrawn){
    const notice=document.createElement('a');
    notice.className='model-link';
    notice.href=noticeURL;
    notice.textContent=en?'Retracted · Read the publisher’s notice':'已撤稿 · 查看出版社公告';
    notice.style.color='#a52c24';
    el('h3').before(notice);
  }
  const model=exhibits[doi];
  if(model && model[0]!==document.body.className && !(model[0]==='hydrogen' && document.body.className==='triazine')){
    const a=document.createElement('a');
    a.className='model-link';
    a.href=model[0]+'.html?v=18';
    a.textContent=(en?'3D model · ':'三维结构 · ')+(en && model[2] || model[1]);
    el('div').append(a);
  }
  $('papers').append(article);
 }
}
if (!related) {
 for (const y of new Set(entries.map(item=>item[0]))) year.add(new Option(y,y));
 const params=new URLSearchParams(location.search);
 query.value=params.get('q')||'';
 jiangList.checked=params.get('list')==='jiang';
 if(params.has('author'))author.value=params.get('author');
 if(entries.some(row=>row[1]===params.get('topic')))topic.value=params.get('topic');
 function filter(){
   full=false;
   renderPapers();
 }
 jiangList.onchange=query.oninput=author.onchange=year.onchange=topic.onchange=filter;
 $('clear').onclick=()=>{
   jiangList.checked=false;
   query.value=author.value=year.value=topic.value='';
   if(location.search)history.replaceState(null,'',location.pathname);
   filter();
 };
 more.onclick=()=>{
   full=!full;
   renderPapers();
   if(!full)$('publications').scrollIntoView();
 };
}
onLanguage(renderPapers);
if ($('copyTitle')) {
$('copyTitle').onclick=async()=>{
 const title=entries.find(row=>row[5]==='10.1038/s41467-026-81315-9')[3];
 try{
  await navigator.clipboard.writeText(title);$('copyOK').textContent=en?'Copied':'已复制';
  setTimeout(()=>$('copyOK').textContent='',2500);
 }catch{
  const f=$('fallbackTitle');f.textContent=title;f.hidden=false;
  const r=document.createRange();r.selectNodeContents(f);const s=window.getSelection();s.removeAllRanges();s.addRange(r);
 }
};
}
