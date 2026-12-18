import type { Lecture } from '../types';

const l24: Lecture = {
  id: 'l24',
  num: 24,
  titleEn: 'RNN Applications: Text Classification & Word Embedding',
  titleZh: 'RNN 应用：文本分类与词嵌入',
  sections: [
    {
      id: 'l24-s1',
      title: '从 TF-IDF 到 Word Embedding',
      titleEn: 'From TF-IDF to Word Embedding',
      blocks: [
        {
          kind: 'p',
          html: '文本进入神经网络前必须变成数值向量。回顾传统路线：<b>text vectorization</b>（one-hot / count）→ <b>TF-IDF</b>。TF-IDF 有两个本质缺点：① 每个词是一个独立维度，向量极高维且稀疏；② 只统计词频，<b>完全不含语义</b>（cat 与 dog 的向量正交，毫无相似性），也<b>不含词序</b>信息。',
        },
        {
          kind: 'p',
          html: '<b>Word Embedding（词嵌入）</b>：维护一个 <b>embedding matrix E</b>（V×D：词表大小 V 行、每个词 D 维，如 10000×16），把词的整数编号查表换成一个 <b>dense 低维向量</b>。E 作为可训练参数<b>随网络一起训练</b>——训练完成后，语义相近的词（cat/dog/kitten）在向量空间中<b>距离相近</b>。',
        },
        {
          kind: 'figure',
          src: 'rnn_embedding.png',
          title: 'Embedding matrix 与语义相近的词',
          caption: '左：V×D 的 embedding matrix（可训练参数）；右：训练后语义相近的词在向量空间中聚在一起。',
          guide: '读图要点：embedding 是<b>学习出来的特征表示</b>（feature extraction），不是人工规则；维度 D 是超参数（如 16、32、100）。它解决了 TF-IDF"无语义、维度爆炸"的两大痛点。',
        },
        {
          kind: 'trap',
          claim: 'Embedding matrix 在训练前由人工根据词义设定好，训练中保持不变。',
          verdict: 'F',
          explain: 'E 是网络的<b>可训练参数</b>，初始化（如随机）后随反向传播一起更新；训练结束后才涌现"相似词语义相近"的性质。把它当固定词表是常见错误。',
        },
        {
          kind: 'trap',
          claim: 'TF-IDF 向量可以很好地表示词语之间的语义相似性。',
          verdict: 'F',
          explain: 'TF-IDF 里每个词一个维度，两个不同词的向量内积为 0——没有任何语义信息；词序也丢失。这正是需要 word embedding 的原因。',
        },
        {
          kind: 'trap',
          claim: 'Embedding 属于 feature extraction（特征提取），而不是 feature selection（特征选择）。',
          verdict: 'T',
          explain: 'embedding 通过<b>学习组合</b>把词映射成全新的低维向量（构造新特征）；feature selection 是<b>从原有特征中挑选子集</b>（如 LASSO 把系数压成 0）。PCA、kernel PCA、embedding 都是 extraction。',
        },
      ],
    },
    {
      id: 'l24-s2',
      title: '案例：IMDB 与 20 Newsgroups',
      titleEn: 'Case Studies: IMDB & 20 Newsgroups',
      blocks: [
        {
          kind: 'p',
          html: '<b>IMDB 电影评论情感分类</b>（影评 → 正面/负面）：三种 recurrent layer 同台对比——<code>Embedding(vocab_size, 16)</code> 后分别接 SimpleRNN / LSTM / GRU（units=32，30 epochs）：',
        },
        {
          kind: 'figure',
          src: 'rnn_imdb_compare.png',
          title: '同一任务，不同 recurrent 单元',
          caption: 'IMDB：SimpleRNN 0.7755 → LSTM 0.8748 → GRU 0.8588；20 Newsgroups：kNN (TF-IDF) 0.8271 反而高于 LSTM 0.8071。',
          guide: 'IMDB 图的读法：LSTM 比 SimpleRNN 高 ~10 个百分点——vanilla RNN 的 short-term memory 劣势在真实长文本上暴露无遗；GRU 用更少参数达到接近 LSTM 的效果。Newsgroups 图是"没有免费午餐"的例证：简单模型（kNN+TF-IDF）在小/中规模数据上也能赢深度模型。',
        },
        {
          kind: 'p',
          html: '<b>20 Newsgroups 新闻分类</b>（20 类）：LSTM 的 test accuracy 为 <b>0.8071</b>，而传统的 <b>kNN（TF-IDF 特征）达到 0.8271</b>——更复杂的模型不保证赢！数据规模、任务性质匹配才决定胜负（呼应 No Free Lunch）。',
        },
        {
          kind: 'trap',
          claim: '在文本分类任务上，LSTM 的 test accuracy 总是高于传统方法（如 kNN + TF-IDF）。',
          verdict: 'F',
          explain: '20 Newsgroups 反例：kNN (TF-IDF) 0.8271 > LSTM 0.8071。ANN 的优势体现在数据量大、结构复杂（图像、长文本）时；中小规模、特征工程到位的任务，传统方法可能更强。',
        },
        {
          kind: 'trap',
          claim: 'IMDB 实验中，GRU 的参数比 LSTM 少，但 test accuracy 反而更高。',
          verdict: 'F',
          explain: 'IMDB 结果：LSTM 0.8748 > GRU 0.8588 > SimpleRNN 0.7755。GRU 参数少、接近 LSTM，但<b>并未超过</b> LSTM。"更少参数 + 更好效果"是过度脑补。',
        },
      ],
    },
    {
      id: 'l24-s3',
      title: 'ANN 全景总结',
      titleEn: 'The Big Picture of ANN',
      blocks: [
        {
          kind: 'p',
          html: '<b>Universal Approximation Theorem（万能近似定理）</b>：一个具有足够神经元的单隐层前馈网络，可以以任意精度逼近任意连续函数——这解释了 MLP 为什么如此灵活，也是"MLP 能逼近任意非线性函数到期望精度"的出处（选择题常考"优势"项）。',
        },
        {
          kind: 'compare',
          title: 'ANN 家族速览',
          heads: ['网络', '提取什么特征', '典型数据'],
          rows: [
            ['<b>MLP (Dense layers)</b>', 'high-level features，组合特征做决策（放网络末端）', '表格数据、向量'],
            ['<b>CNN</b>', '<b>spatial features</b>（图像/特征图的局部模式）', '图像'],
            ['<b>RNN (SimpleRNN/LSTM/GRU)</b>', '<b>sequential features</b>（序列中的时序依赖）', '文本、时间序列'],
          ],
        },
        {
          kind: 'table',
          title: 'ANN 的参数 θ 与模型复杂度控制（期末速查）',
          header: ['要素', '内容'],
          rows: [
            ['参数 θ', '所有神经元的 <b>weights 和 biases</b>（CNN 含 filter 权重；NLP 模型还含 <b>embedding matrix</b>）'],
            ['复杂度控制', '神经元个数、convolutional filter 的大小与个数、hidden state 的维度（units）'],
            ['训练', '最小化 loss function（binary / categorical cross-entropy、MSE），梯度下降迭代'],
          ],
        },
        {
          kind: 'p',
          html: '<b>RNN + MLP 的组合范式</b>：recurrent layer 把整条序列压缩成一个特征向量（extract sequential features），再交给 Dense + softmax 分类——多层/多种结构的网络可以按需自由组合。',
        },
        {
          kind: 'trap',
          claim: '在 ANN 中，输出层神经元的个数 K 与任务无关，可以随意设置。',
          verdict: 'F',
          explain: '输出层神经元个数 = 任务输出维度：回归通常 1 个；K 类分类 = K 个，且 K=2 用 sigmoid、K>2 用 softmax。输出层结构由任务类型唯一决定。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'IMDB 情感分类实验中，SimpleRNN / LSTM / GRU 的 test accuracy 排序？', type: 'sa', answer: 'LSTM (0.8748) > GRU (0.8588) > SimpleRNN (0.7755)。' },
            { q: 'embedding matrix 的维度是 V×D，其中 V 和 D 各指什么？', type: 'sa', answer: 'V = 词表大小（vocabulary size），D = 每个词向量的维度（embedding dimension，超参数）。' },
            { q: 'Universal approximation theorem 说明单隐层前馈网络可以逼近任意函数，因此隐层越多越好。', type: 'tf', answer: 'F', explain: '定理只说明"足够多神经元可以逼近"，隐层过多会带来 overfitting、计算开销和训练困难；结构选择要配合任务与数据规模。' },
          ],
        },
      ],
    },
  ],
};

export default l24;
