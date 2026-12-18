import type { Lecture } from '../types';

const l22: Lecture = {
  id: 'l22',
  num: 22,
  titleEn: 'Convolutional Neural Networks (CNN)',
  titleZh: '卷积神经网络（CNN）',
  sections: [
    {
      id: 'l22-s1',
      title: '动机：MLP 看不见图像的结构',
      titleEn: 'Motivation: MLP Ignores Spatial Information',
      blocks: [
        {
          kind: 'p',
          html: '把一张 28×28 的手写数字图像展平（flatten）成 784 维向量喂给 MLP，有两个根本问题：① MLP <b>不利用 spatial information</b>——相邻像素的关系被展平抹掉；② 全连接导致参数爆炸——784×128 的一层就近 10 万参数。CNN 通过 <b>局部连接 + 权值共享</b> 解决这两个问题。',
        },
        {
          kind: 'term',
          en: 'fully connected vs locally connected',
          zh: '全连接 vs 局部连接',
          note: 'MLP 每个神经元连接上一层<b>所有</b>神经元；CNN 的卷积核只连接输入的<b>一个小局部区域</b>（receptive field），同一个 filter 在所有位置共享权重。',
        },
        {
          kind: 'p',
          html: '<b>图像的数字化表示</b>：灰度图 = 一个矩阵（每个元素是 0–255 的像素强度）；彩色图 = <b>三个矩阵</b>（R、G、B 三个 channel）叠在一起。例如 32×32 彩色图是 32×32×<b>3</b> 的张量。',
        },
        {
          kind: 'p',
          html: '生物学动机：视觉系统是 <b>hierarchical（层次化）</b>的——简单细胞检测边缘等局部模式，复杂细胞组合成更大结构。CNN 的"浅层卷积学边缘、深层卷积学部件"与此对应。',
        },
        {
          kind: 'trap',
          claim: 'MLP 处理图像时会利用相邻像素之间的空间关系（spatial information）。',
          verdict: 'F',
          explain: '正因为 MLP 把图像展平成向量、<b>丢弃空间结构</b>，才需要 CNN。这是 CNN 动机的核心表述，判断题必考。',
        },
        {
          kind: 'trap',
          claim: '在 CNN 中，相邻层的神经元是 fully connected 的。',
          verdict: 'F',
          explain: '全连接只出现在最后的 FC（dense）层；卷积层是<b>局部连接</b>——每个输出只依赖输入的一个小窗口。Assignment 4 判断题原题。',
        },
      ],
    },
    {
      id: 'l22-s2',
      title: '卷积运算',
      titleEn: 'The Convolution Operation',
      blocks: [
        {
          kind: 'steps',
          title: '卷积（Convolution）如何工作',
          items: [
            '准备一个 <b>filter / kernel</b>（如 3×3 的小矩阵）；',
            '把 filter 放在输入图像（或上一层 feature map）的左上角；',
            '对应位置 <b>element-wise 相乘再求和</b>，得到 feature map 的一个元素；',
            '按 <b>stride</b>（步长）滑动 filter，重复上一步，直到覆盖整个输入。',
          ],
        },
        {
          kind: 'figure',
          src: 'cnn_conv.png',
          title: '卷积：滑动 filter，逐窗口"相乘求和"',
          caption: '3×3 filter 在 5×5 输入上滑动（步长 1、无 padding），输出 3×3 feature map；每个输出元素都是"窗口 ⊙ filter 求和"。',
          guide: '手算考试题：把窗口内 9 个数与 filter 对应相乘再相加，如第一个窗口与竖边检测核相乘得 −8。读图要点：filter 滑过的位置 → feature map 的位置一一对应；filter 在图像各处检测的是<b>同一种局部模式</b>（这就是权值共享）。',
        },
        {
          kind: 'list',
          items: [
            '<b>stride（步长）</b>：每次滑动几格；stride 越大，feature map 越小；',
            '<b>padding = "same"</b>：在输入边缘补零，使输出 feature map 与输入<b>同样大小</b>（Keras 中 Conv2D 的常用设置）；',
            '<b>多 channel（如 RGB 3 通道）</b>：filter 对每个 channel 分别卷积，再把各 channel 的结果<b>相加</b>，得到一个输出 channel；',
            '<b>多个 filter</b>：每个 filter 产出一个 feature map，多个 filter 的 feature map 叠起来（stack）传给下一层——filter 数 = 输出 channel 数。',
          ],
        },
        {
          kind: 'trap',
          claim: '卷积层从输入图像或上一层 feature map 中提取特征的方式是：让一个 filter 在输入矩阵上滑动。',
          verdict: 'T',
          explain: 'Assignment 4 判断题原题。filter 滑动 + element-wise 相乘求和，逐位置产出 feature map，这就是"extract spatial features"。',
        },
        {
          kind: 'trap',
          claim: '卷积层通常不使用激活函数（即卷积输出直接作为下一层输入）。',
          verdict: 'F',
          explain: '卷积层之后<b>必须接激活函数</b>（通常 ReLU / leaky ReLU），否则多层卷积只是线性操作的叠加，无法引入非线性。CNN 的"Conv + Activation"是固定搭配。',
        },
        {
          kind: 'trap',
          claim: '对 RGB 彩色图（3 个 channel），一个 3×3 的 filter 会在每个 channel 上分别卷积，然后把三个结果相加得到一个 feature map。',
          verdict: 'T',
          explain: '标准做法：filter 深度与输入 channel 数相同（3×3×3），与输入做 element-wise 乘加，三个 channel 的结果求和，输出一个数值。',
        },
      ],
    },
    {
      id: 'l22-s3',
      title: '激活、Pooling 与全连接层',
      titleEn: 'Activation, Pooling & Fully Connected Layers',
      blocks: [
        {
          kind: 'p',
          html: '<b>激活函数</b>：CNN 隐层用 <b>ReLU</b>（负值截 0）；<b>leaky ReLU</b> 给负半轴一个很小的斜率，缓解"神经元死亡"。输出层按任务同 L21：回归 linear、二分类 sigmoid、多分类 softmax。',
        },
        {
          kind: 'p',
          html: '<b>Pooling（池化）</b>：用一个不重叠的窗口（如 2×2，stride 2）扫描 feature map，每个窗口输出一个汇总值——<b>max pooling</b> 取最大值，<b>average pooling</b> 取均值。效果：feature map 宽高<b>减半</b>（2×2 stride 2 → 尺寸 ÷2），保留关键特征、降低计算量并带来一定的平移不变性。',
        },
        {
          kind: 'figure',
          src: 'cnn_pooling.png',
          title: 'Pooling：2×2 窗口汇总，尺寸减半',
          caption: '左：4×4 feature map 上按颜色分 4 个不重叠 2×2 窗口；中：max pooling 每窗取最大；右：average pooling 每窗取均值，都得到 2×2。',
          guide: '手算题模板：4×4 → 2×2，窗口不重叠、stride=窗口大小。max 池化取每个 2×2 块中的最大元素；average 取均值（如 (1+3+4+6)/4=3.5）。注意 pooling <b>没有参数</b>要学习。',
        },
        {
          kind: 'p',
          html: '<b>Fully Connected (FC) / Dense 层</b>：把最后的 feature map <b>flatten</b> 成向量，接普通 MLP（Dense + ReLU → Dense + softmax）。FC 层放在网络<b>末尾</b>，把卷积提取的局部特征组合成全局决策。',
        },
        {
          kind: 'trap',
          claim: 'Pooling 层整合学到的特征，并基于这些特征进行回归或预测。',
          verdict: 'F',
          explain: '做预测的是最后的 <b>FC 输出层</b>；pooling 只做<b>降维汇总</b>（max/average），不直接做 regression 或 prediction。Assignment 4 判断题原题。',
        },
        {
          kind: 'trap',
          claim: '在 CNN 中，fully connected 层通常被用作最前面的层。',
          verdict: 'F',
          explain: 'FC 层在<b>最后</b>：先 conv/pool 逐层提取空间特征，flatten 后才接 FC 层做分类。FC 放最前面就退回 MLP 了。',
        },
        {
          kind: 'trap',
          claim: 'pooling 层通过"让窗口在 feature map 上滑动并对每个窗口执行池化操作"来汇总特征。',
          verdict: 'T',
          explain: 'Assignment 4 选择题原题。注意区分：窗口 + 池化操作 = pooling；窗口 + element-wise 乘加 = convolution；两者都是滑动窗口，但窗内运算不同。',
        },
        {
          kind: 'trap',
          claim: 'Pooling 层需要估计很多权重参数，因此其大小显著影响模型复杂度。',
          verdict: 'F',
          explain: 'pooling 是<b>无参数</b>操作（固定取 max 或 mean）；控制 CNN 复杂度的参数主要在 conv filter 和 FC 层的权重中。',
        },
      ],
    },
    {
      id: 'l22-s4',
      title: '完整 CNN 管道与案例',
      titleEn: 'A Full CNN Pipeline & Case Studies',
      blocks: [
        {
          kind: 'figure',
          src: 'cnn_arch.png',
          title: '典型 CNN 管道',
          caption: 'Input → Conv+ReLU → MaxPool → Conv+ReLU → MaxPool → Flatten → Dense+ReLU → Dense+Softmax。MNIST 测试准确率可达 0.9931。',
          guide: '考试若要求"画出 CNN 结构并标注各层功能"：① conv 提特征；② pooling 降维；③ flatten 拉平；④ FC 组合特征做决策；⑤ 输出层 softmax 输出概率。',
        },
        {
          kind: 'steps',
          title: 'Keras 搭建 CNN（课件 MNIST 代码骨架）',
          items: [
            '<code>model.add(InputLayer(input_shape=(28,28,1)))</code> —— 输入是一张灰度图；',
            '<code>Conv2D(32, (5,5), padding="same", activation="relu")</code> —— 32 个 5×5 filter，same padding；',
            '<code>MaxPooling2D(strides=(2,2))</code> —— 2×2 最大池化，尺寸减半；',
            '<code>Flatten()</code> → <code>Dense(128, activation="relu")</code> → <code>Dense(10, activation="softmax")</code>；',
            '<code>model.compile(loss="categorical_crossentropy", metrics=["accuracy"])</code>；<code>model.fit(..., epochs=…, batch_size=…, validation_split=0.1)</code>。',
          ],
        },
        {
          kind: 'p',
          html: '<b>案例数值</b>：MNIST 手写数字，test accuracy ≈ <b>0.9931</b>；CIFAR-10 彩色小图（10 类、32×32×3），同思路的 CNN test accuracy ≈ <b>0.7406</b>——任务更难（彩色、多类、小目标），准确率明显下降。',
        },
        {
          kind: 'quiz',
          title: '本讲自测',
          questions: [
            { q: 'padding="same" 的作用是什么？', type: 'sa', answer: '在输入边缘补零，使卷积输出的 feature map 尺寸与输入相同（不缩小）。' },
            { q: '2×2、stride 2 的 max pooling 对 8×8 的 feature map 输出多大？', type: 'mcq', options: ['(a) 8×8', '(b) 6×6', '(c) 4×4', '(d) 2×2'], answer: '(c)', explain: '宽高各减半：8/2 = 4，输出 4×4。' },
            { q: 'CNN 的三种典型层各自的功能？', type: 'sa', answer: 'Convolution layer：从输入图像或上一层 feature map 提取（空间）特征；Pooling layer：对 feature map 分块汇总（max/mean），降低维度、保留关键特征；Fully connected layers：位于网络末端，组合特征完成分类/预测。' },
          ],
        },
      ],
    },
  ],
};

export default l22;
