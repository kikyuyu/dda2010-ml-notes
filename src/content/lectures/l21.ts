import type { Lecture } from '../types';

const l21: Lecture = {
  id: 'l21',
  num: 21,
  titleEn: 'Artificial Neural Networks II: Training an MLP',
  titleZh: '人工神经网络 II：训练 MLP',
  sections: [
    {
      id: 'l21-s1',
      title: 'MLP 的四大要素与输出层设计',
      titleEn: 'Four Elements of an MLP Model',
      blocks: [
        {
          kind: 'p',
          html: '一个 MLP 模型由四个要素确定：<b>① model structure</b>（层数、每层神经元数、激活函数）、<b>② loss function</b>、<b>③ optimization algorithm</b>、<b>④ evaluation metric</b>。后三者的选择都取决于<b>任务类型</b>。',
        },
        {
          kind: 'table',
          title: '按任务类型选输出层激活函数与损失函数（必考表）',
          header: ['任务', '输出层激活', '标签编码', 'Loss'],
          rows: [
            ['<b>Regression</b>', 'linear', '连续值 y', '<b>MSE</b>'],
            ['<b>Binary classification</b>', '<b>sigmoid</b>', '<b>integer encoding</b>（0/1）', '<b>binary cross-entropy</b>'],
            ['<b>Multiclass (K 类)</b>', '<b>softmax</b>', '<b>one-hot encoding</b>', '<b>categorical cross-entropy</b>'],
          ],
        },
        {
          kind: 'formula',
          tex: '\\hat{y}^{(j)} = \\frac{e^{w^{(j)}\\cdot x + b^{(j)}}}{\\sum_{k=1}^{K} e^{w^{(k)}\\cdot x + b^{(k)}}}, \\qquad \\sum_{j=1}^{K} \\hat{y}^{(j)} = 1',
          explain: 'Softmax：把 K 个 logits 归一化为 K 个概率（和恒为 1），取概率最大的类作为预测。多分类输出层必须用 softmax 而不是 sigmoid。',
        },
        {
          kind: 'p',
          html: '<b>隐层激活函数</b>与输出层不同：隐层几乎总是用 <b>ReLU</b>（或其变体）。sigmoid/tanh 在隐层会因饱和导致梯度消失。',
        },
        {
          kind: 'trap',
          claim: '对回归问题，MLP 输出层的激活函数通常选 ReLU。',
          verdict: 'F',
          explain: '回归输出层用 <b>linear</b> 激活（输出任意实数）；ReLU 会把负预测全部截成 0，破坏回归任务。Assignment 4 判断题原题。',
        },
        {
          kind: 'trap',
          claim: '多分类问题中，隐层神经元的输出是各类别的概率。',
          verdict: 'F',
          explain: '概率只出现在<b>输出层</b>（softmax 归一化后）；隐层神经元的输出只是中间特征表示，没有任何概率含义。Assignment 4 判断题原题。',
        },
        {
          kind: 'trap',
          claim: '多分类（K 类）问题：loss 选 categorical cross-entropy，metric 用 accuracy，标签用 one-hot encoding。',
          verdict: 'T',
          explain: 'Assignment 4 判断题原题。三件套配套记忆：softmax + one-hot + categorical cross-entropy + accuracy。',
        },
        {
          kind: 'trap',
          claim: '二分类输出层也可以用 softmax。',
          verdict: 'T',
          explain: 'Assignment 4 选择题提示：sigmoid 是类别数为 2 时 softmax 的特例（softmax 退化为 σ(z₁−z₂)）。所以 K=2 时用 sigmoid 或 softmax 都可行，课件惯例是 sigmoid。',
        },
      ],
    },
    {
      id: 'l21-s2',
      title: '训练 = 迭代最小化损失函数',
      titleEn: 'Training as Iterative Minimization of the Loss',
      blocks: [
        {
          kind: 'p',
          html: '<b>Training an ANN</b>：通过<b>迭代地调整权重和偏置</b>，使 loss function（预测输出与期望输出之差）最小化。参数估计算法就是最优化：从初始 θ⁽¹⁾ 出发反复迭代，',
        },
        {
          kind: 'formula',
          tex: '\\theta^{(k+1)} = \\theta^{(k)} - \\alpha\\, g(\\theta^{(k)}), \\qquad \\hat{\\theta} = \\arg\\min_\\theta L(\\theta)',
          explain: 'α 是 learning rate，g(θ) 是 loss 对参数的梯度（gradient descent 迭代式）。注意：最小化的对象是 <b>loss function</b>，不是 evaluation metric。',
        },
        {
          kind: 'figure',
          src: 'nn_gradient_descent.png',
          title: '梯度下降：α 合适则收敛，α 太大则发散',
          caption: '左：学习率合适，参数一步步走向 loss 谷底；右：学习率过大，迭代在谷底两侧震荡甚至越过最低点。',
          guide: '读图要点：箭头方向 = −g(θ)（下降方向）；步长 = α·|g|。α 是唯一由人设定的标量，太大→oscillate/diverge，太小→收敛慢。',
        },
        {
          kind: 'table',
          title: 'Keras fit 的关键超参数（课件 Boston 例：epochs=500, batch_size=128, validation_split=0.2, verbose=1）',
          header: ['超参数', '含义'],
          rows: [
            ['<code>epochs</code>', '整个训练集被完整遍历的次数（训练算法"过"全部训练数据的遍数）'],
            ['<code>batch_size</code>', '每次向前/向后传播所用的样本数；<b>每处理一个 batch 就更新一次参数</b>，所以一个 epoch 内会更新多次'],
            ['<code>validation_split</code>', '从训练数据中划出做 validation 的比例（如 0.2），用于监控 val loss 选 best epoch'],
            ['<code>verbose</code>', '0 = 不打印训练细节；1 = 每 epoch 打印训练细节'],
          ],
        },
        {
          kind: 'trap',
          claim: 'ANN 的训练是通过迭代调整层数和激活函数来最小化 loss function。',
          verdict: 'F',
          explain: '训练调整的是 <b>weights 和 biases</b>（θ）；层数、激活函数属于 model structure，是设计时定好的超参数，不是训练时迭代调整的。Assignment 4 选择题原题。',
        },
        {
          kind: 'trap',
          claim: 'batch_size = 128 表示每处理 128 个样本更新一次参数，因此一个 epoch 内参数只更新一次。',
          verdict: 'F',
          explain: '正相反：每处理<b>一个 batch</b>就更新一次参数，所以一个 epoch（遍历全部训练数据）内会更新 N_train/batch_size 次。',
        },
      ],
    },
    {
      id: 'l21-s3',
      title: '评估、过拟合与 Early Stopping',
      titleEn: 'Evaluation, Overfitting & Early Stopping',
      blocks: [
        {
          kind: 'p',
          html: '评估指标按任务选择：回归用 <b>MSE</b>（越小越好）和 <b>R²</b>（越大越好）；分类用 <b>accuracy</b> / <b>balanced accuracy</b>（越大越好，imbalanced 数据必用后者）。',
        },
        {
          kind: 'p',
          html: '<b>训练中发生了什么？</b>随着 epoch 增加，training loss <b>持续下降</b>；而 validation loss 先降后升——继续训练只会记住训练集（含噪声），即 <b>overfitting</b>。因此应在 <b>validation loss 最小</b> 的 epoch 停止，并用该 epoch 的权重做预测，这就是 <b>early stopping</b>。',
        },
        {
          kind: 'figure',
          src: 'nn_early_stopping.png',
          title: 'Early Stopping：在 validation loss 谷底保存权重',
          caption: '训练 loss 单调下降；validation loss 先降后升；竖虚线处 = best epoch（val loss 最小点），过此点即过拟合。',
          guide: '考试可能让你画/认出这张图。三段论：① training loss ↓；② validation loss 先↓后↑（U 形）；③ 取 val loss 最小的 epoch 为 best epoch（np.argmin(val_loss)+1，+1 因为 epoch 从 1 数）。',
        },
        {
          kind: 'p',
          html: '<b>Case Study：Boston Housing（回归）</b>：validation loss 在 epoch <b>495</b> 附近最小；直接训 500 epoch 的 test MSE 约 12.7，改用 best epoch = 495 重新训练后 test MSE 降到 <b>9.53</b>——early stopping 实打实提升了泛化。Case Study：Iris（三分类）同理，输出层 softmax + categorical cross-entropy。',
        },
        {
          kind: 'trap',
          claim: '应该在 training loss 最小的 epoch 停止训练并采用该权重。',
          verdict: 'F',
          explain: 'training loss 最小的 epoch 是最后一轮（train 到底），此时往往已过拟合；正确做法是 <b>validation loss 最小</b> 的 epoch（early stopping 的核心）。',
        },
        {
          kind: 'trap',
          claim: '随着 epoch 增加，training loss 与 validation loss 都会持续下降。',
          verdict: 'F',
          explain: 'training loss 持续下降；validation loss 通常先降后升——升的那段就是 overfitting 区间。这也是"训练越久越好"为假的原因。',
        },
        {
          kind: 'trap',
          claim: '对 imbalanced dataset，accuracy 比 balanced accuracy 更能反映模型真实性能。',
          verdict: 'F',
          explain: 'imbalanced 数据下 accuracy 可能被多数类"刷高"（全猜多数类也有高 accuracy）；balanced accuracy = ½(TP/(TP+FN) + TN/(TN+FP)) 对两类平等对待，更可靠。',
        },
      ],
    },
    {
      id: 'l21-s4',
      title: 'Keras 六步法',
      titleEn: 'Six Steps to Train an ANN in Keras/TensorFlow',
      blocks: [
        {
          kind: 'steps',
          title: 'Six Steps',
          items: [
            '<b>Step 1</b>：import 需要的包（tensorflow / keras）；',
            '<b>Step 2</b>：load the dataset，train/test split，data preprocessing（如 standardization、text vectorization）；',
            '<b>Step 3</b>：build the model structure（Sequential，逐层 add；输出层按任务选 linear / sigmoid / softmax）；',
            '<b>Step 4</b>：train the model——<code>model.compile(loss=..., metrics=...)</code> 后 <code>model.fit(..., epochs, batch_size, validation_split)</code>，并用 early stopping 思路找 best epoch；',
            '<b>Step 5</b>：evaluate——<code>model.evaluate(X_test, y_test)</code> 得到 test loss / test accuracy；',
            '<b>Step 6</b>：tune——调 model structure（层数、神经元数）或训练超参（epochs、batch_size、learning rate），重复 3–5。',
          ],
        },
        {
          kind: 'trap',
          claim: 'model.compile() 中 metrics 的选择会影响训练时参数的更新方向。',
          verdict: 'F',
          explain: '训练最小化的是 <b>compile 里的 loss</b>；metrics（如 accuracy、mse）只是"评估读数"，不参与反向传播。所以"调整权重使 metric 最小"的说法是错的（metric 甚至未必可导）。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'Boston housing 回归：输出层激活函数和 loss 分别选什么？', type: 'sa', answer: 'linear + MSE（回归输出任意实数）。' },
            { q: 'categorical cross-entropy 应对应哪种标签编码？', type: 'mcq', options: ['(a) integer encoding', '(b) one-hot encoding', '(c) 任意编码', '(d) 标签不需要编码'], answer: '(b)', explain: '多分类配套：softmax + one-hot + categorical cross-entropy；binary cross-entropy 对应 integer encoding（0/1）。' },
            { q: 'verbose=0 与 verbose=1 的区别？', type: 'sa', answer: '0 表示不打印训练细节；1 表示每 epoch 打印训练细节。' },
          ],
        },
      ],
    },
  ],
};

export default l21;
