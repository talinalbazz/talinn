// كل نصوص الموقع هنا. كل نص له نسختان: en و ar
export const profile = {
  name: { en: 'Talin Al-Baz', ar: 'تالين الباز' },
  email: 'Talinaalbaz33@gmail.com',
  github: 'https://github.com/talinalbazz',
  hashplus: 'https://learn.ihashplus.com/platform/profile/talin',
  about: {
    ar: ['أنا تالين، عمري 22 سنة، وأدرس الذكاء الاصطناعي وعلوم البيانات. أحب أتعلم أشياء جديدة وأجربها بنفسي، وغالبًا إذا جاتني فكرة أحب أحاول أحولها إلى مشروع بدل ما تظل مجرد فكرة.',
      'أحب أشتغل على أشياء مختلفة وأتعلم من التجربة. من الأشياء اللي استمتعت فيها تحليل البيانات باستخدام Excel وPower BI، بالإضافة إلى Python والذكاء الاصطناعي. ما زلت أتعلم وأجرب، وأحب أشوف كيف أقدر أطور الفكرة كل مرة أكثر.',
      'بعيدًا عن الدراسة والمشاريع، أحب القراءة والرياضة والأفلام، وأحب أكتشف أشياء جديدة من وقت لوقت. هذا الموقع مكان أجمع فيه الأشياء اللي أشتغل عليها، والمشاريع اللي أجربها، والأفكار اللي أبغى أطورها مع الوقت.'],
    en: ['I’m Talin, 22, studying AI and data science. I love learning new things and trying them myself, and when I get an idea I try to turn it into a project instead of leaving it as an idea.',
      'I enjoy working on different things and learning by doing. I have loved analysing data with Excel and Power BI, alongside Python and AI. I am still learning and experimenting, and I like seeing how much further I can take an idea each time.',
      'Away from study and projects I enjoy reading, sport and films, and discovering new things. This site is where I collect what I work on, the projects I try and the ideas I want to grow.']
  }
}
export const skills = ['Python', 'SQL', 'Power BI', 'Microsoft Excel', 'Data Visualization', 'Machine Learning (learning)', 'Git & GitHub', 'Flutter']
export const certificates = [
  ['Preprocessing for Machine Learning in Python', 'DataCamp'], ['Joining Data in SQL', 'DataCamp'], ['Intermediate SQL', 'DataCamp'],
  ['Data Analysis with Power BI (Advanced)', 'Hash Plus'], ['Power BI and Data Analysis Basics', 'Hash Plus'],
  ['SQL and Database Management Basics', 'Hash Plus'], ['AI Tools in Data Analysis', 'Hash Plus'],
  ['Foundations in Generative AI', 'IBM SkillsBuild'], ['Introduction to AI Basics', 'Hash Plus'], ['Flutter Mobile Development', 'Hash Plus'], ['Network Basics in Cybersecurity', 'Hash Plus']
]
const imgs = (p, n) => Array.from({ length: n }, (_, i) => `/img/${p}-${i + 1}.png`)
// status: showing = مكتمل | soon = مستقبلي
export const projects = [
  { id: 'data', type: 'data', status: 'showing', color: '#E8CF95', images: imgs('data', 6), tools: 'Power BI · Excel',
    title: { en: 'Data stories', ar: 'قصص البيانات' },
    text: { en: 'Dashboards for tourism, aviation, real estate, e-commerce, telecom and logistics. Each turns raw data into indicators you can read at a glance.', ar: 'لوحات في السياحة والطيران والعقار والتجارة الإلكترونية والاتصالات والخدمات اللوجستية، تحوّل البيانات الخام إلى مؤشرات واضحة.' } },
  { id: 'cinema', type: 'product', status: 'showing', color: '#C9A0A0', images: imgs('app', 5), tools: 'Flutter', link: 'https://github.com/talinalbazz/movies.app',
    title: { en: 'Cinema app', ar: 'تطبيق السينما' },
    text: { en: 'A movie app: sign in, a featured film, top rated list, search and filtering by genre, favourites and account settings.', ar: 'تطبيق أفلام: تسجيل دخول، فيلم مميز، الأعلى تقييمًا، بحث وتصنيف، المفضلة وإعدادات الحساب.' } },
  { id: 'recommender', type: 'system', status: 'showing', color: '#B9CDB6', images: [], tools: 'Python · pandas', link: 'https://github.com/talinalbazz/AI-Player-Recruitment',
    title: { en: 'Player recommender', ar: 'نظام توصية اللاعبين' },
    text: { en: 'A simple data-based first version that helps clubs shortlist players. It will be developed further.', ar: 'نسخة أولى بسيطة قائمة على البيانات تساعد الأندية على ترشيح اللاعبين، وسيتم تطويرها.' },
    steps: { en: ['Read player data from Excel', 'Filter by position, age, market value and goals', 'Normalise goals, assists, minutes and age', 'Apply weights that depend on the position', 'Rank and show the top five'], ar: ['قراءة بيانات اللاعبين من Excel', 'التصفية بالمركز والعمر والقيمة والأهداف', 'توحيد مقياس الأهداف والصناعة والدقائق والعمر', 'تطبيق أوزان حسب المركز', 'ترتيب وعرض أفضل خمسة'] } },
  { id: 'nutq', type: 'product', status: 'soon', color: '#A9C3D6', images: [], tools: '',
    title: { en: 'Nutq', ar: 'نُطق' },
    text: { en: 'A future website for developing speaking and communication skills. Not built yet.', ar: 'موقع مستقبلي لتطوير مهارات التحدث والتواصل. لم يُبنَ بعد.' } }
]
export const ui = {
  en: { about: 'About', projects: 'Projects', skills: 'Skills', cv: 'CV', contact: 'Contact', view: 'View projects', tag: 'A story still in production. Season one.', now: 'Now showing at Evergrowing', showing: 'Now showing', soon: 'Coming soon', all: 'All', data: 'Data', product: 'Products', system: 'Systems', how: 'How it works', code: 'View the code', certs: 'Certificates', print: 'Print or save as PDF', calm: 'Calm', curious: 'Make TÉLI curious', happy: 'Pet TÉLI', lines: { calm: 'Welcome to the show.', curious: 'Ooh, what should we watch?', happy: 'Hehe, that tickles!' } },
  ar: { about: 'نبذة عني', projects: 'مشاريعي', skills: 'مهاراتي', cv: 'السيرة', contact: 'تواصل', view: 'استعرض المشاريع', tag: 'قصة ما زالت قيد الإنتاج. الموسم الأول.', now: 'يعرض الآن في Evergrowing', showing: 'يعرض الآن', soon: 'قريبًا', all: 'الكل', data: 'البيانات', product: 'المنتجات', system: 'الأنظمة', how: 'آلية العمل', code: 'شاهد الكود', certs: 'الشهادات', print: 'طباعة أو حفظ PDF', calm: 'هادئ', curious: 'أثر فضول TÉLI', happy: 'دلّع TÉLI', lines: { calm: 'أهلًا بك في العرض.', curious: 'وش نشاهد اليوم؟', happy: 'هههه، دغدغة!' } }
}
