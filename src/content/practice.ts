// ===== 作业练习数据：Assighment 1-4 的非 coding 题目（判断/选择/常规题）=====
// 老师说期末考试题型与作业一致（去除 coding），所以这里 = 最好的模拟题库。

export interface PracticeQuestion {
  q: string;
  type: 'tf' | 'mcq' | 'sa';
  options?: string[];
  answer: string; // tf: 'T'/'F'；mcq: 选项字母；sa: 完整参考答案
  explain?: string;
}

export interface PracticeSet {
  id: string;
  title: string;
  subtitle: string;
  scope: string; // 覆盖章节提示
  tf: PracticeQuestion[];
  mcq: PracticeQuestion[];
  sa: PracticeQuestion[];
}

export const practiceSets: PracticeSet[] = [
  {
    id: 'assign1',
    title: 'Assignment 1',
    subtitle: '回归：LS / LASSO / CV / Bias-Variance',
    scope: '对应模块 01–02（L1–L7）',
    tf: [
      { q: 'Lasso regression reduces to the multiple linear regression with the LS method when the regularization parameter α goes to infinity.', type: 'tf', answer: 'F', explain: 'α→<b>0</b> 时 LASSO 退化为 LS；α→∞ 时所有系数被压到 0（只剩截距），不是 LS。' },
      { q: 'The primary purpose of cross validation is to lower the training MSE.', type: 'tf', answer: 'F', explain: 'CV 用于 model structure selection（选模型阶数/超参数），用 validation error 近似 test error。' },
      { q: '先用 train/test split 划分数据，再用 training data + CV 选最佳模型阶数，在该阶数下用全部 training data 建模，最后用 test data 评估——这个流程是正确的。', type: 'tf', answer: 'T', explain: '标准流程：test data 全程保持"未见"，CV 只在 training data 内部做。' },
      { q: 'Given two models, the one that has a smaller training MSE will always have a smaller test MSE.', type: 'tf', answer: 'F', explain: 'training MSE 随复杂度单调下降，test MSE 呈 U 形——training 小不代表 test 小（overfitting 时反而更大）。' },
      { q: 'In machine learning, variance is always a bigger source of error than bias.', type: 'tf', answer: 'F', explain: 'bias 与 variance 谁大取决于模型复杂度：欠拟合时 bias 主导，过拟合时 variance 主导，没有"总是"。' },
      { q: 'In model evaluation, a larger test R² indicates a worse regression model estimate.', type: 'tf', answer: 'F', explain: 'R² 越大越好（≤1）；更差对应的是更大的 MSE。' },
      { q: 'In model evaluation, a smaller test MSE indicates a better regression model estimate.', type: 'tf', answer: 'T', explain: 'MSE 越小，预测越接近真实值。' },
      { q: 'For a polynomial regression problem, if two model orders give similar CV errors, we should choose the larger model order.', type: 'tf', answer: 'F', explain: 'Principle of parsimony：CV error 相近时选<b>更小</b>（更简单）的阶数。' },
      { q: 'Leave-one-out cross validation (LOOCV) is a special case of the r-fold CV, with r chosen to be the number of data points.', type: 'tf', answer: 'T', explain: 'r = N 时每次留 1 个验证，正是 LOOCV。' },
      { q: 'Adding data standardization will not change the test MSE of the multiple linear regression model for both the least square method and LASSO method.', type: 'tf', answer: 'F', explain: '对 <b>LS</b> 成立（线性变换可吸收进系数），但对 <b>LASSO</b> 不成立——L1 惩罚对各系数"一视同仁"，尺度变了收缩结果就变。' },
    ],
    mcq: [
      { q: 'Machine learning is a subset of which of the following?', type: 'mcq', options: ['(a) Artificial intelligence', '(b) Deep Learning', '(c) Data Mining', '(d) None of the above'], answer: '(a)', explain: 'Deep Learning 反而是 ML 的子集。' },
      { q: 'Supervised learning is', type: 'mcq', options: ['(a) an algorithm that supervises itself without human interference', '(b) an algorithm with a defined outcome variable (label)', '(c) an algorithm without labelling (a defined outcome variable)', '(d) when a researcher decides the order in which predictors will be included in the model'], answer: '(b)' },
      { q: 'You are given reviews of few Netflix series marked as positive, negative and neutral. Classifying reviews of a new Netflix series is an example of', type: 'mcq', options: ['(a) Supervised learning', '(b) Unsupervised learning', '(c) Semisupervised learning', '(d) None of above'], answer: '(a)', explain: '已有带标签数据 + 预测新数据标签 = supervised classification。' },
      { q: 'The least squares regression line minimizes the sum of', type: 'mcq', options: ['(a) Differences between actual and predicted Y values', '(b) Absolute deviations between actual and predicted Y values', '(c) Absolute deviations between actual and predicted X values', '(d) Squared differences between actual and predicted Y values'], answer: '(d)' },
      { q: 'Which of the following is true about test MSE for simple linear regression?', type: 'mcq', options: ['(a) Lower is better', '(b) Higher is better', '(c) A or B depending on the situation', '(d) None of these'], answer: '(a)' },
      { q: 'Which of the following codes estimates the parameters for simple linear regression?', type: 'mcq', options: ['(a) model = LinearRegression()', '(b) y_pred = model.predict(X_test)', '(c) model.fit(X_train, y_train)', '(d) r2_score = model.score(X_test, y_test)'], answer: '(c)', explain: 'fit = 参数估计；predict = 预测；score = 评估。' },
      { q: 'For LASSO regression model, a larger regularization parameter α leads to', type: 'mcq', options: ['(a) a more accurate estimate in terms of test MSE', '(b) a less accurate estimate in terms of test MSE', '(c) a more complex model', '(d) a simpler model'], answer: '(d)', explain: 'α 越大收缩越强，更多系数变为 0，模型更简单。' },
      { q: 'Which of the following statements is true about bias and variance tradeoff?', type: 'mcq', options: ['(a) A large bias can lead to an overcomplicated model', '(b) A large variance decreases the chances of modeling the random noise in the training data', '(c) The irreducible error can be reduced to zero by a model with a large enough variance', '(d) A large variance often indicates a complex model structure'], answer: '(d)', explain: '大 variance ↔ 复杂结构（过拟合、学了噪声）；irreducible error 不可消除。' },
      { q: '100 个训练数据、10-fold CV：每轮用 N2 个点训练、在第 k 折（N3 个点）上算误差，共 N1 轮。N1、N2、N3 分别是？', type: 'mcq', options: ['(a) N1 = 10, N2 = 90, N3 = 10', '(b) N1 = 1, N2 = 90, N3 = 10', '(c) N1 = 10, N2 = 100, N3 = 10', '(d) N1 = 10, N2 = 100, N3 = 100'], answer: '(a)', explain: '10 轮（每折一次），每轮 90 个训练、10 个验证。' },
      { q: 'Which of the following is a method for reducing the overfitting of a model in LASSO regression?', type: 'mcq', options: ['(a) Increasing the complexity of the model', '(b) Increasing the regularization parameter', '(c) Decreasing the size of the training data', '(d) None of the above'], answer: '(b)', explain: '增大 α = 更强正则 = 抑制过拟合。' },
    ],
    sa: [
      { q: 'State the major steps of LASSO regression.', type: 'sa', answer: '① 数据预处理（standardization、train/test split）；② 用 CV 选择正则化参数 α（每个候选 α 算 CV error，取最小者）；③ 用选出的 α 在全部 training data 上估计 LASSO 系数（软阈值收缩）；④ 用 test data 评估 test MSE / R²。' },
      { q: 'What is the purpose of data standardization?', type: 'sa', answer: '把每个特征变换为均值 0、标准差 1（z = (x−μ)/σ），去除量纲、统一尺度，使各特征公平参与距离计算 / 正则化 / 梯度优化；对 kNN、SVM、LASSO、PCA、神经网络尤其重要。注意：standardization 不改变数据点的相对位置。' },
      { q: 'What is Model Structure Selection? What if two model structures give almost the same smallest CV MSE?', type: 'sa', answer: 'Model Structure Selection 指在候选模型结构（阶数 m、特征子集、超参数）中选择最佳者，依据是 r-fold CV error 最小。若两个结构 CV error 几乎相同，按 principle of parsimony 选<b>更简单</b>的那个（更小阶数 / 更大 k / 更小 C）。' },
      { q: 'What is the limitation and strength of linear regression models?', type: 'sa', answer: 'Strength：形式简单、可解释性强（系数直接表示各特征对输出的影响方向与大小）、参数有解析解（LS）、不易过拟合。Limitation：只能刻画线性关系，无法拟合非线性规律（underfitting），对复杂数据表达能力不足——需多项式回归、LASSO 或更复杂的模型。' },
    ],
  },
  {
    id: 'assign2',
    title: 'Assignment 2',
    subtitle: '分类：Perceptron / SVM / kNN / 决策树 / OvO-OvR',
    scope: '对应模块 03–05（L8–L15）',
    tf: [
      { q: 'If the training data are linearly separable, then the perceptron can always find a separating hyperplane to separate the training data.', type: 'tf', answer: 'T', explain: 'Perceptron convergence theorem：线性可分时感知机算法在有限步内收敛到一个分离超平面。' },
      { q: 'For the decision tree, pruning avoids overfitting by reducing the complexity of the tree structure.', type: 'tf', answer: 'T', explain: '剪枝（max_depth、min_samples_leaf、ccp_alpha）降低树复杂度、抑制过拟合。' },
      { q: 'The soft margin SVM tends to have a larger margin when the parameter C increases.', type: 'tf', answer: 'F', explain: 'C 越大，对误分类惩罚越重 → 边界更贴合数据、<b>margin 更小</b>（复杂度更高）。' },
      { q: 'In nearest neighbor classification, using more neighbors generally leads to more complex classification boundaries than using fewer neighbors.', type: 'tf', answer: 'F', explain: '方向相反：k 越大边界越平滑（更简单），k 越小越曲折（更复杂）。' },
      { q: 'The kernel support vector machine is capable of achieving perfect classification for linearly nonseparable data.', type: 'tf', answer: 'F', explain: 'kernel trick 提高可分性，但不保证完美分类；泛化误差、核与超参选择、噪声都会影响结果。' },
      { q: 'When splitting a node, a decision tree classifier chooses the feature and the threshold with the smallest Information entropy or Gini index.', type: 'tf', answer: 'T', explain: '分裂准则：选使子结点 impurity（entropy / Gini）最小（即 information gain 最大）的 (feature, threshold)。' },
      { q: 'The training accuracy of 1NN (i.e. kNN with k = 1) is 1.', type: 'tf', answer: 'T', explain: '每个训练点的最近邻就是自己 → 预测永远正确。' },
      { q: 'For a 10-class problem, the OvO method solves 10 binary classification problems and the OvR method solves 45.', type: 'tf', answer: 'F', explain: '数字颠倒：OvO 解 K(K−1)/2 = <b>45</b> 个，OvR 解 K = <b>10</b> 个。' },
      { q: 'Multinomial logistic regression is equivalent to the OvR method with each binary classifier being the logistic regression.', type: 'tf', answer: 'F', explain: '两者都是多分类方案但建模不同：multinomial LR 联合优化 softmax 似然；OvR 独立训练 K 个二分类器。' },
      { q: 'The output of the sigmoid function is either 0 or 1.', type: 'tf', answer: 'F', explain: 'sigmoid 输出 (0,1) 的连续值；输出恰好 0/1 的是 hard threshold（step）函数。' },
    ],
    mcq: [
      { q: 'Which of the following is an example of a classification problem?', type: 'mcq', options: ['(a) Predicting the price of a house based on its features', '(b) Predicting the weight of a person based on their height', '(c) Predicting whether a customer will churn or not', '(d) Predicting the age of a person based on their income'], answer: '(c)', explain: '(a)(b)(d) 输出是连续值 = 回归；(c) 输出是离散类别 = 分类。' },
      { q: 'In one experiment, the test data is exactly the same as the training data. Which algorithm is likely to have the worst test accuracy?', type: 'mcq', options: ['(a) kNN with k=1', '(b) decision tree without pruning', '(c) linear SVM', '(d) kernel SVM'], answer: '(c)', explain: 'test = train 时，复杂模型（1NN、未剪枝树、RBF-SVM）都能"背下"训练集接近满分；linear SVM 容量最小，面对非线性数据分数最低。' },
      { q: 'For the parameter estimation of the perceptron, the estimated coefficient is unique (i.e., the training step leads to a unique decision boundary)', type: 'mcq', options: ['(a) only when the training data is linearly separable', '(b) only when the training data is non-linearly separable', '(c) both of the above', '(d) none of the above'], answer: '(d)', explain: '即使线性可分，满足条件的超平面有无穷多个，perceptron 收敛到哪一条取决于初始化与样本顺序——<b>不唯一</b>。' },
      { q: 'Face-photo retrieval returns thousands of irrelevant photos to customers. What is the possible problem?', type: 'mcq', options: ['(a) You are overfitting the model to the data', '(b) You need a smaller training set', '(c) You are underfitting the model to the data', '(d) You need a larger training set'], answer: '(c)', explain: '检索结果与需求大面积不相关，说明模型没有学到有效的判别规律 = underfitting。' },
      { q: 'You want to use kNN. What are the challenges of this approach (about larger k)?', type: 'mcq', options: ['(a) Higher k values will produce noisy data.', '(b) Higher k values lower the bias but increase the variance.', '(c) Higher k values need a larger training set.', '(d) Higher k values lower the variance but increase the bias.'], answer: '(d)', explain: 'k↑ → 边界平滑 → variance↓、bias↑（欠拟合方向）。' },
      { q: 'What is the purpose of standardization in classification?', type: 'mcq', options: ['(a) To reduce the number of feature inputs', '(b) To normalize the target output', '(c) To balance the class distribution', '(d) To ensure all feature inputs have the same scale'], answer: '(d)' },
      { q: 'In a decision tree, the measure of impurity that we need to minimize when splitting is called .', type: 'mcq', options: ['(a) Pruning', '(b) Information gain', '(c) Maximum depth', '(d) Gini index'], answer: '(d)', explain: '直接最小化的量是 impurity（entropy 或 Gini index）；（b) information gain 是"父结点 impurity − 加权子结点 impurity"，是最大化的角度。' },
      { q: 'What is true for the support vectors?', type: 'mcq', options: ['(a) The samples farthest from the decision boundary.', '(b) The only samples necessary to compute the decision boundary in hard-margin SVM.', '(c) The class centroids.', '(d) The samples which are not unique.'], answer: '(b)', explain: '决策边界完全由支持向量决定，移除非支持向量不影响边界。' },
      { q: 'In the context of SVMs, what is the purpose of the C parameter?', type: 'mcq', options: ['(a) To control the trade-off between maximizing the margin and allowing some data fall within the margin or misclassified', '(b) To control the complexity of the decision boundary', '(c) To control the degree of the kernel function', '(d) To control the size of the support vectors'], answer: '(a)', explain: 'C = 对 slack 变量的惩罚强度：C 大 → 更在乎分对（margin 小）；C 小 → 更在乎 margin 大（允许违例）。' },
      { q: 'Which of the following classifiers is not suitable when training data are linearly non-separable?', type: 'mcq', options: ['(a) Logistic Regression', '(b) Linear hard-margin SVM', '(c) Linear soft margin SVM', '(d) Decision Tree'], answer: '(b)', explain: 'hard-margin SVM 要求所有数据都被正确分开且落在 margin 外，非线性可分时无解。' },
    ],
    sa: [
      { q: 'Sketch the decision boundary learned from k-NN (k=1), logistic regression with OvO, and decision tree, respectively.', type: 'sa', answer: '① kNN(k=1)：边界极度曲折，围绕每个训练点形成"小块领土"（最近邻决定），多边形锯齿状；② Logistic regression + OvO：每两类一条直线边界，整体是若干<b>直线段</b>拼成的分段线性边界；③ Decision tree：边界是<b>与坐标轴平行的矩形</b>切分（每次按一个 feature 的 threshold 划分）。抓关键特征即可得分。' },
      { q: 'Linear SVM + OvO vs linear SVM + OvR on Iris：给出 6 条二分类直线，如何区分哪种是 OvO、哪种是 OvR，并标注每条线分隔哪两类？', type: 'sa', answer: 'OvR：K=3 个分类器，每类对其余两类 → 每个图中有 <b>3</b> 条直线，每条线"本类 vs 其他两类"（该类的支持向量决定）；OvO：K(K−1)/2 = <b>3</b> 对分类器，但在每对类的局部区域各画一条 → 图中可见每对类之间各自独立的边界。判别口诀：OvR 的每条线都把"某一类"从另外两类里整体分开；OvO 的每条线只负责一对类，第三条线与该对无关。' },
      { q: '训练数据：(−1,2,−1), (−1,1,−1), (1,3,+1), (1,1,−1), (3,3,+1)。画出 margin 的两条平行超平面、决策边界（虚线）并圈出支持向量。', type: 'sa', answer: '两类：负类 (−1,2), (−1,1), (1,1)；正类 (1,3), (3,3)。支持向量：离边界最近的点 (1,3)（正）与 (1,1)、(−1,2)（负，均距边界 1 个单位）。决策边界为夹在两类之间的直线（过两簇间隙中央），两条 margin 线分别穿过正负两侧的支持向量且与边界平行。' },
      { q: 'Spam 分类测试集：spam→spam 98, spam→ham 52, ham→spam 0, ham→ham 965。计算 test accuracy 和 balanced accuracy（写中间步骤）。', type: 'sa', answer: '总数 1115。TP=98, FN=52, FP=0, TN=965。Accuracy = (98+965)/1115 = 1063/1115 ≈ <b>95.34%</b>。Balanced Accuracy = ½(TP/(TP+FN) + TN/(TN+FP)) = ½(98/150 + 965/965) = ½(0.6533 + 1) ≈ <b>82.67%</b>。' },
    ],
  },
  {
    id: 'assign3',
    title: 'Assignment 3',
    subtitle: '聚类与降维：K-means / Hierarchical / Rand Index / PCA',
    scope: '对应模块 06–07（L15–L19）',
    tf: [
      { q: 'The goal of clustering is to predict the label of unseen input data.', type: 'tf', answer: 'F', explain: '聚类是 unsupervised learning，目标是<b>发现数据的分组结构</b>；预测 unseen 数据标签是 classification 的目标。' },
      { q: 'In the K-means clustering, the number of clusters can be determined by cross-validation.', type: 'tf', answer: 'F', explain: '聚类无标签，CV 不适用；K 用 <b>elbow method</b>（WCSS 拐点）确定。' },
      { q: 'Average linkage is a method to measure the distance between different clustering results.', type: 'tf', answer: 'F', explain: 'Average linkage 度量的是<b>两个 cluster 之间</b>（点对距离的平均）的距离；比较两个聚类结果的是 <b>rand index</b>。' },
      { q: 'Rand index always takes on a value between -1 and 1.', type: 'tf', answer: 'F', explain: 'Rand index = (SS+DD)/C(N,2)，取值范围 <b>[0, 1]</b>。' },
      { q: 'For one fixed dataset, the results of K-means clustering are the same regardless of the positions of initial centroids.', type: 'tf', answer: 'F', explain: 'K-means 对初始化敏感：不同初始 centroid 可能收敛到不同的局部最优（WCSS 不同）。' },
      { q: 'In agglomerative clustering, the number of clusters can be chosen by the elbow method.', type: 'tf', answer: 'F', explain: 'Agglomerative 通过在 <b>dendrogram 上切割的高度</b> 决定簇数；elbow method 是 K-means 选 K 的工具。' },
      { q: 'PCA is a feature extraction method to reduce the dimensionality of the dataset.', type: 'tf', answer: 'T', explain: 'PCA 用线性组合构造<b>新特征</b> = feature extraction（区别于 feature selection 的挑子集）。' },
      { q: 'The branch length in a dendrogram is a measure of distance between two clusters.', type: 'tf', answer: 'T', explain: '分支长度 = d(a,b)/2，正是簇间距离的度量，所以"切得越高簇间距离越大"。' },
      { q: '对分类问题，可以先用 rbf kernel PCA 降维，再接 linear SVM，达到与 rbf kernel SVM 非常接近的性能。', type: 'tf', answer: 'T', explain: '两者依赖同一机制（rbf 核高维线性化），性能常常接近。' },
      { q: 'The basic idea of kernel PCA is to first apply PCA to the dataset and then perform a nonlinear transformation by kernel trick.', type: 'tf', answer: 'F', explain: '顺序相反：<b>先</b> kernel trick 隐式映射到高维 feature space，<b>再</b>做线性 PCA。' },
    ],
    mcq: [
      { q: 'Which of the following is an example of a clustering problem?', type: 'mcq', options: ['(a) Predicting the profit of a merchandise based on its features.', '(b) Grouping different patients based on their conditions or diseases.', '(c) Specifying the category of an insect based on the number of legs.', '(d) Predicting the weather of a certain area based on the features of the clouds.'], answer: '(b)', explain: '(a)(d) 是回归，(c) 是分类（有标签类别），(b) 无标签分组 = 聚类。' },
      { q: 'Two clustering results: T = [1,1,1,1,2,2], P = [1,1,1,2,3,3] for {A,B,C,D,E,F}. What is the rand index?', type: 'mcq', options: ['(a) 0.8', '(b) 0.667', '(c) 0.5', '(d) 0.333'], answer: '(a)', explain: '15 对样本：SS = 4（AB,AC,BC,EF），DD = 8，RI = (4+8)/15 = 0.8。' },
      { q: 'How is the number of clusters typically determined in K-means clustering?', type: 'mcq', options: ['(a) By selecting the number of clusters that minimizes the WCSS.', '(b) By using the number of output labels.', '(c) By employing an elbow plot and selecting the elbow point.', '(d) By using cross-validation.'], answer: '(c)', explain: 'WCSS 随 K 单调下降，不能直接最小化（K=N 时为 0）；看的是下降由陡变缓的拐点。' },
      { q: 'What happens if the selected number of clusters in K-means is too small?', type: 'mcq', options: ['(a) The algorithm will fail to converge.', '(b) The resulting clusters will be too specific and may overfit the data.', '(c) The resulting clusters will be too broad and may not capture the underlying structure of the data.', '(d) The algorithm will automatically adjust the number of clusters.'], answer: '(c)' },
      { q: 'Which of the following statements about clustering is TRUE?', type: 'mcq', options: ['(a) Distances between data points are usually measured by linkage methods.', '(b) In agglomerative clustering, the branch lengths in a dendrogram measure the distances between clusters.', '(c) K-means always produces different clustering results if initial placements of centroids are different.', '(d) Agglomerative clustering will produce an optimal number of clusters in the algorithm.'], answer: '(b)', explain: '(a) 数据点间距离就是欧氏距离等度量，linkage 度量簇间距离；(c) "always" 太绝对，可能收敛到同一结果；(d) 切哪一层要人来定。' },
      { q: 'Which of the following statements about PCA is NOT true?', type: 'mcq', options: ['(a) PCA can be treated as a data preprocessing method before classification or clustering.', '(b) Standardization is not always necessary in PCA.', '(c) The elbow method can be used to determine the number of principal components.', '(d) PCA discards the redundant features and keeps the rest as the new features.'], answer: '(d)', explain: 'PCA 构造的是<b>原始特征的线性组合</b>（新特征），不是"丢弃冗余特征保留其余"——后者是 feature selection（如 LASSO）。' },
      { q: 'In PCA, the importance of each principal component is represented by', type: 'mcq', options: ['(a) The variance along each principal component.', '(b) The direction of each principal component.', '(c) The number of principal components chosen by the elbow method.', '(d) None of the above.'], answer: '(a)', explain: '方差越大，该主成分携带的信息越多、越重要。' },
      { q: 'PCA finds the first principal component by', type: 'mcq', options: ['(a) Minimizing the variance along the fitting line.', '(b) Maximizing the variance along the fitting line.', '(c) Maximizing the sum of distances of data points to the fitting line.', '(d) None of the above.'], answer: '(b)', explain: '第一主成分 = 投影方差最大的方向（等价于最小化投影误差）。' },
      { q: 'Which of the following statements about the motivation of dimensionality reduction is NOT true?', type: 'mcq', options: ['(a) The dataset contains too many features and thus the computation burden is heavy.', '(b) The dataset contains irrelevant features.', '(c) The dataset contains too many noisy data points.', '(d) The dataset contains too many features which makes it hard to visualize.'], answer: '(c)', explain: '降维解决"特征太多"（计算、可视化、冗余/无关特征），不解决"噪声数据点多"——那是数据清洗的问题。' },
      { q: 'Which of the following statements about kernel PCA is TRUE?', type: 'mcq', options: ['(a) Hyper-parameters of the kernel have no influence on the principal components.', '(b) The kernel trick transforms the input vector in a high-dimensional feature space into a new one in a low-dimensional feature space.', '(c) The principal components are linear combinations of original features.', '(d) Kernel PCA is a nonlinear dimensionality reduction method.'], answer: '(d)', explain: '(a) γ、d、r 显著影响主成分；(b) 方向说反（低维→高维）；(c) 那是普通 PCA 的性质，kernel PCA 的主成分是非线性的。' },
    ],
    sa: [
      { q: 'K-means (K=2, Euclidean) 对一维四个点 x = {4, 5, 6, 2.4}，求两个 cluster 的 centroids 位置。', type: 'sa', answer: '初始 centroid 随机（如取 4 和 5）：分配 → {2.4, 4} 近 4，{5, 6} 近 5；更新 → c₁ = (2.4+4)/2 = <b>3.2</b>，c₂ = (5+6)/2 = <b>5.5</b>；再分配不变化，收敛。最终 centroids 为 3.2 与 5.5。' },
      { q: 'What is the difference between feature selection methods and feature extraction methods?', type: 'sa', answer: 'Feature selection：从<b>原有特征中挑选一个子集</b>，不构造新特征（如 LASSO 把部分系数压为 0）；Feature extraction：用<b>原有特征的变换/组合构造新特征</b>（如 PCA 的线性组合、kernel PCA、word embedding）。前者保留原特征的物理含义，后者可融合信息但可解释性下降。' },
      { q: 'State the major steps of agglomerative clustering.', type: 'sa', answer: '① 每个数据点自成一个 cluster；② 计算各 cluster 之间的距离；③ 合并最近的两个 cluster；④ 更新簇间距离（linkage：single / complete / average / centroid）；⑤ 重复③④直到只剩一个 cluster；⑥ 画 dendrogram；⑦ 在想要的高度切 dendrogram 得到簇数。' },
      { q: 'State how the number of principal components is determined in PCA.', type: 'sa', answer: '两种方法：① <b>Elbow method</b>：画各主成分 explained variance ratio 的 scree plot，选下降由陡变缓的拐点；② <b>Threshold method</b>：选累计 explained variance ratio 首次超过阈值（如 95%）的最小个数。' },
    ],
  },
  {
    id: 'assign4',
    title: 'Assignment 4',
    subtitle: '神经网络：神经元 / MLP / CNN / RNN-LSTM',
    scope: '对应模块 08（L20–L24）',
    tf: [
      { q: 'The operating body of an artificial neuron produces an output by integrating inputs by a linear combination plus a bias.', type: 'tf', answer: 'T', explain: 'z = Σw_jx_j + b（线性组合 + 偏置），再接激活函数。' },
      { q: 'The training of an ANN means that it adjusts its weights and biases iteratively to minimize the difference between the predicted outputs and the desired outputs.', type: 'tf', answer: 'T', explain: '即最小化 loss function（衡量预测与期望之差），迭代调整 weights 和 biases。' },
      { q: 'For a regression problem, the activation function in the output layer in MLP is usually chosen as the ReLU function.', type: 'tf', answer: 'F', explain: '回归输出层用 <b>linear</b>；ReLU 会把负预测截成 0。' },
      { q: 'For a multiclass classification problem, the outputs of the neurons in the hidden layers are the probabilities of the class labels.', type: 'tf', answer: 'F', explain: '概率只在输出层（softmax 归一化后）；隐层输出只是中间特征。' },
      { q: 'For a multiclass classification problem, the choice of the loss function is the categorical cross entropy function with the metric being the accuracy.', type: 'tf', answer: 'T', explain: '多分类三件套：softmax + one-hot + categorical cross-entropy，metric 用 accuracy。' },
      { q: 'In CNNs, the neurons between adjacent layers are fully connected.', type: 'tf', answer: 'F', explain: '卷积层是<b>局部连接</b>；全连接只出现在末尾的 FC 层。' },
      { q: 'Convolution extracts features from the input image or previous feature map by sliding a filter over the input matrix.', type: 'tf', answer: 'T', explain: 'filter 滑动 + element-wise 相乘求和 = 提取 spatial features。' },
      { q: 'The pooling layers consolidate the learned features and conduct the regression or prediction based on the learned features.', type: 'tf', answer: 'F', explain: 'pooling 只降维汇总（max/mean）；做预测的是 FC 输出层。' },
      { q: 'In RNNs, the hidden states allow the neural networks to retain information over time.', type: 'tf', answer: 'T', explain: 'h_t = f_θ(h_{t−1}, x_t)，隐状态即"记忆"。' },
      { q: 'Vanilla RNNs overcome the vanishing gradient problem and can have long-term memory.', type: 'tf', answer: 'F', explain: '恰恰相反：vanilla RNN <b>受困于</b>梯度消失 → 只有短期记忆；克服它要靠 LSTM/GRU 的 cell state。' },
    ],
    mcq: [
      { q: 'Which of the following is NOT a motivation of ANN?', type: 'mcq', options: ['(a) Extracting informative features from high-dimensional or unstructured data is difficult.', '(b) The problem is too complex for traditional ML algorithms.', '(c) There are too many redundant features in data with high dimensions.', '(d) Big data and complex models can often be more efficiently processed based on GPUs with ANNs.'], answer: '(c)', explain: '"冗余特征多"是<b>降维</b>的动机（PCA/LASSO），不是 ANN 的动机。' },
      { q: 'Which of the following statements is NOT true about MLPs? (Hint: sigmoid is the special case of Softmax where the number of classes is 2.)', type: 'mcq', options: ['(a) MLPs belong to the feedforward neural networks since the information flows in only one direction forward, without any cycles or loops.', '(b) The activation function in the hidden layers is often chosen as the ReLU function.', '(c) For a binary classification problem, the activation function in the output layer can be chosen as the softmax function.', '(d) For a multiclass classification problem, the activation function in the output layer can be chosen as the sigmoid function.'], answer: '(d)', explain: '多分类输出层必须是 softmax（各类概率归一化）；sigmoid 只适合二分类（K=2 时 softmax 退化为 sigmoid）。' },
      { q: 'What is the training of an ANN?', type: 'mcq', options: ['(a) The ANN adjusts its weights and biases iteratively to minimize the loss function.', '(b) The ANN adjusts its weights and biases iteratively to minimize the evaluation metric.', '(c) The ANN adjusts the number of layers and the corresponding activation functions iteratively to minimize the loss function.', '(d) The ANN adjusts the number of layers and the corresponding activation functions iteratively to minimize the evaluation metric.'], answer: '(a)' },
      { q: 'Which of the following statements is NOT the advantage of MLPs?', type: 'mcq', options: ['(a) MLPs are more flexible and can simulate complicated nonlinear interactions between inputs and outputs, as compared to traditional ML algorithms.', '(b) MLPs can deal with both regression and classification problems.', '(c) MLPs have the powerful ability to approximate nonlinear functions to a desired accuracy.', '(d) MLPs are able to handle sequential data.'], answer: '(d)', explain: '序列数据是 RNN 的专场；MLP 对输入顺序无感。' },
      { q: 'Which type of layers in CNNs extract the features of an image?', type: 'mcq', options: ['(a) Pooling layers.', '(b) Convolution layers.', '(c) Fully connected layers.', '(d) Output layer.'], answer: '(b)' },
      { q: 'Which of the following statements is TRUE about the layers in CNN?', type: 'mcq', options: ['(a) Pooling layers aggregate information and summarize key features from the feature map.', '(b) Convolution layers calculate the average values of the features from the input image or previous feature map.', '(c) Convolution layers are often used without activation functions.', '(d) The fully connected layers are often used as the first layers in a CNN.'], answer: '(a)', explain: '(b) 那是 average pooling 或 FC 的描述；(c) conv 后必接激活（ReLU）；(d) FC 在末尾。' },
      { q: 'How do the pooling layers summarize features from the feature maps?', type: 'mcq', options: ['(a) Padding values that can influence the pooled features.', '(b) Applying and striding a filter across the feature map which performs the activation function on each element.', '(c) Applying and striding a filter across the feature map which performs a pooling operation.', '(d) Applying and striding a filter across the feature map which performs convolution.'], answer: '(c)' },
      { q: 'Which of the following statements is TRUE about the recurrent hidden layers in RNNs?', type: 'mcq', options: ['(a) The recurrent hidden layers have memory because they can store the previous inputs in neurons.', '(b) The relation between the hidden states in the two neighboring hidden layers can be linear.', '(c) The activation function between the hidden states in the two neighboring hidden layers for Vanilla neurons is chosen as the tangent function "tan".', '(d) If we use Vanilla neurons in the recurrent hidden layers, the model may suffer from the "vanishing gradients" problem.'], answer: '(d)', explain: '(a) 记忆在隐状态而非"存储输入"；(b) 必须 tanh 非线性；(c) 是 tanh 不是 tan。' },
      { q: 'How does an LSTM neuron overcome the "vanishing gradients" problem?', type: 'mcq', options: ['(a) By applying the activation function multiple times.', '(b) By adding more recurrent hidden layers.', '(c) By storing the values of gradients in neurons.', '(d) By introducing a "memory cell" that allows gradients to flow across many time steps without vanishing.'], answer: '(d)', explain: 'cell state C_t 的加法递推不经过 tanh，形成"梯度高速公路"。' },
      { q: 'How is GRU different from LSTM?', type: 'mcq', options: ['(a) By assuming that all input, output and hidden layers share the same parameters.', '(b) By introducing extra memory cells in the neurons.', '(c) By reducing the number of activation functions and the parameters.', '(d) By using simpler activation functions.'], answer: '(c)', explain: 'GRU 用 2 个门（update/reset）替代 LSTM 的 3 个门、去掉独立 cell state → 激活函数和参数都更少。' },
    ],
    sa: [
      { q: '神经网络 b=−5, w₁=2, w₂=−1, w₃=3，输入 x₁=3, x₂=2, x₃=4。用 step 激活和 ReLU 激活分别求 y。', type: 'sa', answer: 'z = 2×3 + (−1)×2 + 3×4 − 5 = <b>11</b>。Step（hard threshold）：z > 0 → y = <b>1</b>；ReLU：y = max(0, 11) = <b>11</b>。' },
      { q: 'How many parameters to be estimated in the given MLP? (Do not forget the bias)', type: 'sa', answer: '按课件图（输入层 3 个神经元、隐层 4 个、输出层 2 个）：第一层 3×4 + 4 = 16，第二层 4×2 + 2 = 10，合计 <b>26</b> 个参数。算法：相邻层连接数 = 神经元数相乘，每层再加神经元数个 bias。' },
      { q: 'What is the limitation of vanilla RNN compared with the LSTM?', type: 'sa', answer: 'Vanilla RNN 的隐状态递推经过 tanh，回传梯度要连乘 tanh′(·)·W。tanh 饱和区导数趋 0，连乘使梯度<b>指数衰减</b>（vanishing gradient），远处时间步几乎学不到信息——即 short-term memory，无法捕捉长期依赖。LSTM 引入 cell state 与三门结构，梯度可跨多步不衰减传播，从而保留长期记忆。' },
      { q: 'State the different types of layers used in CNNs and their functionalities.', type: 'sa', answer: '① <b>Convolution layers</b>：用 filter 在输入图像/上一层 feature map 上滑动做 element-wise 相乘求和，提取空间（spatial）特征；② <b>Pooling layers</b>：用 2×2 等窗口对 feature map 分块取 max/mean，降低维度、保留关键特征、增强平移不变性（无参数）；③ <b>Fully connected layers</b>：位于网络末端，将 flatten 后的特征组合起来完成分类/预测。' },
    ],
  },
];
