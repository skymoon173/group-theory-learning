// 群论学习 - 完整内容数据
const COURSE_DATA = {
    sections: [
        {
            id: "history",
            title: "历史起源",
            icon: "history_edu",
            color: "#FF6584",
            chapters: [
                {
                    id: "polyeq",
                    title: "多项式方程的求解",
                    subtitle: "从二次到五次——群论的摇篮",
                    tags: ["history"],
                    content: `
<h2>古老的方程求解问题</h2>
<p>群论的诞生，源于人类最古老的数学追求之一：<strong>求解多项式方程</strong>。这个故事从古巴比伦时期就已经开始，跨越了数千年的数学发展。</p>
<div class="history-box">
<div class="box-title"><span class="material-icons">auto_stories</span> 历史背景</div>
<p>早在公元前2000年，古巴比伦人就已经知道如何求解二次方程。他们的泥板上记录着相当于今天求根公式的算法，虽然用的是文字而非符号。</p>
</div>
<h2>二次方程——完美的公式</h2>
<p>对于一般二次方程 $ax^2 + bx + c = 0$，我们有完美的求根公式：</p>
<div class="math-block">
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
</div>
<p>这个公式告诉我们：只要知道系数 $a, b, c$，就可以通过有限次加、减、乘、除和开平方运算，精确求出方程的根。</p>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 关键观察</div>
<p>求根公式只使用了<strong>有限次代数运算</strong>（加、减、乘、除、开方）。如果一个方程的根可以通过这样的有限次运算从系数得到，我们说这个方程<strong>可用根式求解</strong>。</p>
</div>
<h2>三次方程——卡尔达诺的突破</h2>
<p>二次方程的解法在古代就已知晓，但三次方程的求解却困扰了数学家数千年。直到16世纪，意大利数学家才取得了突破。</p>
<div class="timeline">
<div class="timeline-item"><div class="year">1515年</div><div class="event">德尔·费罗发现了缺二次项的三次方程解法，但秘而不宣</div></div>
<div class="timeline-item"><div class="year">1535年</div><div class="event">塔尔塔利亚独立发现了同类方程的解法</div></div>
<div class="timeline-item"><div class="year">1545年</div><div class="event">卡尔达诺在《大术》中发表了三次方程的一般解法</div></div>
</div>
<p>对于一般三次方程 $x^3 + px + q = 0$，卡尔达诺公式给出：</p>
<div class="math-block">
$$x = \\sqrt[3]{-\\frac{q}{2} + \\sqrt{\\frac{q^2}{4} + \\frac{p^3}{27}}} + \\sqrt[3]{-\\frac{q}{2} - \\sqrt{\\frac{q^2}{4} + \\frac{p^3}{27}}}$$
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 示例</div>
<p>求解方程 $x^3 - 6x + 4 = 0$</p>
<p>这里 $p = -6$，$q = 4$，代入公式：</p>
<div class="math-block">
$$\\Delta = \\frac{q^2}{4} + \\frac{p^3}{27} = \\frac{16}{4} + \\frac{-216}{27} = 4 - 8 = -4$$
</div>
<p>判别式为负数，这意味着方程有三个不同的实根，但公式中却出现了虚数！这就是著名的<strong>"不可约情形"</strong>，它迫使数学家正视虚数的存在。</p>
</div>
<h2>四次方程——费拉里的方法</h2>
<p>卡尔达诺的学生费拉里很快将方法推广到了四次方程。费拉里通过巧妙的代换，将四次方程的求解归结为先解一个三次方程（预解三次方程），再解两个二次方程。</p>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 模式浮现</div>
<p>到16世纪中叶，数学家已经能够用根式求解一次、二次、三次和四次方程。一个自然的疑问产生了：<strong>五次方程也能用根式求解吗？</strong></p>
</div>
<h2>五次方程——两百年悬案</h2>
<div class="timeline">
<div class="timeline-item"><div class="year">1770年</div><div class="event">拉格朗日发表《关于代数方程解的思考》，发现根的置换是关键</div></div>
<div class="timeline-item"><div class="year">1799年</div><div class="event">鲁菲尼给出五次方程不可根式求解的证明，但证明有漏洞</div></div>
<div class="timeline-item"><div class="year">1824年</div><div class="event">阿贝尔给出严格证明：一般五次方程不可用根式求解</div></div>
<div class="timeline-item"><div class="year">1832年</div><div class="event">伽罗瓦建立完整理论，给出判定任意方程可否根式求解的充要条件</div></div>
</div>
<div class="history-box">
<div class="box-title"><span class="material-icons">person</span> 伽罗瓦——悲剧天才</div>
<p>埃瓦里斯特·伽罗瓦（1811-1832）是数学史上最富传奇色彩的人物之一。他在21岁时因决斗而英年早逝，但在决斗前夜写下的手稿中，他创立了群论的核心思想，彻底解决了方程根式可解性问题。</p>
</div>
<p>伽罗瓦的伟大洞见是：<strong>方程根式可解性取决于其根的对称性——也就是根之间的置换所构成的群的结构</strong>。</p>
`
                },
                {
                    id: "lagrange-insight",
                    title: "拉格朗日的洞察",
                    subtitle: "置换——隐藏在方程背后的结构",
                    tags: ["history", "theory"],
                    content: `
<h2>拉格朗日的预解式方法</h2>
<p>1770年，拉格朗日发表了划时代的论文。他不是去寻找新的求根技巧，而是追问：<strong>已知的2、3、4次方程解法，为什么能成功？</strong></p>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 拉格朗日的核心发现</div>
<p>所有已知的求根方法，本质上都依赖于<strong>根的置换</strong>。求根公式中的根式运算，对应着对根的集合进行某种对称操作。</p>
</div>
<h2>预解式的概念</h2>
<p>设 $n$ 次方程的根为 $x_1, x_2, \\ldots, x_n$。拉格朗日考虑：</p>
<div class="math-block">
$$t = x_1 + \\omega x_2 + \\omega^2 x_3 + \\cdots + \\omega^{n-1} x_n$$
</div>
<p>其中 $\\omega$ 是 $n$ 次单位根。这个 $t$ 被称为<strong>拉格朗日预解式</strong>。</p>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 三次方程的预解式</div>
<p>设根为 $x_1, x_2, x_3$，令 $\\omega = e^{2\\pi i/3}$，则预解式为：</p>
<div class="math-block">
$$t = x_1 + \\omega x_2 + \\omega^2 x_3$$
</div>
<p>关键观察：当我们对根做置换时，$t^3$ 只有两种不同的取值！这意味着 $t^3$ 可以用方程的系数表达。</p>
</div>
<h2>为什么五次方程不同？</h2>
<p>拉格朗日的方法在2、3、4次方程中成功，是因为这些方程的根的置换群具有特殊的结构。但对于5次方程，5个根的置换群 $S_5$ 的结构<strong>过于复杂</strong>。</p>
<div class="math-block">
$$|S_2| = 2, \\quad |S_3| = 6, \\quad |S_4| = 24, \\quad |S_5| = 120$$
</div>
<p>关键区别在于：$S_5$ 包含一个<strong>不可分解的</strong>子群 $A_5$（5次交错群），它是一个<strong>非交换简单群</strong>。正是这个"不可分解性"阻碍了根式求解。</p>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 拉格朗日遗产</div>
<p>虽然拉格朗日没有完全解决五次方程问题，但他指明了方向：<strong>理解方程的解，需要理解根的置换群的结构</strong>。</p>
</div>
`
                },
                {
                    id: "galois-story",
                    title: "伽罗瓦的革命",
                    subtitle: "从方程求解到群论的诞生",
                    tags: ["history"],
                    content: `
<h2>决斗前夜的手稿</h2>
<p>1832年5月29日深夜，一位20岁的法国青年在烛光下奋笔疾书。他知道第二天清晨将面对一场可能致命的决斗，他必须把脑海中最重要的数学思想记录下来。他在手稿边缘反复写道：<strong>"我没有时间了"</strong>。</p>
<p>这个青年就是埃瓦里斯特·伽罗瓦。他写下的那些思想，后来被称为<strong>伽罗瓦理论</strong>——现代代数学的基石之一。</p>
<div class="history-box">
<div class="box-title"><span class="material-icons">person</span> 伽罗瓦生平</div>
<ul>
<li><strong>1811年</strong>：出生于法国巴黎郊区</li>
<li><strong>1827年</strong>（16岁）：开始研究方程论，提交论文被柯西遗失</li>
<li><strong>1829年</strong>：父亲自杀，报考巴黎综合理工学校失败</li>
<li><strong>1830年</strong>：提交论文给法国科学院，被傅里叶带回审阅，但傅里叶不久去世</li>
<li><strong>1831年</strong>：第三次提交论文，被泊松以"不够清晰"为由退回</li>
<li><strong>1832年5月30日</strong>：在决斗中受重伤，次日去世，年仅20岁</li>
</ul>
</div>
<h2>伽罗瓦的核心思想</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 伽罗瓦理论的核心</div>
<p>对于多项式方程 $f(x) = 0$：</p>
<ol>
<li>构造方程的<strong>伽罗瓦群</strong> $G$：根的所有保持代数关系不变的置换</li>
<li>分析 $G$ 的结构：寻找 $G$ 的子群链</li>
<li>方程可用根式求解 $\\iff$ 伽罗瓦群 $G$ 是<strong>可解群</strong></li>
</ol>
</div>
<h2>可解群——根式求解的代数条件</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 可解群</div>
<p>群 $G$ 称为<strong>可解群</strong>，如果存在子群链：</p>
<div class="math-block">
$$\\{e\\} = G_0 \\triangleleft G_1 \\triangleleft \\cdots \\triangleleft G_k = G$$
</div>
<p>其中每个 $G_{i-1}$ 是 $G_i$ 的<strong>正规子群</strong>，且每个商群 $G_i/G_{i-1}$ 都是<strong>交换群</strong>。</p>
</div>
<p>这个定义的深刻之处在于：子群链中的每一步"商群是交换群"，恰好对应着求根公式中的一次根式运算！</p>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 为什么五次方程不可根式求解</div>
<p>一般五次方程的伽罗瓦群是 $S_5$。$S_5$ 的唯一非平凡正规子群是 $A_5$，而 $A_5$ 是一个<strong>非交换简单群</strong>——它没有非平凡正规子群。</p>
<p>因此，$S_5$ 的子群链在 $A_5$ 处"卡住"了，无法继续分解为交换商群。所以 $S_5$ 不是可解群，一般五次方程不可根式求解。</p>
</div>
<h2>从方程论到群论</h2>
<p>伽罗瓦引入的概念——<strong>群、正规子群、商群、同构</strong>——构成了现代群论的基本框架。更重要的是，他展示了一种全新的数学思维方式：</p>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 结构主义思维</div>
<p>不要孤立地研究个别的数学对象，而要研究对象之间的<strong>关系</strong>和<strong>结构</strong>。保持这些关系不变的变换（群）才是理解数学本质的关键。</p>
</div>
`
                }
            ]
        },
        {
            id: "foundations",
            title: "基础理论",
            icon: "foundation",
            color: "#6C63FF",
            chapters: [
                {
                    id: "group-definition",
                    title: "群的定义",
                    subtitle: "四种公理——对称性的数学语言",
                    tags: ["theory"],
                    content: `
<h2>从直觉到公理</h2>
<p>置换具有一些共同的性质——它们可以复合、有逆运算、复合满足结合律。这些共性被抽象出来，就形成了<strong>群</strong>的定义。</p>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 群的定义</div>
<p>一个<strong>群</strong> $(G, \\cdot)$ 是一个集合 $G$ 配上一个二元运算 $\\cdot$，满足四条公理：</p>
<ol>
<li><strong>封闭性</strong>：$\\forall a, b \\in G$，有 $a \\cdot b \\in G$</li>
<li><strong>结合律</strong>：$(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$</li>
<li><strong>单位元</strong>：$\\exists e \\in G$，使得 $e \\cdot a = a \\cdot e = a$</li>
<li><strong>逆元</strong>：$\\forall a \\in G$，$\\exists a^{-1} \\in G$，使得 $a \\cdot a^{-1} = e$</li>
</ol>
</div>
<h2>四条公理的直观含义</h2>
<div class="derivation-step"><div class="step-num">1</div><div class="step-content"><strong>封闭性</strong>：群中两个元素运算的结果仍在群中。<div class="step-reason">类比：整数加法的结果仍是整数，但整数除法不一定</div></div></div>
<div class="derivation-step"><div class="step-num">2</div><div class="step-content"><strong>结合律</strong>：运算的顺序（加括号的方式）不影响结果。<div class="step-reason">注意：结合律不要求交换律！</div></div></div>
<div class="derivation-step"><div class="step-num">3</div><div class="step-content"><strong>单位元</strong>：存在一个"什么都不做"的元素。<div class="step-reason">单位元是唯一的：若 $e_1, e_2$ 都是单位元，则 $e_1 = e_1 \\cdot e_2 = e_2$</div></div></div>
<div class="derivation-step"><div class="step-num">4</div><div class="step-content"><strong>逆元</strong>：每个元素都可以"撤销"。<div class="step-reason">逆元也是唯一的</div></div></div>
<h2>群的典型例子</h2>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 例1：整数加法群 $(\\mathbb{Z}, +)$</div>
<ul>
<li>集合：所有整数 $\\mathbb{Z}$</li>
<li>运算：加法 $+$</li>
<li>单位元：$0$</li>
<li>逆元：$a$ 的逆元是 $-a$</li>
<li>这是一个<strong>无限交换群</strong></li>
</ul>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 例2：模 $n$ 加法群 $(\\mathbb{Z}_n, +)$</div>
<p>$\\mathbb{Z}_4 = \\{0, 1, 2, 3\\}$ 的群表：</p>
<div class="group-table-container">
<table class="group-table">
<tr><th>+</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
<tr><th>0</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>1</th><td>1</td><td>2</td><td>3</td><td>0</td></tr>
<tr><th>2</th><td>2</td><td>3</td><td>0</td><td>1</td></tr>
<tr><th>3</th><td>3</td><td>0</td><td>1</td><td>2</td></tr>
</table>
</div>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 例3：正三角形的对称群 $D_3$</div>
<p>正三角形的所有对称操作构成一个6阶群：</p>
<div class="group-table-container">
<table class="group-table">
<tr><th>·</th><th>e</th><th>r</th><th>r²</th><th>s</th><th>sr</th><th>sr²</th></tr>
<tr><th>e</th><td>e</td><td>r</td><td>r²</td><td>s</td><td>sr</td><td>sr²</td></tr>
<tr><th>r</th><td>r</td><td>r²</td><td>e</td><td>sr²</td><td>s</td><td>sr</td></tr>
<tr><th>r²</th><td>r²</td><td>e</td><td>r</td><td>sr</td><td>sr²</td><td>s</td></tr>
<tr><th>s</th><td>s</td><td>sr</td><td>sr²</td><td>e</td><td>r</td><td>r²</td></tr>
<tr><th>sr</th><td>sr</td><td>sr²</td><td>s</td><td>r²</td><td>e</td><td>r</td></tr>
<tr><th>sr²</th><td>sr²</td><td>s</td><td>sr</td><td>r</td><td>r²</td><td>e</td></tr>
</table>
</div>
<p>注意：$r \\cdot s = sr^2 \\neq s \\cdot r = sr$，所以 $D_3$ 是<strong>非交换群</strong>！</p>
</div>
<h2>基本性质</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 群的基本性质</div>
<ol>
<li><strong>消去律</strong>：$ab = ac \\Rightarrow b = c$</li>
<li><strong>方程可解</strong>：$ax = b$ 有唯一解</li>
<li><strong>逆元的逆</strong>：$(a^{-1})^{-1} = a$</li>
<li><strong>乘积的逆</strong>：$(ab)^{-1} = b^{-1}a^{-1}$</li>
</ol>
</div>
<div class="proof-box">
<div class="box-title"><span class="material-icons">rule</span> 乘积逆元的证明</div>
<div class="derivation-step"><div class="step-num">1</div><div class="step-content">计算 $(ab)(b^{-1}a^{-1})$</div></div>
<div class="derivation-step"><div class="step-num">2</div><div class="step-content">$(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = aa^{-1} = e$<div class="step-reason">结合律 + 逆元定义</div></div></div>
<div class="derivation-step"><div class="step-num">3</div><div class="step-content">同理 $(b^{-1}a^{-1})(ab) = e$，由唯一性得 $(ab)^{-1} = b^{-1}a^{-1}$ ✓</div></div>
</div>
`
                },
                {
                    id: "subgroups",
                    title: "子群与陪集",
                    subtitle: "群内部的层次结构",
                    tags: ["theory", "proof"],
                    content: `
<h2>子群——群中的群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 子群</div>
<p>设 $(G, \\cdot)$ 是群，$H \\subseteq G$。如果 $(H, \\cdot)$ 本身也构成群，则称 $H$ 是 $G$ 的<strong>子群</strong>，记作 $H \\leq G$。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 子群判定定理</div>
<p>$H \\subseteq G$ 是子群 $\\iff$ $\\forall a, b \\in H$，有 $ab^{-1} \\in H$。</p>
</div>
<h2>陪集——群对子群的"平移"</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 陪集</div>
<p>设 $H \\leq G$，$g \\in G$。</p>
<ul>
<li><strong>左陪集</strong>：$gH = \\{gh : h \\in H\\}$</li>
<li><strong>右陪集</strong>：$Hg = \\{hg : h \\in H\\}$</li>
</ul>
</div>
<h2>拉格朗日定理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 拉格朗日定理</div>
<p>设 $G$ 是有限群，$H \\leq G$，则 $|H| \\mid |G|$。</p>
</div>
<div class="proof-box">
<div class="box-title"><span class="material-icons">rule</span> 证明</div>
<div class="derivation-step"><div class="step-num">1</div><div class="step-content">$G$ 被分解为不相交的左陪集之并：$G = g_1H \\cup g_2H \\cup \\cdots \\cup g_kH$</div></div>
<div class="derivation-step"><div class="step-num">2</div><div class="step-content">每个左陪集的大小为 $|H|$（映射 $h \\mapsto g_ih$ 是双射）</div></div>
<div class="derivation-step"><div class="step-num">3</div><div class="step-content">因此 $|G| = k \\cdot |H|$，即 $|H|$ 整除 $|G|$ ✓</div></div>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 重要推论</div>
<ol>
<li>每个元素的阶整除群的阶：$|a| \\mid |G|$</li>
<li>素数阶群必为循环群</li>
<li>费马小定理：$a^{p-1} \\equiv 1 \\pmod{p}$</li>
</ol>
</div>
<div class="proof-box">
<div class="box-title"><span class="material-icons">rule</span> 费马小定理的群论证明</div>
<div class="derivation-step"><div class="step-num">1</div><div class="step-content">考虑群 $(\\mathbb{Z}_p^*, \\times)$，$|\\mathbb{Z}_p^*| = p - 1$</div></div>
<div class="derivation-step"><div class="step-num">2</div><div class="step-content">由拉格朗日定理，$a$ 的阶整除 $p-1$</div></div>
<div class="derivation-step"><div class="step-num">3</div><div class="step-content">设 $a$ 的阶为 $d$，则 $a^{p-1} = (a^d)^{(p-1)/d} = 1$ ✓</div></div>
</div>
`
                },
                {
                    id: "normal-quotient",
                    title: "正规子群与商群",
                    subtitle: "群的除法运算",
                    tags: ["theory", "proof"],
                    content: `
<h2>正规子群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 正规子群</div>
<p>设 $H \\leq G$。如果对任意 $g \\in G$，有 $gH = Hg$，则称 $H$ 是 $G$ 的<strong>正规子群</strong>，记作 $H \\triangleleft G$。</p>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 正规与非正规</div>
<p>在 $D_3$ 中：$H = \\{e, r, r^2\\}$ 是正规子群（$gH = Hg$），$K = \\{e, s\\}$ 不是（$rK \\neq Kr$）。</p>
</div>
<h2>商群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 商群</div>
<p>设 $H \\triangleleft G$。商群 $G/H$ 的元素是 $H$ 的所有陪集，运算：$(aH)(bH) = (ab)H$。</p>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 示例</div>
<p>$\\mathbb{Z}/4\\mathbb{Z} = \\{\\bar{0}, \\bar{1}, \\bar{2}, \\bar{3}\\} \\cong \\mathbb{Z}_4$</p>
</div>
<h2>简单群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 简单群</div>
<p>没有非平凡正规子群的群称为<strong>简单群</strong>，在群论中的地位类似于素数在数论中的地位。</p>
</div>
<p>例子：素数阶循环群、$A_n$（$n \\geq 5$）都是简单群。$A_5$ 是最小的非交换简单群，阶为60。</p>
`
                },
                {
                    id: "homomorphism",
                    title: "同态与同构",
                    subtitle: "群之间的结构保持映射",
                    tags: ["theory", "proof"],
                    content: `
<h2>同态</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 群同态</div>
<p>映射 $\\varphi: G \\to H$ 称为<strong>同态</strong>，如果 $\\varphi(a \\cdot b) = \\varphi(a) * \\varphi(b)$。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 性质</div>
<ol>
<li>$\\varphi(e_G) = e_H$</li>
<li>$\\varphi(a^{-1}) = \\varphi(a)^{-1}$</li>
<li>$\\ker\\varphi \\triangleleft G$，$\\text{Im}\\varphi \\leq H$</li>
<li>$\\varphi$ 单射 $\\iff$ $\\ker\\varphi = \\{e\\}$</li>
</ol>
</div>
<h2>同构</h2>
<p>双射的同态称为<strong>同构</strong>，记作 $G \\cong H$。同构的两个群结构完全相同。</p>
<h2>同态基本定理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 第一同构定理</div>
<p>设 $\\varphi: G \\to H$ 是满同态，则 $G / \\ker\\varphi \\cong H$。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 第二同构定理</div>
<p>$H \\leq G$，$N \\triangleleft G$：$H/(H \\cap N) \\cong HN/N$</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 第三同构定理</div>
<p>$K \\triangleleft G$，$K \\leq N \\triangleleft G$：$(G/K)/(N/K) \\cong G/N$</p>
</div>
`
                },
                {
                    id: "cyclic-groups",
                    title: "循环群",
                    subtitle: "最简单也最基本",
                    tags: ["theory"],
                    content: `
<h2>循环群的定义</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 循环群</div>
<p>群 $G$ 称为<strong>循环群</strong>，如果存在 $g \\in G$，使得 $G = \\langle g \\rangle = \\{g^n : n \\in \\mathbb{Z}\\}$。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 分类定理</div>
<ol>
<li>无限循环群 $\\cong \\mathbb{Z}$</li>
<li>$n$ 阶循环群 $\\cong \\mathbb{Z}_n$</li>
<li>循环群的子群都是循环群</li>
<li>$n$ 阶循环群的子群与 $n$ 的正因子一一对应</li>
<li>元素 $g^k$ 的阶为 $n/\\gcd(k,n)$</li>
<li>生成元个数为 $\\varphi(n)$</li>
</ol>
</div>
`
                },
                {
                    id: "permutation-groups",
                    title: "置换群与凯莱定理",
                    subtitle: "群论的起源与普遍性",
                    tags: ["theory"],
                    content: `
<h2>对称群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 对称群</div>
<p>$\\{1, 2, \\ldots, n\\}$ 上所有置换构成<strong> $n$ 次对称群</strong> $S_n$，$|S_n| = n!$。</p>
</div>
<p>置换可用轮换表示：$\\sigma = (1\\;2\\;5\\;4)(3)$ 表示1→2→5→4→1，3不动。</p>
<h2>交错群</h2>
<p>所有偶置换构成正规子群 $A_n$，$|A_n| = n!/2$。</p>
<h2>凯莱定理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 凯莱定理</div>
<p>每个群都同构于某个置换群的子群。$n$ 阶群同构于 $S_n$ 的某个子群。</p>
</div>
<div class="proof-box">
<div class="box-title"><span class="material-icons">rule</span> 证明思路</div>
<p>对每个 $g \\in G$，定义左平移 $\\lambda_g(x) = gx$。$\\lambda_g$ 是双射，映射 $\\varphi(g) = \\lambda_g$ 是 $G$ 到 $S_G$ 的单同态。</p>
</div>
`
                },
                {
                    id: "direct-product",
                    title: "直积与有限阿贝尔群",
                    subtitle: "群的组合与分解",
                    tags: ["theory"],
                    content: `
<h2>直积</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 直积</div>
<p>$G_1 \\times G_2 = \\{(g_1, g_2)\\}$，运算：$(g_1, g_2)(h_1, h_2) = (g_1h_1, g_2h_2)$</p>
</div>
<h2>有限阿贝尔群基本定理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 基本定理</div>
<p>每个有限阿贝尔群 $\\cong \\mathbb{Z}_{d_1} \\times \\cdots \\times \\mathbb{Z}_{d_k}$，其中 $d_1 \\mid d_2 \\mid \\cdots \\mid d_k$。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 中国剩余定理</div>
<p>$\\gcd(m,n) = 1 \\Rightarrow \\mathbb{Z}_{mn} \\cong \\mathbb{Z}_m \\times \\mathbb{Z}_n$</p>
</div>
`
                }
            ]
        },
        {
            id: "advanced",
            title: "进阶理论",
            icon: "trending_up",
            color: "#4CAF50",
            chapters: [
                {
                    id: "group-actions",
                    title: "群作用",
                    subtitle: "群如何作用于集合",
                    tags: ["theory"],
                    content: `
<h2>群作用</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 群作用</div>
<p>群 $G$ 在集合 $X$ 上的作用：$G \\times X \\to X$，满足 $e \\cdot x = x$ 和 $(gh) \\cdot x = g \\cdot (h \\cdot x)$。</p>
</div>
<h2>轨道与稳定子</h2>
<p><strong>轨道</strong>：$\\text{Orb}(x) = \\{g \\cdot x : g \\in G\\}$</p>
<p><strong>稳定子</strong>：$\\text{Stab}(x) = \\{g \\in G : g \\cdot x = x\\}$</p>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 轨道-稳定子定理</div>
<p>$|G| = |\\text{Orb}(x)| \\cdot |\\text{Stab}(x)|$</p>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 正方体的旋转</div>
<p>正方体有24个旋转对称。一个顶点的轨道大小为8，稳定子大小为3。验证：$24 = 8 \\times 3$ ✓</p>
</div>
<h2>Burnside引理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> Burnside引理</div>
<p>轨道个数 $= \\frac{1}{|G|} \\sum_{g \\in G} |X^g|$，其中 $X^g$ 是 $g$ 的不动点集。</p>
</div>
<div class="application-box">
<div class="box-title"><span class="material-icons">apps</span> 项链计数</div>
<p>3种颜色6颗珠的项链（旋转等价），有多少种？</p>
<div class="math-block">
$$\\frac{1}{6}(3^6 + 3 + 9 + 27 + 9 + 3) = \\frac{780}{6} = 130$$
</div>
</div>
`
                },
                {
                    id: "sylow-theorems",
                    title: "西罗定理",
                    subtitle: "有限群结构的基石",
                    tags: ["theory", "proof"],
                    content: `
<h2>西罗定理</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 西罗 $p$-子群</div>
<p>设 $|G| = p^a m$（$p \\nmid m$），$G$ 的 $p^a$ 阶子群称为<strong>西罗 $p$-子群</strong>。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 西罗第一定理</div>
<p>西罗 $p$-子群一定存在。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 西罗第二定理</div>
<ol>
<li>任意两个西罗 $p$-子群互相共轭</li>
<li>西罗 $p$-子群的个数 $n_p \\equiv 1 \\pmod{p}$ 且 $n_p \\mid m$</li>
</ol>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 56阶群不是简单群</div>
<p>$|G| = 56 = 2^3 \\times 7$。$n_7 = 1$ 或 $8$。若 $n_7 = 1$，西罗7-子群正规。若 $n_7 = 8$，8个西罗7-子群提供48个7阶元素，只剩8个元素给西罗2-子群，唯一因此正规。故56阶群一定不是简单群。</p>
</div>
`
                },
                {
                    id: "solvable-groups",
                    title: "可解群与伽罗瓦理论",
                    subtitle: "方程可解性的代数判据",
                    tags: ["theory"],
                    content: `
<h2>可解群</h2>
<div class="definition-box">
<div class="box-title"><span class="material-icons">lightbulb</span> 可解群</div>
<p>群 $G$ 是<strong>可解群</strong>，如果存在子群链 $\\{e\\} = G_0 \\triangleleft G_1 \\triangleleft \\cdots \\triangleleft G_k = G$，每个商群 $G_i/G_{i-1}$ 是交换群。</p>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 性质</div>
<ol>
<li>交换群都是可解群</li>
<li>可解群的子群和商群都可解</li>
<li>$S_n$ 当 $n \\geq 5$ 时不可解（因为 $A_5$ 是简单非交换群）</li>
</ol>
</div>
<h2>伽罗瓦理论基本定理</h2>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 核心定理</div>
<p>多项式方程 $f(x) = 0$ 可用根式求解 $\\iff$ 其伽罗瓦群 $\\text{Gal}(E/F)$ 是可解群。</p>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 五次方程</div>
<p>一般五次方程的伽罗瓦群是 $S_5$。$S_5' = A_5$，$A_5' = A_5 \\neq \\{e\\}$，故 $S_5$ 不可解，一般五次方程不可根式求解。</p>
<p>但 $x^5 - 1 = 0$ 的伽罗瓦群是 $\\mathbb{Z}_4$（可解），所以可用根式求解。</p>
</div>
`
                }
            ]
        },
        {
            id: "applications",
            title: "群论应用",
            icon: "apps",
            color: "#00BCD4",
            chapters: [
                {
                    id: "cryptography",
                    title: "密码学",
                    subtitle: "群论守护信息安全",
                    tags: ["application"],
                    content: `
<h2>RSA加密</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">lock</span> RSA算法</div>
<ol>
<li>选两个大素数 $p, q$，计算 $n = pq$</li>
<li>计算 $\\varphi(n) = (p-1)(q-1)$（群 $\\mathbb{Z}_n^*$ 的阶）</li>
<li>选 $e$ 满足 $\\gcd(e, \\varphi(n)) = 1$</li>
<li>计算 $d$ 满足 $ed \\equiv 1 \\pmod{\\varphi(n)}$（$d$ 是 $e$ 在群中的逆元）</li>
</ol>
<p>加密：$c = m^e \\pmod{n}$，解密：$m = c^d \\pmod{n}$</p>
</div>
<div class="proof-box">
<div class="box-title"><span class="material-icons">rule</span> 解密正确性</div>
<p>$c^d = m^{ed} = m^{1+k\\varphi(n)} = m \\cdot (m^{\\varphi(n)})^k$</p>
<p>由欧拉定理（拉格朗日定理推论）：$m^{\\varphi(n)} \\equiv 1 \\pmod{n}$，故 $c^d \\equiv m$ ✓</p>
</div>
<h2>椭圆曲线密码</h2>
<p>椭圆曲线 $y^2 = x^3 + ax + b$ 上的点在特定运算下构成<strong>阿贝尔群</strong>。256位椭圆曲线密钥 ≈ 3072位RSA密钥的安全强度。</p>
<h2>Diffie-Hellman密钥交换</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">vpn_key</span> DH协议</div>
<ol>
<li>约定循环群 $G = \\langle g \\rangle$</li>
<li>Alice发送 $g^a$，Bob发送 $g^b$</li>
<li>共享密钥：$g^{ab}$</li>
</ol>
<p>窃听者知道 $g, g^a, g^b$，但无法计算 $g^{ab}$（离散对数问题）。</p>
</div>
`
                },
                {
                    id: "crystallography",
                    title: "晶体学与化学",
                    subtitle: "对称性决定物质结构",
                    tags: ["application"],
                    content: `
<h2>晶体对称性</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">diamond</span> 晶体学基本定理</div>
<p>三维空间中只有<strong>32个晶体学点群</strong>和<strong>230个空间群</strong>。自然界中所有可能的晶体对称性类型只有230种！</p>
</div>
<h2>分子对称性</h2>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 水分子 H₂O</div>
<p>属于 $C_{2v}$ 点群，同构于 $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$（Klein四元群）。</p>
</div>
<div class="example-box">
<div class="box-title"><span class="material-icons">calculate</span> 甲烷 CH₄</div>
<p>属于 $T_d$ 点群（正四面体群），同构于 $S_4$，包含24个元素。</p>
</div>
<h2>光谱选择定则</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">science</span> 群论与光谱</div>
<p>红外活性 $\\iff$ 振动模式属于与偶极矩相同的不可约表示。拉曼活性 $\\iff$ 属于与极化率相同的不可约表示。仅凭群论分析就能预测分子光谱！</p>
</div>
`
                },
                {
                    id: "physics",
                    title: "物理学",
                    subtitle: "对称性是物理定律的灵魂",
                    tags: ["application"],
                    content: `
<h2>诺特定理</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">science</span> 对称性 → 守恒律</div>
<div class="group-table-container">
<table class="group-table">
<tr><th>对称性（群）</th><th>守恒律</th></tr>
<tr><td>时间平移</td><td>能量守恒</td></tr>
<tr><td>空间平移</td><td>动量守恒</td></tr>
<tr><td>空间旋转 $SO(3)$</td><td>角动量守恒</td></tr>
<tr><td>规范对称性 $U(1)$</td><td>电荷守恒</td></tr>
<tr><td>$SU(3)$</td><td>色荷守恒</td></tr>
</table>
</div>
</div>
<h2>标准模型</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">science</span> 规范群</div>
<p>标准模型的规范群：$SU(3) \\times SU(2) \\times U(1)$</p>
<ul>
<li>$SU(3)$：强相互作用，8种胶子</li>
<li>$SU(2) \\times U(1)$：电弱相互作用，W±、Z⁰和光子</li>
</ul>
</div>
<h2>八重道——群论预言新粒子</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">science</span> 盖尔曼的预言</div>
<p>1961年，盖尔曼利用 $SU(3)$ 群的表示对强子进行分类，发现粒子按群表示排列成优美的图案（八重态、十重态）。</p>
<p>他预言十重态中缺失的粒子 $\\Omega^-$ 的性质，1964年实验发现了这个粒子！这是群论预言新粒子的经典案例。</p>
</div>
`
                },
                {
                    id: "rubiks-cube",
                    title: "魔方与拼图",
                    subtitle: "群论在游戏中的体现",
                    tags: ["application"],
                    content: `
<h2>魔方群</h2>
<p>三阶魔方的所有合法操作构成一个群，称为<strong>魔方群</strong>。</p>
<div class="application-box">
<div class="box-title"><span class="material-icons">extension</span> 魔方群的结构</div>
<p>魔方群的阶为：</p>
<div class="math-block">
$$|G| = \\frac{8! \\times 3^7 \\times 12! \\times 2^{10}}{2} \\approx 4.3 \\times 10^{19}$$
</div>
<p>这个巨大的数字解释了为什么魔方有这么多不同的状态！</p>
<ul>
<li>$8!$：8个角块的排列方式</li>
<li>$3^7$：7个角块的朝向（第8个由前7个决定）</li>
<li>$12!$：12个棱块的排列方式</li>
<li>$2^{10}$：10个棱块的朝向（第11个由前10个决定）</li>
<li>除以2：奇偶性约束（角块和棱块的排列奇偶性必须相同）</li>
</ul>
</div>
<div class="theorem-box">
<div class="box-title"><span class="material-icons">stars</span> 上帝之数</div>
<p>2010年证明：任何魔方状态都可以在<strong>20步</strong>内还原。这个最小步数被称为"上帝之数"。</p>
<p>证明过程中大量使用了群论中的陪集分解和对称性分析。</p>
</div>
<h2>15拼图</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">extension</span> 15拼图的可解性</div>
<p>15拼图的所有可达状态恰好构成 $A_{15}$（15次交错群）的一个子群。这意味着：</p>
<ul>
<li>如果初始状态对应偶置换，则拼图可解</li>
<li>如果初始状态对应奇置换，则拼图不可解</li>
</ul>
<p>这就是为什么随机打乱的15拼图有一半的情况是无解的！</p>
</div>
`
                },
                {
                    id: "more-applications",
                    title: "更多应用",
                    subtitle: "群论无处不在",
                    tags: ["application"],
                    content: `
<h2>编码理论</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">code</span> 纠错码</div>
<p>群论是编码理论的数学基础。线性码（如Hamming码、Reed-Solomon码）都是有限域上的向量空间，其自同构群决定了码的性能。</p>
<p>CD、DVD、QR码、深空通信都依赖群论设计的纠错码。</p>
</div>
<h2>音乐理论</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">music_note</span> 音程与和弦</div>
<p>12个半音在移调运算下构成循环群 $\\mathbb{Z}_{12}$。和弦的转位、调式的转换都可以用群论描述。</p>
<p>新黎曼理论（Neo-Riemannian theory）用群论分析浪漫主义音乐中和弦的变换关系。</p>
</div>
<h2>计算机图形学</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">3d_rotation</span> 旋转与变换</div>
<p>3D旋转由群 $SO(3)$ 描述。四元数群 $\\{\\pm 1, \\pm i, \\pm j, \\pm k\\}$ 提供了避免万向锁的旋转表示方法。</p>
<p>欧拉角、旋转矩阵、四元数之间的转换本质上都是群的不同表示之间的转换。</p>
</div>
<h2>数论</h2>
<div class="application-box">
<div class="box-title"><span class="material-icons">functions</span> 类域论</div>
<p>类域论是代数数论的核心，它将数域的阿贝尔扩张与理想类群联系起来——这是伽罗瓦理论在数论中的深刻应用。</p>
<p>费马大定理的证明（Wiles, 1995）本质上就是证明了某些椭圆曲线的伽罗瓦表示具有特定性质。</p>
</div>
`
                }
            ]
        }
    ]
};
