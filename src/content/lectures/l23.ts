import type { Lecture } from '../types';

const l23: Lecture = {
  id: 'l23',
  num: 23,
  titleEn: 'Recurrent Neural Networks (RNN) & Sequential Data',
  titleZh: '循环神经网络（RNN）与序列数据',
  sections: [
    {
      id: 'l23-s1',
      title: '序列数据与 FNN 的局限',
      titleEn: 'Sequential Data & the Limitation of FNN',
      blocks: [
        {
          kind: 'p',
          html: '<b>Sequential data（序列数据）</b>：样本之间存在<b>顺序依赖</b>的数据——一句话的词序、一段文本的句子顺序、时间序列的先后。模型要理解序列，必须利用"谁在谁前面"这个信息。',
        },
        {
          kind: 'p',
          html: '<b>FNN 的根本局限</b>：普通前馈网络（MLP/CNN）把输入当作一个无序集合——把序列的输入顺序<b>打乱（shuffle）</b>，FNN 的输出<b>完全不变</b>。也就是说 FNN 没有任何机制感知 sequential relationship。',
        },
        {
          kind: 'term',
          en: 'the order of the sequence matters',
          zh: '顺序至关重要',
          note: '判断"是否该用 RNN"的标准：如果打乱输入顺序会改变任务结果（文本情感、语音、股价），就是 sequential data，FNN 不够。',
        },
        {
          kind: 'trap',
          claim: 'FNN 可以用于序列数据，因为只要把序列元素作为多个输入特征即可。',
          verdict: 'F',
          explain: '把词当特征只是"并列输入"，FNN 依旧对顺序无感（shuffle 后输出不变）。序列数据需要能传递"记忆"的模型——RNN。',
        },
        {
          kind: 'trap',
          claim: '一段文本中句子的顺序被打乱后，基于 FNN 的情感分类结果通常保持不变。',
          verdict: 'T',
          explain: '这是 FNN 局限性的另一面（也是判断题爱考的"真"表述）：FNN 看不到顺序，所以打乱句序不改变其预测——恰恰说明 FNN 没真正理解文本。',
        },
      ],
    },
    {
      id: 'l23-s2',
      title: 'RNN 结构：带记忆的隐状态',
      titleEn: 'RNN Structure: Hidden State as Memory',
      blocks: [
        {
          kind: 'formula',
          tex: 'h_t = f_\\theta(h_{t-1}, x_t), \\qquad h_{-1} = 0, \\qquad y_t = h_t',
          explain: 't 时刻的隐状态（hidden state）h_t 由上一时刻隐状态 h_{t-1} 和当前输入 x_t 共同决定；初始 h_{-1} = 0。h_t 既作为输出 y_t，又传给下一时刻——这就是"循环"。同一个 f_θ 在每个时间步<b>共享参数</b>。',
        },
        {
          kind: 'figure',
          src: 'rnn_unfolded.png',
          title: 'RNN 按时间展开',
          caption: '同一网络在 t=0..4 各时刻复用：x_t 从下方输入，h_t 向右传递，y_t 从上方输出；金色箭头是隐状态的"记忆传递"。',
          guide: '读图三要素：① x_t → h_t → y_t 的纵向流；② h_{t−1} → h_t 的横向金色流（记忆）；③ 所有时刻共享同一组权重。画 RNN 展开图时这三条都要画出来。',
        },
        {
          kind: 'term',
          en: 'hidden state = memory',
          zh: '隐状态 = 记忆',
          note: 'h_t 汇总了 x_0 到 x_t 的全部历史信息，因此说 RNN "可以保留随时间变化的信息（retain information over time）"是对的（Assignment 4 判断题 T）。',
        },
        {
          kind: 'p',
          html: '<b>vanilla RNN 的计算</b>：',
        },
        {
          kind: 'formula',
          tex: 'h_t = \\tanh\\big(W_{xh} x_t + W_{hh} h_{t-1} + b\\big)',
          explain: '输入到隐状态的权重 W_xh、隐状态到隐状态的权重 W_hh、偏置 b。激活函数用 tanh（输出 (−1,1)）而<b>不是</b> linear：纯线性递推会让 h 反复乘矩阵后数值爆炸（blow up）。',
        },
        {
          kind: 'trap',
          claim: 'RNN 中相邻两个时刻隐状态之间的关系可以是线性的（即直接 h_t = W·h_{t−1} 不加非线性激活）。',
          verdict: 'F',
          explain: 'vanilla RNN 隐状态间必须有 tanh 非线性。线性递推等价于反复乘同一个矩阵，特征值大于 1 时 h 会指数爆炸，小于 1 时梯度又指数消失——都不稳定。',
        },
        {
          kind: 'trap',
          claim: 'vanilla RNN 隐状态之间选用的激活函数是 tangent function "tan"。',
          verdict: 'F',
          explain: '是 <b>tanh</b>（双曲正切），不是 tan（正切）。tan 在 π/2 处无界发散，完全不能用于递推。Assignment 4 选择题干扰项原样。',
        },
        {
          kind: 'trap',
          claim: 'RNN 在每个时间步使用不同的权重矩阵。',
          verdict: 'F',
          explain: 'RNN 的精髓是<b>参数共享</b>：W_xh、W_hh、b 在所有时间步是同一组，只是在展开图上"画了好几份"。',
        },
      ],
    },
    {
      id: 'l23-s3',
      title: 'Vanishing Gradient 与 LSTM / GRU',
      titleEn: 'Vanishing Gradient, LSTM & GRU',
      blocks: [
        {
          kind: 'p',
          html: '<b>Vanishing gradient（梯度消失）</b>：训练 RNN 用 backpropagation through time（BPTT），t 时刻的梯度要一路乘 W_hh·tanh′(·) 传回 t−k 时刻。tanh 一旦进入饱和区（|z| 大），其导数趋近 0——tanh′(3) ≈ <b>0.0099</b>——连乘几十个接近 0 的数，梯度指数级缩小：远处的输入几乎学不到，即 <b>short-term memory</b>。',
        },
        {
          kind: 'figure',
          src: 'rnn_vanishing.png',
          title: 'tanh 饱和导致梯度随时间指数衰减',
          caption: '左：tanh 及其导数；导数最大只有 1，在饱和区趋于 0；右：|tanh′·W|&lt;1 时，k 步前的梯度按指数缩小（对数刻度直线下降）。',
          guide: '考试解释题模板：① tanh′(z) = 1 − tanh²(z) ≤ 1，饱和区 ≈ 0；② 梯度回传 = 大量 tanh′·W 的连乘；③ 连乘因子 &lt;1 → 梯度指数消失 → 模型只能记住短期依赖，长期信息丢失。这就是"short-term memory problem"。',
        },
        {
          kind: 'trap',
          claim: 'Vanilla RNN 克服了 vanishing gradient 问题，可以拥有长期记忆（long-term memory）。',
          verdict: 'F',
          explain: 'Assignment 4 判断题原题，方向正好相反：<b>vanilla RNN 受困于</b>梯度消失 → 只有 short-term memory；克服它要靠 LSTM/GRU 的 cell state 结构。',
        },
        {
          kind: 'p',
          html: '<b>LSTM（Long Short-Term Memory）</b>：引入 <b>cell state C_t</b>（细胞状态）和三个门控：<b>forget gate f_t</b>（决定丢弃多少历史信息）、<b>input gate i_t</b>（决定写入多少新信息）、<b>output gate o_t</b>（决定输出多少）。C_t 的递推<b>不在每步之间经过 tanh</b>，相当于给梯度修了一条"高速公路"，可以跨很多个时间步不衰减地传递。',
        },
        {
          kind: 'p',
          html: '<b>GRU（Gated Recurrent Unit）</b>：LSTM 的精简版，把 forget + input 门合并为 <b>update gate z_t</b>，再加一个 <b>reset gate r_t</b>，<b>去掉了独立的 cell state</b>。结构更简单、<b>参数更少</b>、训练更快，效果常与 LSTM 相当。',
        },
        {
          kind: 'figure',
          src: 'rnn_lstm_gates.png',
          title: 'LSTM 三门结构 vs GRU 两门结构',
          caption: '上方绿色：cell state C_t 的"梯度高速公路"；下方：forget / input / output 三个门（GRU 则只有 update / reset 两个门）。',
          guide: '对比记忆：LSTM = f/i/o 三门 + cell state；GRU = z/r 两门、无 cell state、参数更少。考试选择题"GRU 与 LSTM 的区别"答案：GRU 减少激活函数与参数数量（少了 cell state 和 output gate）。',
        },
        {
          kind: 'trap',
          claim: 'LSTM 通过引入 memory cell（细胞状态），使梯度可以跨许多时间步流动而不消失，从而克服 vanishing gradient。',
          verdict: 'T',
          explain: 'Assignment 4 选择题原题。关键机制：C_t 的加法递推不经过 tanh 压缩，梯度在 C_t 上以接近 1 的因子传播。',
        },
        {
          kind: 'trap',
          claim: 'GRU 比 LSTM 多引入了额外的 memory cell，因此表达能力更强。',
          verdict: 'F',
          explain: '相反：GRU <b>去掉</b>了独立的 cell state（把其功能合并进隐状态），用两个门替代三个门，<b>参数更少</b>。"更强"不成立，"更简单更快、效果相当"才正确。',
        },
        {
          kind: 'trap',
          claim: '增加更多 recurrent hidden layers 可以解决 vanishing gradient 问题。',
          verdict: 'F',
          explain: '加深网络不改变"梯度要连乘 tanh′·W"这一事实，反而可能让梯度消失更严重。解决办法是换单元结构（LSTM/GRU 的 cell state），而不是堆层。',
        },
      ],
    },
    {
      id: 'l23-s4',
      title: 'Keras 中的 RNN 层',
      titleEn: 'Recurrent Layers in Keras',
      blocks: [
        {
          kind: 'table',
          title: '三种 recurrent layer（Sarcasm 数据集课件代码：units = 32, epochs = 30）',
          header: ['Keras 层', '单元类型', '特点'],
          rows: [
            ['<code>SimpleRNN(units=32)</code>', 'vanilla RNN', '最简、参数最少，但梯度消失，只适合很短的记忆'],
            ['<code>LSTM(units=32)</code>', 'LSTM', 'cell state 抗梯度消失，长期记忆最好'],
            ['<code>GRU(units=32)</code>', 'GRU', '参数更少、训练更快，效果常接近 LSTM'],
          ],
        },
        {
          kind: 'p',
          html: '<b>多层 RNN</b>：堆叠 recurrent layer 时，中间层要加 <code>return_sequences=True</code>（把<b>每个时间步</b>的隐状态都传给下一层）；最后一层不加（只输出最后时刻的隐状态，后面接 Dense 做分类）。<b>RNN 的角色</b>：把 sequential data 压缩成特征向量，再接 MLP（Dense + softmax）完成分类——即 recurrent layer 负责 <b>extract sequential features</b>。',
        },
        {
          kind: 'trap',
          claim: '堆叠两个 LSTM 层时，第一层 LSTM 必须设置 return_sequences=True。',
          verdict: 'T',
          explain: '下一层 LSTM 需要的是整个序列（每个时间步的隐状态），所以第一层必须返回序列；只有最末层才返回单个向量给 Dense 层。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'RNN 的"记忆"存在哪里？', type: 'sa', answer: 'hidden state h_t：h_t = f_θ(h_{t−1}, x_t)，h_{−1} = 0。h_t 汇总了过去所有输入的信息，既是输出 y_t 又传给下一时刻。' },
            { q: 'vanilla RNN 隐状态递推公式中的激活函数是？', type: 'mcq', options: ['(a) sigmoid', '(b) ReLU', '(c) tanh', '(d) linear'], answer: '(c)', explain: 'h_t = tanh(W_xh·x_t + W_hh·h_{t−1} + b)。tanh 输出有界 (−1,1)，防止线性递推导致的数值爆炸。' },
            { q: '为什么 vanilla RNN 难以捕捉长期依赖？', type: 'sa', answer: 'vanishing gradient：梯度随时间回传时要反复乘 tanh′(·)·W，tanh 饱和区导数趋 0，连乘后梯度指数衰减，远处时刻几乎收不到学习信号（short-term memory）。' },
          ],
        },
      ],
    },
  ],
};

export default l23;
