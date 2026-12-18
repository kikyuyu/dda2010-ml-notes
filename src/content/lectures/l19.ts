import type { Lecture } from '../types';

const l19: Lecture = {
  id: 'l19',
  num: 19,
  titleEn: 'PCA: Choosing the Number of Components & Kernel PCA',
  titleZh: 'PCA：主成分个数选择与 Kernel PCA',
  sections: [
    {
      id: 'l19-s1',
      title: '主成分个数 m 的选择',
      titleEn: 'Choosing the Number of Principal Components',
      blocks: [
        {
          kind: 'p',
          html: 'Lecture 18 解决了"怎么找主成分"，本讲解决"留几个"。两种互补的方法：<b>elbow method</b>（肘部法）和 <b>threshold method</b>（阈值法）。两者都基于 <code>explained_variance_ratio_</code> —— 每个主成分解释的方差比例。',
        },
        {
          kind: 'steps',
          title: 'Elbow Method',
          items: [
            '画出 variance ratio（每个 PC 的解释方差比例）随主成分个数变化的曲线；',
            '曲线通常快速下降然后趋于平缓；',
            '选择曲线的 <b>"elbow point"（肘部拐点）</b> 作为保留的主成分个数。',
          ],
        },
        {
          kind: 'steps',
          title: 'Threshold Method（阈值法）',
          items: [
            '计算累计解释方差比例 cumulative variance ratio：Σᵢ pᵢ；',
            '给定一个阈值，例如 <b>0.95（95%）</b>；',
            '选择使累计方差比例 <b>首次超过阈值</b> 的最小个数作为主成分个数。',
          ],
        },
        {
          kind: 'formula',
          tex: '\\sum_{i=1}^{m} p_i \\ge 0.95 \\quad (p_i = \\text{explained variance ratio of PC } i)',
          explain: 'p_i 是第 i 个主成分的 explained variance ratio（所有 p_i 之和恒为 1）。threshold method 就是找满足累计 ≥ 95% 的最小 m。',
        },
        {
          kind: 'figure',
          src: 'pca_scree.png',
          title: 'Scree plot 与累计方差曲线',
          caption: '左：每个主成分的解释方差比例（scree plot），拐肘处即 elbow；右：累计解释方差，95% 阈值线与曲线的交点给出主成分个数。',
          guide: '考试读图题：左图找"由陡变平"的拐点（elbow）；右图找水平虚线（95%）与曲线相交处的横坐标。注意 elbow 给出的个数通常<b>小于等于</b>阈值法给出的个数（阈值法更"保信息"，elbow 更"压缩"）。',
        },
        {
          kind: 'compare',
          title: 'explained_variance_ vs explained_variance_ratio_',
          heads: ['属性', '含义', '特点'],
          rows: [
            ['<code>explained_variance_</code>', '每个主成分解释的方差量（绝对值）', '数值大小依赖于特征尺度，标准化前/后数值不同'],
            ['<code>explained_variance_ratio_</code>', '每个主成分解释的方差<b>比例</b>', '全部加起来恒等于 <b>1</b>，与尺度无关，选 m 时用它'],
          ],
        },
        {
          kind: 'trap',
          claim: 'Elbow method 是画累计方差比例曲线并选拐点。',
          verdict: 'F',
          explain: 'Elbow method 画的是<b>单个</b>主成分的 variance ratio 随个数变化的曲线并找 elbow point；画<b>累计</b>方差比例曲线、超过阈值（如 95%）选个数的是 <b>threshold method</b>。两者常一起考，务必区分。',
        },
        {
          kind: 'trap',
          claim: 'PCA 中应保留足够多的主成分使累计 explained variance ratio 达到 100%。',
          verdict: 'F',
          explain: '通常用阈值如 <b>95%</b>（也可 90%/99%），不需要 100%——最后几个主成分解释的方差极小（基本是噪声），保留它们违背降维初衷。',
        },
      ],
    },
    {
      id: 'l19-s2',
      title: '案例：Breast Cancer 与 SMS Spam',
      titleEn: 'Case Studies: Breast Cancer & SMS Spam',
      blocks: [
        {
          kind: 'p',
          html: '<b>Breast Cancer dataset</b>（30 个特征）：elbow method 选出 <b>7</b> 个主成分；用这 7 个新特征做分类，balanced accuracy = <b>0.981</b>。threshold method（95%）选出 <b>10</b> 个主成分，balanced accuracy 同样是 <b>0.981</b>。两种方法效果相当，但 elbow 更简洁。',
        },
        {
          kind: 'p',
          html: '<b>SMS Spam dataset</b>（文本数据，经 vectorization 后特征数巨大且高度稀疏）：95% 阈值指示需要保留多达 <b>2500</b> 个主成分。这说明 PCA 的效果与数据结构强相关——特征冗余度高（如 breast cancer 的 30 个特征）时压缩惊人；本身接近正交稀疏的文本数据则压缩有限。',
        },
        {
          kind: 'trap',
          claim: '主成分个数越少，基于 PCA 新特征的分类效果一定越差。',
          verdict: 'F',
          explain: '不一定：去掉的主成分往往只含噪声。Breast Cancer 例中 7 个主成分（elbow）与 10 个主成分（95% 阈值）的 balanced accuracy 都是 0.981——合理降维可以<b>去噪</b>，效果不降反升。',
        },
        {
          kind: 'trap',
          claim: 'PCA 选出的新特征可以直接用于 classification / clustering 等下游任务。',
          verdict: 'T',
          explain: 'PCA 属于 <b>data preprocessing</b>（unsupervised 的 feature extraction），本身不预测标签；它输出的新特征是普通数值特征，可以接任何分类/聚类算法。这也解释了为什么 PCA 常放在 pipeline 最前面。',
        },
      ],
    },
    {
      id: 'l19-s3',
      title: 'Kernel PCA',
      titleEn: 'Kernel PCA',
      blocks: [
        {
          kind: 'p',
          html: '<b>动机</b>：普通 PCA 是 <b>线性</b>降维——投影方向是原始特征的线性组合。若数据在高维空间中才线性可分（与 kernel SVM 的动机完全一致），就先用 <b>kernel trick</b> 把数据隐式映射到高维 feature space，再做<b>线性 PCA</b>，即 <b>Kernel PCA</b>。它是一种 <b>nonlinear dimensionality reduction</b> 方法。',
        },
        {
          kind: 'steps',
          title: 'Kernel PCA 的基本思想',
          items: [
            '通过核函数 k(x, x′) 隐式计算高维空间中的内积，无需显式构造映射 φ(x)；',
            '在变换后的高维 feature space 中执行线性 PCA；',
            '得到的主成分是<b>非线性</b>变换的结果（不再是原始特征的线性组合）。',
          ],
        },
        {
          kind: 'table',
          title: '三种常用核（与 kernel SVM 完全对应）',
          header: ['核', '公式', '超参数及作用'],
          rows: [
            ['linear', 'k(x,x′) = x·x′', '无超参；<b>linear kernel PCA 就退化为普通 PCA</b>'],
            ['poly（多项式）', 'k(x,x′) = (γx·x′ + r)^d', 'γ、r、d 控制非线性程度'],
            ['rbf（径向基）', 'k(x,x′) = exp(−γ‖x−x′‖²)', 'γ 越大，单点影响范围越小、边界越复杂'],
          ],
        },
        {
          kind: 'figure',
          src: 'pca_kernel.png',
          title: 'Kernel PCA 把线性不可分的环状数据展开',
          caption: '同心圆数据（线性不可分）经 rbf kernel PCA 后，在新空间中可以用一条直线分开。',
          guide: '读图要点：左图同心圆数据任何直线都分不开；右图 kernel PCA 之后两类变成"上下分开"，线性方法即可处理。这正是"kernel trick → 高维线性化"思想的降维版本。',
        },
        {
          kind: 'trap',
          claim: 'Kernel PCA 就是先对数据集做 PCA，再用 kernel trick 做非线性变换。',
          verdict: 'F',
          explain: '顺序正好相反：kernel PCA 是<b>先</b>用 kernel trick 把数据隐式映射到高维 feature space，<b>再</b>在高维空间里做（线性）PCA。若先 PCA 再变换，那只是"线性降维 + 后处理"，不是 kernel PCA。',
        },
        {
          kind: 'trap',
          claim: '对线性不可分数据，先用 rbf kernel PCA 降维再接 linear SVM，效果可以非常接近直接用 rbf kernel SVM。',
          verdict: 'T',
          explain: 'Assignment 3 判断题原题。两者都依赖同一个"rbf 核把数据高维线性化"的机制：kernel SVM 在高维空间找超平面，kernel PCA + linear SVM 先显式降维再线性分类，性能常常接近。',
        },
        {
          kind: 'trap',
          claim: '核函数的超参数（如 rbf 的 γ、poly 的 d）对 kernel PCA 的主成分没有影响。',
          verdict: 'F',
          explain: '超参数直接改变隐式高维空间的度量结构，从而显著改变主成分。γ、d、r 都是 kernel PCA 的 model complexity 控制旋钮。',
        },
      ],
    },
    {
      id: 'l19-s4',
      title: 'PCA 优缺点总结',
      titleEn: 'Pros and Cons of PCA',
      blocks: [
        {
          kind: 'compare',
          title: 'PCA / Kernel PCA 的优点与局限',
          heads: ['方面', '优点 ✔', '局限 ✗'],
          rows: [
            ['计算', '大幅压缩特征数，降低计算与存储负担', '需要 SVD/特征分解，特征极多时本身也有开销'],
            ['去噪', '丢掉小方差方向可同时去噪', '可能把含有判别信息的"小方差方向"也丢掉'],
            ['可解释性', '新特征正交、无冗余', '主成分是线性（或核）组合，物理含义变模糊'],
            ['适用性', 'unsupervised，不需要标签，可做预处理', '线性 PCA 无法处理线性不可分结构（需 kernel PCA）'],
          ],
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'Threshold method 中常用的累计方差比例阈值是多少？', type: 'sa', answer: '0.95（95%），选择使累计 explained variance ratio ≥ 95% 的最小主成分个数。' },
            { q: 'kernel PCA 中 linear kernel 等价于普通 PCA。', type: 'tf', answer: 'T', explain: 'linear kernel k(x,x′)=x·x′ 不做任何非线性提升，kernel PCA 退化为线性 PCA。' },
            { q: 'elbow method 与 threshold method 一般给出相同的主成分个数。', type: 'tf', answer: 'F', explain: '两者出发点不同（拐点 vs 累计方差阈值），给出的个数可以不同；如 Breast Cancer 例中 elbow 给 7 个、95% 阈值给 10 个，分类效果却相同（0.981）。' },
          ],
        },
      ],
    },
  ],
};

export default l19;
