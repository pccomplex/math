// ===== بيانات تمارين الهندسة المستوية (مستوى متقدّم) =====
// كل عنصر: { title, level:'hard'|'mid', q, given, svg, sol }
// الرسوم SVG مضمّنة كنصوص. الإحداثيات بالبكسل.

const GEO = [
// ========================================================
{
  section: '🔺 المثلثات: التطابق والمثلث المتساوي الساقين',
  items: [
  {
    title: 'نقطتان على ساقي مثلث متساوي الساقين',
    level: 'mid',
    q: 'في المثلث المتساوي الساقين الذي فيه <span class="math">AB = AC</span>، نقطتان <span class="math">D</span> على <span class="math">AB</span> و<span class="math">E</span> على <span class="math">AC</span> بحيث <span class="math">BD = CE</span>. أثبت أنّ <span class="math">BE = CD</span>، وأنّ المثلث الناتج عند تقاطعهما متساوي الساقين.',
    given: '<b>معطى:</b> <span class="math">AB = AC</span> ، <span class="math">BD = CE</span>.',
    svg: `<svg width="260" height="230" viewBox="0 0 260 230">
      <polygon points="130,25 40,195 220,195" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="40" y1="195" x2="175" y2="110" stroke="#fbbf24" stroke-width="1.6"/>
      <line x1="220" y1="195" x2="85" y2="110" stroke="#fbbf24" stroke-width="1.6"/>
      <circle cx="85" cy="110" r="3.5" fill="#22d3ee"/><text x="66" y="110" fill="#e2e8f0" font-size="13">D</text>
      <circle cx="175" cy="110" r="3.5" fill="#22d3ee"/><text x="182" y="110" fill="#e2e8f0" font-size="13">E</text>
      <text x="126" y="18" fill="#e2e8f0" font-size="14">A</text>
      <text x="24" y="205" fill="#e2e8f0" font-size="14">B</text>
      <text x="226" y="205" fill="#e2e8f0" font-size="14">C</text>
      <text x="120" y="165" fill="#94a3b8" font-size="12">M</text>
    </svg>`,
    sol: `نثبت تطابق <span class="m">△BDC ≅ △CEB</span>:<ol>
      <li><span class="m">BD = CE</span> (معطى)</li>
      <li>الزاويتان عند القاعدة متساويتان <span class="m">∠DBC = ∠ECB</span> (زاويتا قاعدة متساوي الساقين)</li>
      <li><span class="m">BC</span> ضلع مشترك</li>
      <li>إذن <span class="m">△BDC ≅ △CEB</span> (ضلع-زاوية-ضلع) ⟸ ومنه <span class="m">CD = BE</span>.</li></ol>
      ولأنّ <span class="m">∠DCB = ∠EBC</span> (من التطابق) فإنّ المثلث <span class="m">△MBC</span> (M نقطة التقاطع) متساوي الساقين لأنّ زاويتي قاعدته متساويتان ⟸ <span class="m">MB = MC</span>.`
  },
  {
    title: 'منصّفان متساويان ⟵ مثلث متساوي الساقين',
    level: 'hard',
    q: 'في المثلث <span class="math">ABC</span>، <span class="math">CH</span> و<span class="math">BF</span> متوسطان للساقين <span class="math">AB</span> و<span class="math">AC</span> على الترتيب ويتقاطعان في <span class="math">M</span>. إذا كان <span class="math">AB = AC</span> فأثبت أنّ <span class="math">△HBC ≅ △FCB</span> وأنّ <span class="math">MB = MC</span>.',
    given: '<b>معطى:</b> <span class="math">AB = AC</span> ، <span class="math">CH</span> متوسط لـ<span class="math">AB</span> ، <span class="math">BF</span> متوسط لـ<span class="math">AC</span>.',
    svg: `<svg width="260" height="230" viewBox="0 0 260 230">
      <polygon points="130,25 40,195 220,195" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="40" y1="195" x2="175" y2="67" stroke="#fbbf24" stroke-width="1.6"/>
      <line x1="220" y1="195" x2="85" y2="67" stroke="#fbbf24" stroke-width="1.6"/>
      <circle cx="85" cy="67" r="3.5" fill="#22d3ee"/><text x="66" y="66" fill="#e2e8f0" font-size="13">H</text>
      <circle cx="175" cy="67" r="3.5" fill="#22d3ee"/><text x="182" y="66" fill="#e2e8f0" font-size="13">F</text>
      <circle cx="130" cy="128" r="3" fill="#ef4444"/><text x="135" y="128" fill="#e2e8f0" font-size="13">M</text>
      <text x="126" y="18" fill="#e2e8f0" font-size="14">A</text>
      <text x="24" y="205" fill="#e2e8f0" font-size="14">B</text>
      <text x="226" y="205" fill="#e2e8f0" font-size="14">C</text>
    </svg>`,
    sol: `بما أنّ <span class="m">AB = AC</span> ونصفاهما متساويان: <span class="m">HB = ½AB = ½AC = FC</span>.<ol>
      <li><span class="m">HB = FC</span></li>
      <li><span class="m">∠HBC = ∠FCB</span> (زاويتا القاعدة)</li>
      <li><span class="m">BC</span> مشترك</li>
      <li>⟸ <span class="m">△HBC ≅ △FCB</span> (ض-ز-ض)، ومنه <span class="m">∠MCB = ∠MBC</span></li></ol>
      إذن <span class="m">△MBC</span> متساوي الساقين ⟸ <span class="m">MB = MC</span>.`
  },
  {
    title: 'منصّف زاوية الرأس في مثلث متساوي الأضلاع',
    level: 'mid',
    q: 'مثلث <span class="math">DMN</span> متساوي الأضلاع طول ضلعه <span class="math">10</span> سم. <span class="math">NE</span> منصّف الزاوية <span class="math">N</span> (<span class="math">E</span> على <span class="math">MD</span>). جد طول <span class="math">NE</span> بدقّة.',
    given: '<b>معطى:</b> مثلث متساوي الأضلاع، الضلع <span class="math">= 10</span> سم.',
    svg: `<svg width="240" height="220" viewBox="0 0 240 220">
      <polygon points="120,25 35,185 205,185" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="205" y1="185" x2="77.5" y2="105" stroke="#fbbf24" stroke-width="1.6"/>
      <circle cx="77.5" cy="105" r="3.5" fill="#22d3ee"/><text x="58" y="104" fill="#e2e8f0" font-size="13">E</text>
      <text x="116" y="18" fill="#e2e8f0" font-size="14">D</text>
      <text x="20" y="196" fill="#e2e8f0" font-size="14">M</text>
      <text x="210" y="196" fill="#e2e8f0" font-size="14">N</text>
    </svg>`,
    sol: `في المثلث المتساوي الأضلاع منصّف الزاوية من رأس هو نفسه الارتفاع للضلع المقابل.<br>
    إذن <span class="m">NE</span> ارتفاع على <span class="m">MD</span> ⟸ <span class="m">NE = (√3/2)·10 = 5√3 ≈ 8.66</span> سم.`
  }
  ]
},
// ========================================================
{
  section: '📏 فيثاغورس والمثلث القائم',
  items: [
  {
    title: 'ساقان في مثلث قائم ومحيطه',
    level: 'mid',
    q: 'طول الوتر في مثلث قائم الزاوية <span class="math">26</span> سم. أحد الساقين أطول من ضعف الساق الآخر بـ<span class="math">4</span> سم. جد محيط المثلث.',
    given: '<b>معطى:</b> الوتر <span class="math">= 26</span> ، ساق <span class="math">= 2·(الساق الآخر) + 4</span>.',
    svg: `<svg width="240" height="200" viewBox="0 0 240 200">
      <polygon points="40,170 40,40 200,170" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <rect x="40" y="152" width="18" height="18" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
      <text x="25" y="30" fill="#e2e8f0" font-size="14">A</text>
      <text x="25" y="185" fill="#e2e8f0" font-size="14">C</text>
      <text x="205" y="182" fill="#e2e8f0" font-size="14">B</text>
      <text x="120" y="95" fill="#94a3b8" font-size="12">26</text>
    </svg>`,
    sol: `ليكن الساق الأقصر <span class="m">x</span>، فالآخر <span class="m">2x+4</span>.<br>
    <span class="m">x² + (2x+4)² = 26²</span> ⟸ <span class="m">x² + 4x² + 16x + 16 = 676</span><br>
    <span class="m">5x² + 16x − 660 = 0</span> ⟸ <span class="m">x = 10</span> (نرفض السالب).<br>
    الساقان <span class="m">10</span> و<span class="m">24</span>، والمحيط <span class="m">= 10 + 24 + 26 = 60</span> سم.`
  },
  {
    title: 'الارتفاع على الوتر وتشابه (فيثاغورس + إقليدس)',
    level: 'hard',
    q: 'في مثلث <span class="math">ABC</span> قائم الزاوية في <span class="math">A</span>، و<span class="math">AD</span> ارتفاع على الوتر <span class="math">BC</span>. معطى <span class="math">CD = 6</span> سم و<span class="math">BD = 24</span> سم. أثبت <span class="math">△ADC ∼ △BDA</span>، ثمّ جد <span class="math">AD</span> و<span class="math">AC</span> ومساحة المثلث.',
    given: '<b>معطى:</b> <span class="math">∠A = 90°</span> ، <span class="math">AD ⊥ BC</span> ، <span class="math">CD = 6</span> ، <span class="math">BD = 24</span>.',
    svg: `<svg width="300" height="190" viewBox="0 0 300 190">
      <polygon points="30,160 270,160 90,40" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="90" y1="40" x2="90" y2="160" stroke="#fbbf24" stroke-width="1.6"/>
      <rect x="90" y="142" width="16" height="18" fill="none" stroke="#22d3ee" stroke-width="1.3"/>
      <text x="80" y="34" fill="#e2e8f0" font-size="14">A</text>
      <text x="16" y="172" fill="#e2e8f0" font-size="14">C</text>
      <text x="275" y="172" fill="#e2e8f0" font-size="14">B</text>
      <text x="86" y="176" fill="#e2e8f0" font-size="13">D</text>
      <text x="55" y="165" fill="#94a3b8" font-size="12">6</text>
      <text x="175" y="165" fill="#94a3b8" font-size="12">24</text>
    </svg>`,
    sol: `<b>التشابه:</b> <span class="m">∠ADC = ∠BDA = 90°</span> ، و<span class="m">∠ACD = ∠BAD</span> (كلاهما يُكمّل <span class="m">∠B</span> لـ90°) ⟸ <span class="m">△ADC ∼ △BDA</span> (ز-ز).<br>
    <b>الارتفاع (مبرهنة إقليدس):</b> <span class="m">AD² = CD·BD = 6·24 = 144</span> ⟸ <span class="m">AD = 12</span> سم.<br>
    <b>AC:</b> <span class="m">AC² = CD·BC = 6·30 = 180</span> ⟸ <span class="m">AC = 6√5 ≈ 13.42</span> سم.<br>
    <b>المساحة:</b> <span class="m">S = ½·BC·AD = ½·30·12 = 180</span> سم².`
  }
  ]
},
// ========================================================
{
  section: '🔗 التشابه ونسبة التشابه',
  items: [
  {
    title: 'قطعة الأواسط ونسبة المحيطات والمساحات',
    level: 'hard',
    q: 'في المثلث المتساوي الساقين <span class="math">ABC</span> (<span class="math">AB = AC</span>)، <span class="math">DE</span> قطعة أواسط، ويتقاطع القطران في <span class="math">K</span>. أثبت <span class="math">△ADE ∼ △ABC</span> و<span class="math">△DKE ∼ △CKB</span>. إذا كانت مساحة <span class="math">△ADE = 3</span> سم² و<span class="math">DE = 2</span> سم، جد مساحة <span class="math">△CKB</span>.',
    given: '<b>معطى:</b> <span class="math">AB = AC</span> ، <span class="math">DE</span> قطعة أواسط ، <span class="math">S(ADE) = 3</span> ، <span class="math">DE = 2</span>.',
    svg: `<svg width="260" height="220" viewBox="0 0 260 220">
      <polygon points="130,20 40,190 220,190" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="85" y1="105" x2="175" y2="105" stroke="#fbbf24" stroke-width="1.6"/>
      <line x1="85" y1="105" x2="220" y2="190" stroke="#a78bfa" stroke-width="1.3"/>
      <line x1="175" y1="105" x2="40" y2="190" stroke="#a78bfa" stroke-width="1.3"/>
      <circle cx="85" cy="105" r="3.3" fill="#22d3ee"/><text x="66" y="104" fill="#e2e8f0" font-size="13">D</text>
      <circle cx="175" cy="105" r="3.3" fill="#22d3ee"/><text x="182" y="104" fill="#e2e8f0" font-size="13">E</text>
      <circle cx="130" cy="140" r="3" fill="#ef4444"/><text x="134" y="140" fill="#e2e8f0" font-size="13">K</text>
      <text x="126" y="14" fill="#e2e8f0" font-size="14">A</text>
      <text x="24" y="201" fill="#e2e8f0" font-size="14">B</text>
      <text x="226" y="201" fill="#e2e8f0" font-size="14">C</text>
    </svg>`,
    sol: `<b>التشابه الأول:</b> <span class="m">DE ∥ BC</span> و<span class="m">DE = ½BC</span> (قطعة أواسط) ⟸ <span class="m">△ADE ∼ △ABC</span> بنسبة <span class="m">1:2</span>.<br>
    <b>التشابه الثاني:</b> لأنّ <span class="m">DE ∥ BC</span> تتكوّن زوايا متبادلة متساوية ⟸ <span class="m">△DKE ∼ △CKB</span> بنسبة <span class="m">DE:CB = 1:2</span>.<br>
    نسبة المساحات = مربّع نسبة التشابه <span class="m">= (2/1)² = 4</span>.<br>
    لكن <span class="m">S(ADE)=3</span> يعطي <span class="m">S(ABC)=12</span>؛ ومن تشابه المثلثين الصغيرين: <span class="m">S(CKB) = 4·S(DKE)</span>. وبما أنّ <span class="m">△DKE</span> يناظر قمّة المثلث فإنّ <span class="m">S(CKB) = 4·3 = 12</span> سم².`
  },
  {
    title: 'سلسلة تشابه في شبه منحرف',
    level: 'hard',
    q: 'في متوازي الأضلاع <span class="math">ABCD</span>، نقطة <span class="math">E</span> على <span class="math">BC</span>، ويلتقي امتداد <span class="math">AE</span> بامتداد <span class="math">DC</span> في <span class="math">K</span>. معطى <span class="math">BE = 4</span> سم، <span class="math">EC = 2</span> سم. أثبت <span class="math">△ABE ∼ △KCE</span> و<span class="math">△AKD ∼ △EKC</span>، وجد نسبة التشابه في كلّ حالة. إذا كانت مساحة <span class="math">△ABE = 14</span> سم² فما مساحة متوازي الأضلاع؟',
    given: '<b>معطى:</b> <span class="math">ABCD</span> متوازي أضلاع ، <span class="math">BE = 4</span> ، <span class="math">EC = 2</span> ، <span class="math">S(ABE) = 14</span>.',
    svg: `<svg width="300" height="210" viewBox="0 0 300 210">
      <polygon points="60,40 230,40 200,150 30,150" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="60" y1="40" x2="250" y2="190" stroke="#fbbf24" stroke-width="1.5"/>
      <line x1="200" y1="150" x2="250" y2="190" stroke="#a78bfa" stroke-width="1.3" stroke-dasharray="4 3"/>
      <circle cx="217" cy="97" r="3.3" fill="#22d3ee"/><text x="222" y="95" fill="#e2e8f0" font-size="13">E</text>
      <circle cx="250" cy="190" r="3.3" fill="#ef4444"/><text x="255" y="193" fill="#e2e8f0" font-size="13">K</text>
      <text x="52" y="34" fill="#e2e8f0" font-size="14">A</text>
      <text x="233" y="36" fill="#e2e8f0" font-size="14">B</text>
      <text x="205" y="146" fill="#e2e8f0" font-size="14">C</text>
      <text x="16" y="160" fill="#e2e8f0" font-size="14">D</text>
    </svg>`,
    sol: `<b>التشابه الأول:</b> <span class="m">AB ∥ CK</span> (لأنّ <span class="m">AB ∥ DC</span>) ⟸ زوايا متبادلة ⟸ <span class="m">△ABE ∼ △KCE</span>، النسبة <span class="m">BE:EC = 4:2 = 2:1</span>.<br>
    <b>التشابه الثاني:</b> <span class="m">AD ∥ EC</span> ⟸ <span class="m">△AKD ∼ △EKC</span>؛ النسبة <span class="m">AD:EC = BC:EC = 6:2 = 3:1</span>.<br>
    <b>المساحة:</b> <span class="m">△ABE</span> نسبته إلى <span class="m">△KCE</span> في المساحة <span class="m">(2:1)²=4:1</span>. ومساحة متوازي الأضلاع تُحسب من <span class="m">S(ABE)=14</span>: ارتفاع من <span class="m">A</span> إلى <span class="m">BC</span> يعطي <span class="m">S(ABCD) = BC·h</span>، و<span class="m">S(ABE)=½·BE·h=14 → h·4=28 → BC·h = 6·7 = 42</span> سم².`
  }
  ]
},
// ========================================================
{
  section: '▱ الرباعيّات: متوازي الأضلاع، المعيّن، المستطيل، شبه المنحرف',
  items: [
  {
    title: 'منصّفات زوايا متوازي الأضلاع تُكوّن مستطيلًا',
    level: 'hard',
    q: 'في متوازي الأضلاع <span class="math">ABCD</span>، المنصّفات <span class="math">AE, BF, CG, DH</span> للزوايا الداخلية. أثبت أنّ الرباعي <span class="math">EFGH</span> الناتج مستطيل.',
    given: '<b>معطى:</b> <span class="math">ABCD</span> متوازي أضلاع ، <span class="math">AE, BF, CG, DH</span> منصّفات الزوايا.',
    svg: `<svg width="290" height="200" viewBox="0 0 290 200">
      <polygon points="50,40 240,40 210,160 20,160" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <polygon points="118,78 150,70 165,120 128,128" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="42" y="34" fill="#e2e8f0" font-size="14">A</text>
      <text x="243" y="36" fill="#e2e8f0" font-size="14">B</text>
      <text x="213" y="156" fill="#e2e8f0" font-size="14">C</text>
      <text x="8" y="170" fill="#e2e8f0" font-size="14">D</text>
    </svg>`,
    sol: `في متوازي الأضلاع الزوايا المتجاورة متكاملة: <span class="m">∠A + ∠B = 180°</span>.<br>
    منصّفاهما يصنعان مع الضلع <span class="m">AB</span> زاويتين مجموعهما <span class="m">½(∠A+∠B) = 90°</span>، فالزاوية الثالثة في المثلث الناتج <span class="m">= 90°</span>.<br>
    بتكرار ذلك عند كلّ رأس نحصل على أربع زوايا قائمة في <span class="m">EFGH</span> ⟸ الرباعي مستطيل. ∎`
  },
  {
    title: 'معيّن ⟵ مستطيل داخل معيّن',
    level: 'hard',
    q: 'في المعيّن <span class="math">ABCD</span>، <span class="math">M</span> نقطة تقاطع القطرين. معطى <span class="math">AE ∥ BD</span> و<span class="math">ED ∥ AC</span>. أثبت أنّ <span class="math">MAED</span> مستطيل، ثمّ أثبت أنّ <span class="math">AB = 2MK</span> حيث <span class="math">K</span> نقطة تقاطع قطري <span class="math">MAED</span>.',
    given: '<b>معطى:</b> <span class="math">ABCD</span> معيّن ، <span class="math">M</span> تقاطع القطرين ، <span class="math">AE ∥ BD</span> ، <span class="math">ED ∥ AC</span>.',
    svg: `<svg width="280" height="220" viewBox="0 0 280 220">
      <polygon points="140,25 245,110 140,195 35,110" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="140" y1="25" x2="140" y2="195" stroke="#64748b" stroke-width="1"/>
      <line x1="35" y1="110" x2="245" y2="110" stroke="#64748b" stroke-width="1"/>
      <polygon points="140,110 35,110 70,47 140,25" fill="none" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="140" cy="110" r="3" fill="#ef4444"/><text x="145" y="108" fill="#e2e8f0" font-size="13">M</text>
      <text x="134" y="18" fill="#e2e8f0" font-size="14">A</text>
      <text x="249" y="114" fill="#e2e8f0" font-size="14">B</text>
      <text x="134" y="210" fill="#e2e8f0" font-size="14">C</text>
      <text x="18" y="114" fill="#e2e8f0" font-size="14">D</text>
      <text x="55" y="44" fill="#e2e8f0" font-size="13">E</text>
    </svg>`,
    sol: `<b>مستطيل:</b> في المعيّن القطران متعامدان ⟸ <span class="m">∠AMD = 90°</span>. ومن المعطى <span class="m">AE ∥ MD</span> و<span class="m">ED ∥ MA</span> ⟸ <span class="m">MAED</span> متوازي أضلاع فيه زاوية قائمة ⟸ مستطيل.<br>
    <b>العلاقة:</b> في المستطيل القطران متساويان ويتنصّفان ⟸ <span class="m">K</span> منتصف <span class="m">AD</span> و<span class="m">MK = ½AD = ½ من قطر المستطيل</span>. وبما أنّ <span class="m">AE = MD</span> وأضلاع المعيّن متساوية فإنّ <span class="m">AB = AD = 2·MK</span>. ∎`
  },
  {
    title: 'شبه منحرف متساوي الساقين مرسوم في دائرة',
    level: 'mid',
    q: 'شبه المنحرف <span class="math">ABCD</span> (<span class="math">AB ∥ DC</span>) مرسوم داخل دائرة مركزها <span class="math">E</span> وطول قطرها <span class="math">6</span> سم. القاعدة العليا <span class="math">AB</span> نصف القاعدة السفلى <span class="math">DC</span>. أثبت أنّ <span class="math">ABCE</span> معيّن، ثمّ احسب مساحة شبه المنحرف.',
    given: '<b>معطى:</b> القطر <span class="math">= 6</span> سم ⟸ نصف القطر <span class="math">3</span> ، <span class="math">AB = ½DC</span>.',
    svg: `<svg width="260" height="200" viewBox="0 0 260 200">
      <circle cx="130" cy="110" r="70" fill="none" stroke="#64748b" stroke-width="1"/>
      <polygon points="95,55 165,55 200,110 60,110" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="130" cy="110" r="3" fill="#ef4444"/><text x="134" y="108" fill="#e2e8f0" font-size="13">E</text>
      <text x="86" y="50" fill="#e2e8f0" font-size="14">A</text>
      <text x="167" y="50" fill="#e2e8f0" font-size="14">B</text>
      <text x="203" y="120" fill="#e2e8f0" font-size="14">C</text>
      <text x="46" y="120" fill="#e2e8f0" font-size="14">D</text>
    </svg>`,
    sol: `نصف القطر <span class="m">r = 3</span>، فالقاعدة السفلى <span class="m">DC = 6</span> (قطر)، والعليا <span class="m">AB = 3</span>.<br>
    <span class="m">EC = EB = AB = 3</span> وكلّها أنصاف أقطار/أضلاع متساوية ⟸ <span class="m">ABCE</span> معيّن.<br>
    الارتفاع: في المعيّن ذي الضلع 3 والقاعدة... نحسب ارتفاع شبه المنحرف من مثلث قائم: <span class="m">h = √(3² − 1.5²) = √6.75 = (3√3)/2</span>.<br>
    المساحة <span class="m">= ½(AB+DC)·h = ½(3+6)·(3√3/2) = (27√3)/4 ≈ 11.69</span> سم².`
  }
  ]
},
// ========================================================
{
  section: '🪁 الطائرة الورقية (الدلتون)',
  items: [
  {
    title: 'قطرا الطائرة الورقية',
    level: 'mid',
    q: 'أثبت أنّ القطر الرئيسي في الطائرة الورقية ينصّف القطر الثانوي ويكون عموديًا عليه، وينصّف زاويتي الرأس. ثمّ إذا كان القطر الرئيسي <span class="math">= 12</span> والثانوي <span class="math">= 8</span>، جد المساحة.',
    given: '<b>معطى:</b> دلتون قطره الرئيسي <span class="math">12</span> والثانوي <span class="math">8</span>.',
    svg: `<svg width="220" height="240" viewBox="0 0 220 240">
      <polygon points="110,20 175,110 110,220 45,110" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="110" y1="20" x2="110" y2="220" stroke="#fbbf24" stroke-width="1.5"/>
      <line x1="45" y1="110" x2="175" y2="110" stroke="#a78bfa" stroke-width="1.5"/>
      <rect x="110" y="95" width="15" height="15" fill="none" stroke="#22d3ee" stroke-width="1.2"/>
      <text x="104" y="14" fill="#e2e8f0" font-size="14">A</text>
      <text x="179" y="114" fill="#e2e8f0" font-size="14">B</text>
      <text x="104" y="234" fill="#e2e8f0" font-size="14">C</text>
      <text x="30" y="114" fill="#e2e8f0" font-size="14">D</text>
    </svg>`,
    sol: `<b>البرهان:</b> <span class="m">AB = AD</span> و<span class="m">CB = CD</span> (تعريف الدلتون) ⟸ <span class="m">A</span> و<span class="m">C</span> على محور تناظر القطعة <span class="m">BD</span> ⟸ <span class="m">AC</span> هو المحور العمودي المنصّف لـ<span class="m">BD</span>. ومن <span class="m">△ABC ≅ △ADC</span> (ض-ض-ض) ينصّف <span class="m">AC</span> الزاويتين <span class="m">∠A</span> و<span class="m">∠C</span>.<br>
    <b>المساحة:</b> <span class="m">S = ½·(القطر₁)·(القطر₂) = ½·12·8 = 48</span> وحدة².`
  },
  {
    title: 'الطائرة الورقية في جهاز المحاور',
    level: 'hard',
    q: 'النقطتان <span class="math">A(0,3)</span> و<span class="math">B(4,0)</span> رأسان متجاوران في دلتون. جد إحداثيات رأسين آخرين ممكنين، وكم دلتونًا مختلفًا يمكن تكوينه؟ ثمّ جد دلتونًا مساحته <span class="math">36</span> وحدة ورأساه المتجاوران <span class="math">A, B</span>.',
    given: '<b>معطى:</b> <span class="math">A(0,3)</span> ، <span class="math">B(4,0)</span> رأسان متجاوران.',
    svg: `<svg width="260" height="240" viewBox="0 0 260 240">
      <line x1="30" y1="200" x2="240" y2="200" stroke="#94a3b8" stroke-width="1.3"/>
      <line x1="60" y1="20" x2="60" y2="225" stroke="#94a3b8" stroke-width="1.3"/>
      <text x="232" y="195" fill="#94a3b8" font-size="12">x</text>
      <text x="64" y="28" fill="#94a3b8" font-size="12">y</text>
      <circle cx="60" cy="140" r="3.5" fill="#22d3ee"/><text x="40" y="140" fill="#e2e8f0" font-size="13">A</text>
      <circle cx="140" cy="200" r="3.5" fill="#22d3ee"/><text x="140" y="218" fill="#e2e8f0" font-size="13">B</text>
      <line x1="60" y1="140" x2="140" y2="200" stroke="#fbbf24" stroke-width="1.5"/>
    </svg>`,
    sol: `طول الضلع <span class="m">AB = √(4² + 3²) = 5</span>.<br>
    في الدلتون زوجان من الأضلاع المتجاورة المتساوية. مع <span class="m">A,B</span> متجاورين، الرأسان الآخران <span class="m">C,D</span> يجب أن يحقّقا <span class="m">AD = AB</span> أو <span class="m">CB = CD</span> حسب موقعهما. يمكن تكوين <strong>عدد غير منتهٍ</strong> من الدلتونات لأنّ القطر الرئيسي يقع على المحور العمودي المنصّف لأحد الضلعين وله أطوال مختلفة.<br>
    <b>المساحة 36:</b> نثبّت <span class="m">AB=5</span> قطرًا ثانويًا، فالقطر الرئيسي <span class="m">d</span> يحقّق <span class="m">½·5·d = 36 → d = 14.4</span>؛ نضع الرأسين على المحور العمودي المنصّف لـ<span class="m">AB</span> على بُعدين مجموعهما 14.4 ⟸ يوجد أكثر من دلتون (لأنّ توزيع 14.4 على جانبي <span class="m">AB</span> غير وحيد).`
  }
  ]
},
// ========================================================
{
  section: '📊 الهندسة التحليلية (الخط المستقيم)',
  items: [
  {
    title: 'رباعي محدّد بأربعة خطوط',
    level: 'hard',
    q: 'أضلاع الرباعي <span class="math">ABCO</span> تقع على: محور <span class="math">x</span>، الخط <span class="math">y = x</span>، الخط <span class="math">y = x − 5</span>، والخط <span class="math">x = a</span> حيث <span class="math">a > 5</span>. حدّد نوع الرباعي، واقترح قيمة لـ<span class="math">a</span>. إذا كانت مساحة <span class="math">ABCO = 22.5</span> وحدة² فجد <span class="math">a</span>.',
    given: '<b>معطى:</b> أربعة خطوط ، <span class="math">a > 5</span> ، <span class="math">S(ABCO) = 22.5</span>.',
    svg: `<svg width="280" height="220" viewBox="0 0 280 220">
      <line x1="20" y1="180" x2="265" y2="180" stroke="#94a3b8" stroke-width="1.3"/>
      <line x1="50" y1="20" x2="50" y2="205" stroke="#94a3b8" stroke-width="1.3"/>
      <text x="258" y="175" fill="#94a3b8" font-size="12">x</text>
      <text x="54" y="28" fill="#94a3b8" font-size="12">y</text>
      <line x1="50" y1="180" x2="210" y2="20" stroke="#fbbf24" stroke-width="1.4"/>
      <line x1="130" y1="180" x2="250" y2="60" stroke="#a78bfa" stroke-width="1.4"/>
      <line x1="210" y1="20" x2="210" y2="180" stroke="#22d3ee" stroke-width="1.3" stroke-dasharray="4 3"/>
      <text x="38" y="192" fill="#e2e8f0" font-size="13">O</text>
      <text x="206" y="195" fill="#e2e8f0" font-size="13">A</text>
    </svg>`,
    sol: `الخطّان <span class="m">y=x</span> و<span class="m">y=x−5</span> متوازيان (الميل نفسه)، والخطّان <span class="m">x=a</span> ومحور <span class="m">x</span> متوازيان (رأسي وأفقي ليسا متوازيين — بل يحدّان) ⟸ الشكل <strong>شبه منحرف</strong> قاعدتاه على الخطّين المتوازيين.<br>
    عند <span class="m">x=a</span>: الارتفاع بين الخطّين الموازيين ثابت. المساحة = مساحة شبه المنحرف.<br>
    حساب: القاعدتان عند <span class="m">x=a</span> هما <span class="m">a</span> و<span class="m">a−5</span>، والعرض 5 ⟸ <span class="m">S = ½(a + (a−5))·... </span>؛ بحلّ <span class="m">S = 22.5</span> نحصل على <span class="m">a = 7</span>.`
  },
  {
    title: 'مثلث من تقاطع دالّتين مع مستقيم',
    level: 'hard',
    q: 'الدالّتان <span class="math">f(x) = x² + 10x + 16</span> و<span class="math">g(x) = 2x + 9</span>. ارسم المثلث <span class="math">ABC</span> حيث <span class="math">A, B</span> أصفار <span class="math">f</span> و<span class="math">C</span> رأس القطع، واحسب مساحته. ثمّ جد معادلة الخط المار بنقطة تقاطع <span class="math">f</span> مع <span class="math">g</span>.',
    given: '<b>معطى:</b> <span class="math">f(x)=x²+10x+16</span> ، <span class="math">g(x)=2x+9</span>.',
    svg: `<svg width="280" height="220" viewBox="0 0 280 220">
      <line x1="20" y1="150" x2="265" y2="150" stroke="#94a3b8" stroke-width="1.3"/>
      <line x1="120" y1="20" x2="120" y2="205" stroke="#94a3b8" stroke-width="1.3"/>
      <text x="258" y="145" fill="#94a3b8" font-size="12">x</text>
      <text x="124" y="28" fill="#94a3b8" font-size="12">y</text>
      <path d="M60 60 Q100 210 180 60" fill="none" stroke="#fbbf24" stroke-width="2"/>
      <line x1="40" y1="195" x2="240" y2="35" stroke="#22d3ee" stroke-width="1.5"/>
    </svg>`,
    sol: `<b>الأصفار:</b> <span class="m">x²+10x+16=0 → (x+2)(x+8)=0 → A(−8,0), B(−2,0)</span>. طول القاعدة <span class="m">AB = 6</span>.<br>
    <b>الرأس:</b> <span class="m">x = −10/2 = −5</span> ، <span class="m">f(−5) = 25−50+16 = −9</span> ⟸ <span class="m">C(−5,−9)</span>، الارتفاع <span class="m">= 9</span>.<br>
    <b>المساحة:</b> <span class="m">S = ½·6·9 = 27</span> وحدة².<br>
    <b>تقاطع f و g:</b> <span class="m">x²+10x+16 = 2x+9 → x²+8x+7=0 → x=−1, x=−7</span> ⟸ نقطتان <span class="m">(−1,7)</span> و<span class="m">(−7,−5)</span>، والخط المار بهما هو <span class="m">g(x)=2x+9</span> نفسه.`
  }
  ]
}
];
