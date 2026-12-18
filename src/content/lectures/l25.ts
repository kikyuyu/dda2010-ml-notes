import type { Lecture } from '../types';

const l25: Lecture = {
  id: 'l25',
  num: 25,
  titleEn: 'Final Review: The Big Picture',
  titleZh: '期末总复习：全局串讲',
  sections: [
    {
      id: 'l25-s1',
      title: '考试信息与全课程地图',
      titleEn: 'Final Exam & Course Map',
      blocks: [
        {
          kind: 'p',
          html: '📌 <b>期末考试（Lecture 25 公布）</b>：12 月 22 日（周二）18:30–20:00。题型与每次 Assignment 相同：<b>20 道判断题（40 分）+ 20 道选择题（40 分）+ 2 道常规题（20 分），不考 coding</b>。没有样卷——Assignments 1–4 就是最好（且是唯一）的复习材料。',
        },
        {
          kind: 'list',
          items: [
            '<b>Supervised learning</b>：regression（L3–7）、classification（L10–15、L20–24）',
            '<b>Unsupervised learning</b>：clustering（L15–17）、dimensionality reduction（L18–19）',
            '<b>ANN 家族</b>：MLP（L20–21）、CNN（L22）、RNN/LSTM/GRU（L23–24）',
            '<b>数据预处理</b>贯穿全程：standardization、train/test split、text vectorization、PCA、imbalanced handling',
          ],
        },
        {
          kind: 'steps',
          title: 'Supervised Learning 的完整流程（考试大题的答题框架）',
          items: [
            '<b>Data preprocessing</b>：standardization（去单位、统一尺度）、train/test split、（文本任务）text vectorization、（高维时）PCA 降维；',
            '<b>Model structure & parameter estimation</b>：选模型结构，用训练数据估计参数 θ̂（解析解或迭代算法）；',
            '<b>Model structure selection</b>：用 r-fold CV 选超参数，遵循 principle of parsimony；',
            '<b>Prediction & model evaluation</b>：对 test data 预测，用 MSE/R²（回归）或 accuracy/balanced accuracy（分类）评估。',
          ],
        },
      ],
    },
    {
      id: 'l25-s2',
      title: '分类模型速览与 Imbalanced Data',
      titleEn: 'Classification Models at a Glance & Imbalanced Data',
      blocks: [
        {
          kind: 'compare',
          title: '六种分类器一句话记忆',
          heads: ['模型', '核心思想', '复杂度/关键超参数'],
          rows: [
            ['<b>Logistic Regression</b>', 'sigmoid 输出概率，decision boundary 是 ŵ·x+b̂=0；multinomial 版处理多类', 'multinomial / OvO / OvR 策略'],
            ['<b>kNN</b>', 'k 个最近邻 majority vote；k↓ 复杂度↑', 'k（越小越复杂）、distance metric'],
            ['<b>Kernel SVM</b>', 'kernel trick 把非线性数据升到高维再线性分割', 'kernel 类型、γ、d、r、C'],
            ['<b>Decision Tree</b>', '递归按 (feature, threshold) 划分，minimize entropy / Gini', 'max_depth、min_samples_leaf、ccp_alpha'],
            ['<b>OvO / OvR</b>', '把 K 类拆成多个二分类：OvO 拆 K(K−1)/2 个，OvR 拆 K 个', '拆出的二分类器个数（高频考点）'],
            ['<b>ANN</b>', 'MLP/CNN/RNN 按数据类型选择，输出层 sigmoid/softmax', '神经元数、filter 大小、hidden state 维度'],
          ],
        },
        {
          kind: 'p',
          html: '<b>Imbalanced dataset（类别不平衡数据）</b>：各类样本数差异大。处理办法：<b>class weights 与类别频率成反比</b>——<code>class_weight=\'balanced\'</code> 会自动设置（sklearn 的 perceptron / SVC / LogisticRegression / DecisionTree 均支持）。损失函数变为带 Cᵢ 加权的版本（加权 MSE / 加权 hinge / 加权 cross-entropy）。',
        },
        {
          kind: 'formula',
          tex: '\\text{Balanced Accuracy} = \\frac{1}{2}\\left(\\frac{TP}{TP+FN} + \\frac{TN}{TN+FP}\\right)',
          explain: 'imbalanced 数据的评估标配：两类各自的"召回率"取平均，避免 majority class 刷分。评估指标公式期末必背（配 Assignment 2 的 spam 手算题：TP=98, FN=52, FP=0, TN=965 → accuracy = 1063/1115 ≈ 95.34%，balanced accuracy = ½(98/150 + 965/965) ≈ 82.67%）。',
        },
        {
          kind: 'trap',
          claim: '对 imbalanced dataset，把 class weights 设为与各类别频率成正比可以改善分类。',
          verdict: 'F',
          explain: '应设为<b>与类别频率成反比</b>（稀有类权重大），sklearn 中 <code>class_weight=\'balanced\'</code> 自动完成。方向记反是本讲最常见的陷阱。',
        },
        {
          kind: 'trap',
          claim: 'OvO 解决 10 类问题时训练 10 个二分类器，OvR 训练 45 个。',
          verdict: 'F',
          explain: '数字恰好颠倒：OvO 训练 K(K−1)/2 = <b>45</b> 个（每两类一个），OvR 训练 K = <b>10</b> 个（每类对其余）。Assignment 2 判断题原题。',
        },
        {
          kind: 'trap',
          claim: 'Multinomial logistic regression 在数学上等价于"每个二分类器都是 logistic regression 的 OvR 方法"。',
          verdict: 'F',
          explain: '两者都是多分类的常用方案，但建模方式不同：multinomial LR 联合优化 K 组 (w⁽ʲ⁾,b⁽ʲ⁾) 的 softmax 似然；OvR 独立训练 K 个二分类器再比概率。不是等价关系（Assignment 2 判断题原题）。',
        },
      ],
    },
    {
      id: 'l25-s3',
      title: '模型选择：Bias-Variance、CV 与 Parsimony',
      titleEn: 'Model Selection: Bias-Variance, CV & Parsimony',
      blocks: [
        {
          kind: 'p',
          html: '<b>模型复杂度</b>由谁控制（期末速查）：回归——特征数 n、多项式阶数 m、LASSO 的 α；分类——SVM 的 C、kNN 的 k、kernel SVM 的核超参、决策树的 max_depth / min_samples_leaf / ccp_alpha；ANN——神经元数、filter 大小、hidden state 维度。复杂度↑ → bias↓ 但 variance↑（MSE 呈 U 形）。',
        },
        {
          kind: 'figure',
          src: 'reg_bias_variance.png',
          title: 'Bias-Variance Tradeoff（期末必会画图）',
          caption: '复杂度增加：bias² 单调下降、variance 单调上升，MSE 呈 U 形，最低点即最佳复杂度。',
          guide: '若考"画出并解释"：横轴 model complexity，三条线——bias² 递减、variance 递增、MSE = bias² + variance + irreducible error 呈 U 形；标出 U 形底部为最优复杂度，左端 underfitting、右端 overfitting。',
        },
        {
          kind: 'steps',
          title: 'r-fold CV（r=N 时退化为 LOOCV）',
          items: [
            '把 training data 等分成 r 折；',
            '每一折轮流作 validation，其余 r−1 折训练，算该折的 validation MSE；',
            'r 折取平均 = r-fold CV error；',
            '选 CV error <b>最小</b> 的模型结构；若两个结构 CV error <b>相近</b>，按 <b>principle of parsimony</b> 选<b>更简单</b>的那个。',
          ],
        },
        {
          kind: 'compare',
          title: 'Principle of Parsimony（简约原则）的方向',
          heads: ['模型', 'CV error 相近时选', '为什么这样更简单'],
          rows: [
            ['回归', '<b>更小</b>的阶数 / 更少的特征', '阶数低、特征少 → 待估参数少、方差小'],
            ['kNN', '<b>更大</b>的 k', '邻域大 → 决策边界更平滑 → 模型更简单'],
            ['SVM', '<b>更小</b>的 C', 'C 是正则化强度的倒数：小 C → 更大 margin → 更简单'],
          ],
        },
        {
          kind: 'trap',
          claim: '两个模型结构给出几乎相同的最小 CV error 时，应选择更复杂的那个，因为拟合更充分。',
          verdict: 'F',
          explain: 'Principle of parsimony（简约原则）：<b>更简单</b>的优先——回归选更小阶数、kNN 选更大 k、SVM 选更小 C。Assignment 1 判断题原考点。',
        },
        {
          kind: 'trap',
          claim: 'CV 的主要目的是降低 training MSE。',
          verdict: 'F',
          explain: 'Assignment 1 判断题原题。CV 的目的是<b>model structure selection</b>（选超参数/模型阶数），用 validation error 近似 test error；它不会直接改善 training MSE，更与降低 training error 无关。',
        },
        {
          kind: 'trap',
          claim: 'LOOCV 是 r-fold CV 在 r 取训练数据点数 N 时的特例。',
          verdict: 'T',
          explain: 'Leave-one-out CV：每次留 1 个样本做验证、N−1 个训练，共 N 轮——正是 r = N 的 r-fold CV。Assignment 1 判断题原题。',
        },
      ],
    },
    {
      id: 'l25-s4',
      title: '评估指标与聚类速览',
      titleEn: 'Evaluation Metrics & Clustering Recap',
      blocks: [
        {
          kind: 'formula',
          tex: 'MSE = \\frac{1}{N}\\sum_i (y_i - \\hat{y}_i)^2, \\qquad R^2 = 1 - \\frac{\\sum_i (y_i - \\hat{y}_i)^2}{\\sum_i (y_i - \\bar{y})^2}',
          explain: '回归评估：MSE 越小越好；R² 越大越好（R² 越接近 1，模型解释方差的比例越高）。注意 test R² 更大 = 更好，不是更差。',
        },
        {
          kind: 'p',
          html: '分类评估：<b>Accuracy</b> = 正确预测数 / 测试总数；<b>Balanced Accuracy</b> 见上式（imbalanced 时用）。Keras 中 <code>model.evaluate(X_test, y_test)</code> 一次返回 test loss 和 test accuracy。',
        },
        {
          kind: 'steps',
          title: 'K-means 六步（期末手算题模板）',
          items: [
            '给定 K；随机选 K 个点作初始 centroids；',
            '算所有点到各 centroid 的距离；',
            '把每个点分给最近的 centroid；',
            '每个 cluster 取均值得到新 centroid；',
            '重复"分配—更新"直到 centroid 不再移动。',
          ],
        },
        {
          kind: 'p',
          html: '<b>Rand index</b> = (SS + DD) / C(N,2)：SS = 两种划分中<b>同簇</b>的样本对数，DD = 两种划分中<b>不同簇</b>的样本对数；取值范围 <b>[0, 1]</b>，越接近 1 两种聚类结果越一致（需 true labels 可用时）。<b>Agglomerative clustering</b>：自下而上，linkage 有 single（最近对）/ complete（最远对）/ average（均值）/ centroid（质心距）；dendrogram 的 <b>branch length = d(a,b)/2</b>，在想要的高度切一刀得到聚类个数。',
        },
        {
          kind: 'trap',
          claim: 'Rand index 的取值范围是 [−1, 1]。',
          verdict: 'F',
          explain: 'Rand index = (SS+DD)/全部样本对数，分子分母皆非负，取值范围是 <b>[0, 1]</b>。Assignment 3 判断题原题。注意区分：有些别的聚类指标（如 adjusted Rand index）可以为负，但课程讲的 Rand index 不行。',
        },
        {
          kind: 'trap',
          claim: 'K-means 中聚类个数 K 可以用 cross-validation 或 elbow method 确定。',
          verdict: 'F',
          explain: '两半都要拆开：K 可以用 <b>elbow method</b>（WCSS 拐点）确定——这句是对的；但<b>不能用 cross-validation</b>——聚类没有标签，K-means 的"预测"不是监督学习意义下的泛化，CV 无的放矢。Assignment 3 判断题原题（原句两条并列，全句判 F）。',
        },
        {
          kind: 'trap',
          claim: 'Dendrogram 中连接两个 cluster 的分支长度（branch length）是 d(a,b)/2，是簇间距离的度量。',
          verdict: 'T',
          explain: 'Assignment 3 判断题原题。两个子簇 a、b 合并到节点 z 时，两段分支各长 d(a,b)/2；切得越高，簇间距离越大。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'supervised learning 流程的四个阶段按顺序？', type: 'sa', answer: 'Data preprocessing → model structure & parameter estimation → model structure selection（r-fold CV + parsimony）→ prediction & model evaluation。' },
            { q: '回归中 test R² 越大代表模型越差。', type: 'tf', answer: 'F', explain: 'R² 越大越好（最大为 1）；MSE 才是越小越好。Assignment 1 判断题原题。' },
            { q: 'r-fold CV error 相近的两个模型阶数 m₁ < m₂，按 parsimony 应选？', type: 'mcq', options: ['(a) m₂，拟合更充分', '(b) m₁，更简单的模型', '(c) 随机选一个', '(d) 重跑 CV 直到差距明显'], answer: '(b)', explain: '简约原则：CV error 几乎相同时选更小（更简单）的模型阶数。' },
          ],
        },
      ],
    },
  ],
};

export default l25;
