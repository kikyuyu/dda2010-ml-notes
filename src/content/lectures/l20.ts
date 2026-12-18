import type { Lecture } from '../types';

const l20: Lecture = {
  id: 'l20',
  num: 20,
  titleEn: 'Artificial Neural Networks I: Motivation & Artificial Neurons',
  titleZh: '人工神经网络 I：动机与人工神经元',
  sections: [
    {
      id: 'l20-s1',
      title: '为什么需要 ANN',
      titleEn: 'Motivation of ANN',
      blocks: [
        {
          kind: 'p',
          html: '传统机器学习（回归、kNN、SVM、决策树）解决了很多问题，但有三类场景力不从心，这正是 <b>Artificial Neural Network (ANN)</b> 的动机（Assignment 4 选择题原题考点）：',
        },
        {
          kind: 'list',
          items: [
            '<b>问题太复杂</b>：一些任务对传统 ML 算法过于复杂，需要更灵活的模型去逼近复杂的输入-输出关系；',
            '<b>特征提取困难</b>：从 high-dimensional 或 unstructured data（图像、文本、语音）中提取 informative features 很难，希望模型<b>自己学特征</b>；',
            '<b>大数据 + GPU</b>：big data 与复杂模型需要大量并行计算，ANN 的计算模式可以高效地跑在 GPU 上。',
          ],
        },
        {
          kind: 'term',
          en: 'too many redundant features',
          zh: '冗余特征太多',
          note: '注意：这是 <b>dimensionality reduction 的动机</b>，<b>不是</b> ANN 的动机——选择题陷阱。',
        },
        {
          kind: 'term',
          en: 'Soma / Dendrites / Axon / Synapse / Plasticity',
          zh: '胞体 / 树突 / 轴突 / 突触 / 可塑性',
          note: '生物神经元术语：树突接收信号，胞体整合，轴突输出；突触连接的强度可调节（可塑性），这正是"权重可学习"的生物学类比。',
        },
        {
          kind: 'trap',
          claim: 'ANN 的动机之一是从高维或非结构化数据中提取 informative features 很困难，需要模型自动完成特征提取。',
          verdict: 'T',
          explain: '三大动机之一：复杂问题、自动特征提取、big data + GPU。注意区分：feature selection（如 LASSO）和 dimensionality reduction（如 PCA）是解决"冗余特征"的另一条路线，不是 ANN 的主要动机。',
        },
      ],
    },
    {
      id: 'l20-s2',
      title: '人工神经元与激活函数',
      titleEn: 'Artificial Neuron & Activation Functions',
      blocks: [
        {
          kind: 'p',
          html: '<b>人工神经元（artificial neuron）</b>的 operating body 对输入做<b>线性组合再加 bias</b>，然后经激活函数 f 输出：',
        },
        {
          kind: 'formula',
          tex: 'z = \\sum_{j} w_j x_j + b, \\qquad y = f(z)',
          explain: 'w_j 是权重（weights），b 是偏置（bias），f 是激活函数（activation function）。"线性组合 + bias" 是神经元的标准定义，判断题常直接考这句话本身。',
        },
        {
          kind: 'figure',
          src: 'nn_activations.png',
          title: '六种激活函数曲线',
          caption: 'Linear、Hard Threshold (Step)、Sigmoid、ReLU、Soft ReLU (Softplus)、Tanh 的形状与用途一览。',
          guide: '读图记忆：linear 无界（回归输出层）；hard threshold 是 0/1 跳变（perceptron）；sigmoid 平滑压到 (0,1)（二分类概率输出）；ReLU 负半轴为 0（隐层最常用）；soft ReLU 是 ReLU 的光滑版；tanh 压到 (−1,1)（RNN 隐状态用）。',
        },
        {
          kind: 'table',
          title: '激活函数速查',
          header: ['激活函数', '表达式', '输出范围 / 用途'],
          rows: [
            ['Linear', 'f(z) = z', '(−∞,∞)；<b>回归</b>输出层'],
            ['Hard Threshold (Step)', '0 if z<0 else 1', '{0,1}；perceptron'],
            ['Sigmoid', '1/(1+e^(−z))', '<b>(0,1)</b>；binary 分类输出层（概率）'],
            ['ReLU', 'max(0, z)', '[0,∞)；<b>隐层</b>最常用'],
            ['Soft ReLU (Softplus)', 'ln(1+e^z)', 'ReLU 的光滑版本'],
            ['Tanh', '(e^z−e^(−z))/(e^z+e^(−z))', '<b>(−1,1)</b>；RNN 隐状态'],
          ],
        },
        {
          kind: 'trap',
          claim: 'The output of the sigmoid function is either 0 or 1.',
          verdict: 'F',
          explain: 'sigmoid 输出是 <b>(0,1) 之间的连续值</b>（可解释为概率），只是趋于 0 或 1；输出恰好 0/1 的是 hard threshold（step）函数。Assignment 2 判断题原题。',
        },
        {
          kind: 'trap',
          claim: 'tanh 的输出范围是 (0,1)。',
          verdict: 'F',
          explain: 'tanh 输出范围是 <b>(−1, 1)</b>；输出 (0,1) 的是 sigmoid。两者都是 S 形饱和函数，但范围不同，选择题高频。',
        },
        {
          kind: 'trap',
          claim: '人工神经元的 operating body 通过把输入做线性组合再加上 bias 来产生输出。',
          verdict: 'T',
          explain: 'Assignment 4 判断题原题：z = Σw_jx_j + b，再接激活函数。注意是"线性组合 + bias"，不是"非线性组合"。',
        },
      ],
    },
    {
      id: 'l20-s3',
      title: '网络架构：FNN / RNN / Transformer 与 Perceptron 的表达能力',
      titleEn: 'Network Architectures & the Power of Perceptron',
      blocks: [
        {
          kind: 'compare',
          title: '三种网络架构',
          heads: ['架构', '信息流', '典型用途'],
          rows: [
            ['<b>Feedforward Neural Network (FNN)</b>', '单向：input → output，无环无回路', 'MLP、CNN 都属于 FNN'],
            ['<b>Recurrent Neural Network (RNN)</b>', '有回路：隐状态反馈到下一时刻', 'sequential data（文本、时间序列）'],
            ['<b>Transformer</b>', 'attention 机制，并行处理序列', '大语言模型（本课程不要求细节）'],
          ],
        },
        {
          kind: 'p',
          html: '<b>单层 perceptron 能做什么？</b>单个神经元（含 step 激活）可以实现逻辑 <b>AND、OR、NOT</b>——它们都是 linearly separable 的；但 <b>XOR 不行</b>，因为 XOR 不是线性可分的。这正是引入多层网络（MLP）的动机。',
        },
        {
          kind: 'figure',
          src: 'nn_xor.png',
          title: 'AND / OR 线性可分，XOR 不可分',
          caption: '左、中：一条直线即可分开 AND、OR 的真值表点；右：XOR 中同类点呈对角分布，任何单条直线都会分错。',
          guide: '看图题关键：XOR 的 output-1 两点 (0,1) 和 (1,0) 位于对角线两端，output-0 两点在另一条对角线上——两条对角线之间不存在分隔直线。考试让你"画出 perceptron 不能解决的问题"，答案就是 XOR。',
        },
        {
          kind: 'p',
          html: '<b>MLP 如何解决 XOR？</b>隐层先把输入变换到新的特征空间（如 h₁ = OR，h₂ = AND），输出层再在新空间里线性分开——多层结构赋予了网络<b>非线性</b>表达能力。',
        },
        {
          kind: 'figure',
          src: 'nn_mlp_structure.png',
          title: 'MLP 的结构约束',
          caption: 'MLP 中神经元只与相邻层的神经元全连接；同一层内、非相邻层之间没有连接。',
          guide: 'MLP 的两条结构铁律：①层间 dense（全连接）；②无 same-layer 连接、无 skip（跳跃）连接。"MLP 里同层神经元互相连接"是典型错误说法。',
        },
        {
          kind: 'trap',
          claim: 'Perceptron 可以解决 XOR 问题。',
          verdict: 'F',
          explain: '单层 perceptron 只能解决 linearly separable 问题；XOR 线性不可分。需要至少一个隐层的 MLP（或 XOR = (x₁ OR x₂) AND NOT(x₁ AND x₂) 的组合）才能解决。',
        },
        {
          kind: 'trap',
          claim: 'MLP 中同一层的神经元之间存在连接，以交换信息。',
          verdict: 'F',
          explain: 'MLP 只有<b>相邻层之间</b>的全连接，同一层（same-layer）之间没有连接，也没有跨层跳跃（skip）连接。',
        },
        {
          kind: 'trap',
          claim: 'MLP 属于 feedforward neural network，信息从输入节点到输出节点单向流动，没有 cycles 或 loops。',
          verdict: 'T',
          explain: 'Assignment 4 选择题原选项。FNN 的定义特征：无环、单向；RNN 才有循环回路。',
        },
      ],
    },
    {
      id: 'l20-s4',
      title: '前向传播数值计算',
      titleEn: 'Forward Propagation by Hand',
      blocks: [
        {
          kind: 'p',
          html: '考试可能给一个小网络让你手算输出（Assignment 4 常规题原题）：设 b = −5，w₁ = 2，w₂ = −1，w₃ = 3，输入 x₁ = 3、x₂ = 2、x₃ = 4。',
        },
        {
          kind: 'formula',
          tex: 'z = 2\\times 3 + (-1)\\times 2 + 3\\times 4 - 5 = 11',
          explain: '先算线性组合 z = Σw_jx_j + b = 6 − 2 + 12 − 5 = 11。再代入激活函数：hard threshold（step）→ z>0 输出 <b>1</b>；ReLU → max(0, z) = <b>11</b>。同一个 z，激活函数不同输出完全不同。',
        },
        {
          kind: 'trap',
          claim: '上例中若激活函数换成 sigmoid，输出恰好等于 1。',
          verdict: 'F',
          explain: 'sigmoid(11) = 1/(1+e^(−11)) ≈ 0.99999…，无限接近 1 但<b>永远不等于 1</b>（也不会等于 0）——这是 sigmoid 与 step 函数的本质区别，也是"sigmoid 输出是 0 或 1"为假的另一种表述。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'ReLU 的表达式与输出范围？', type: 'sa', answer: 'f(z) = max(0, z)，输出范围 [0, ∞)；是隐层最常用的激活函数。' },
            { q: 'MLP 可以处理 sequential data，这是它相比传统 ML 的优势。', type: 'tf', answer: 'F', explain: '处理序列数据是 RNN 的特长；普通 MLP 的输入顺序打乱后输出不变，无法利用 sequential relationship（Assignment 4 选择题原选项）。' },
            { q: 'sigmoid 与 tanh 的输出范围分别是？', type: 'sa', answer: 'sigmoid: (0, 1)；tanh: (−1, 1)。' },
          ],
        },
      ],
    },
  ],
};

export default l20;
