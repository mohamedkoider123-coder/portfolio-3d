export const profile = {
  name: 'Mohamed Khodeir',
  role: 'React Front-End Developer & IoT Engineer',
  lede: 'I build web apps in React: a private ERP front end, an e-commerce storefront on a live API, and a crop planner built on NASA climate data.',
  location: 'Tanta, Egypt',
  email: 'mohamed.koider123@gmail.com',
  phone: '+20 120 828 5876',
  github: 'https://github.com/mohamedkoider123-coder',
  linkedin: 'https://linkedin.com/in/mohamed-khodair-mohamed',
  stats: [
    { value: '4', label: 'projects built' },
    { value: '4', label: 'certifications' },
    { value: 'React 19', label: 'current stack' },
  ],
}

export const about = {
  eyebrow: '01 . Profile',
  title: 'About',
  paragraphs: [
    'An ambitious and dedicated undergraduate Computer Science and Artificial Intelligence student with a strong foundation in programming languages and networking concepts.',
    'Most of that work is React now: components, routing and context on real data. I work on a private ERP project with a small team, and I keep shipping side projects that pull live APIs, from an e-commerce catalogue to NASA climate data.',
  ],
  facts: [
    { label: 'Studied', value: 'Computer Science & AI, Menofia National University' },
    { label: 'Based in', value: 'Tanta, Egypt' },
    { label: 'Languages', value: 'Arabic (native) . English (fluent)' },
    { label: 'Looking for', value: 'Front-end roles and internships' },
  ],
}

export const skills = {
  eyebrow: 'Skills',
  title: 'What I work with',
  sub: 'The layers I actually touch, from the component tree down to the tables.',
  groups: [
    {
      title: 'Front end',
      note: 'What people see and touch.',
      seenIn: 'FreshCart and FloraX Planner',
      items: ['React 19', 'Vite', 'React Router', 'Context API', 'Axios', 'Formik + Yup', 'JavaScript ES6+', 'HTML5 & CSS3', 'Bootstrap', 'Three.js basics'],
    },
    {
      title: 'Back end',
      note: 'The rules behind the page.',
      seenIn: 'the private ERP system',
      items: ['Node.js', 'Express', 'REST APIs', 'Session handling', 'Python', 'Java'],
    },
    {
      title: 'Data',
      note: 'Where everything is kept.',
      seenIn: 'the ERP system',
      items: ['SQL', 'SQLite', 'Schema design', 'Queries and joins', 'Data modelling'],
    },
    {
      title: 'Tools',
      note: 'How the layers go together and get online.',
      seenIn: 'every project here',
      items: ['Git', 'GitHub', 'npm', 'Vite build', 'REST clients', 'Responsive layout', 'Chrome DevTools'],
    },
  ],
}

export const architecture = {
  eyebrow: 'Inside the stack',
  title: 'How a page actually loads',
  sub: 'FreshCart is a React app talking to a REST API. Pick who is asking and you can see what the router lets through.',
  roles: [
    { id: 'guest', label: 'Guest' },
    { id: 'user', label: 'Signed in' },
  ],
  routes: [
    { path: '/', label: 'Home', guest: true, user: true },
    { path: '/products', label: 'Products list from the API', guest: true, user: true },
    { path: '/brands', label: 'Brands list', guest: true, user: true },
    { path: '/login', label: 'Sign in', guest: true, user: true },
    { path: '/register', label: 'Create an account', guest: true, user: true },
    { path: '/cart', label: 'Cart and checkout', guest: false, user: true },
  ],
  note: 'Routes and auth behaviour as built in the project. No customer data is shown.',
  modules: [
    ['Purchase orders', 'Raised and tracked against suppliers'],
    ['Sales orders', 'Priced per invoice currency'],
    ['Inventory', 'Stock levels by product'],
    ['Products', 'Records with units of measure'],
    ['Invoicing', 'One currency per invoice'],
    ['Arabic RTL UI', 'Built for warehouse staff'],
  ],
}

export const moreBuilds = [
  {
    name: 'Private ERP System',
    kind: 'Internal tool',
    image: 'proj-erp.jpg',
    body: 'Purchase and sales orders, inventory and invoicing in one system, with an Arabic RTL interface for warehouse staff. Built with a small team; no client data or company name is shown.',
    stack: ['React', 'Express', 'SQLite'],
  },
  {
    name: 'Weather Forecast',
    kind: 'Vanilla JavaScript',
    image: 'proj-weather.jpg',
    body: 'A three-day forecast on the WeatherAPI with fetch, error and loading states, and a theme that switches with the weather.',
    stack: ['JavaScript', 'Fetch API', 'CSS'],
    link: 'https://github.com/mohamedkoider123-coder/weatherapi',
  },
  {
    name: 'This portfolio',
    kind: 'React + three.js',
    image: 'proj-florax.jpg',
    body: 'The page you are on: a robot that burns away, a three.js object you can spin and recolour, and a laptop driven by scroll.',
    stack: ['React 19', 'React Three Fiber', 'GSAP'],
  },
]

export const projects = {
  eyebrow: '03 . Built',
  title: 'Projects',
  sub: 'What I have built so far - from a React storefront on a live API to a crop planner built on NASA climate data.',
  items: [
    {
      name: 'FreshCart',
      kicker: 'Storefront on a live e-commerce API',
      badge: 'React',
      state: 'Runs locally, not hosted yet',
      copy: 'A React course project I extended with real sign-in and live product data from the RouteMisr e-commerce API.',
      points: [
        'Sign-in against the RouteMisr REST API with Axios; the session is kept in localStorage and restored through a React Context provider.',
        'Product list loaded from the API with loading and error states.',
        'Routes for Home, Products, Brands, Cart, Login and Register, with Formik and Yup validating the auth forms.',
      ],
      stack: ['React 19', 'Vite', 'React Router', 'Context API', 'Axios', 'Formik + Yup'],
      image: 'proj-freshcart.jpg',
      note: 'Illustrative preview',
    },
    {
      name: 'FloraX Planner',
      kicker: 'NASA Space Apps project',
      badge: 'React + NASA data',
      state: 'Code on GitHub, demo not hosted',
      copy: 'Draw a farm on the map, give it soil and water data, and get crop suitability, irrigation and rotation guidance instead of guesswork.',
      points: [
        'Farm zones drawn as polygons on a Leaflet map, each with its own climate profile.',
        'NASA POWER daily archive per zone (temperature, solar radiation, rainfall) with the FAO-56 Penman-Monteith reference evapotranspiration.',
        'FAO crop database with salinity tolerance and water needs per crop, and a rotation planner that explains the water saving.',
        'Evaluated on three soil and water scenarios using a 55-feddan farm profile in Menoufia.',
      ],
      stack: ['React', 'Vite', 'Leaflet', 'NASA POWER API', 'FAO crop data'],
      image: 'proj-florax.jpg',
      note: 'Demo mode, sample farm',
      links: [{ label: 'View the code', href: 'https://github.com/mohamedkoider123-coder/NASA-Project' }],
    },
    {
      name: 'Private ERP System',
      kicker: 'Orders, inventory and invoicing',
      badge: 'Private project',
      state: 'No public link',
      copy: 'A private ERP project built with a small team. No client data, company name or source code is shown here, so this is the summary only.',
      points: [
        'Purchase and sales orders, inventory and invoicing in one system.',
        'Product records with units of measure, and a currency per invoice.',
        'Arabic RTL interface built for warehouse staff.',
        'Built together with a small development team.',
      ],
      stack: ['React', 'Express', 'Node.js', 'SQLite'],
      image: 'proj-erp.jpg',
      note: 'Illustrative preview',
    },
    {
      name: 'Weather Forecast',
      kicker: 'Vanilla JavaScript on the WeatherAPI',
      badge: 'JavaScript',
      state: 'Code on GitHub',
      copy: 'A small app built to practise async requests and page state without a framework.',
      points: [
        'Three-day forecast from the WeatherAPI endpoint with fetch, error handling and a loading state.',
        'Page theme switches with the weather: sunny, rainy, snowy or cloudy.',
        'Search by city name or by current location, with Cairo as the fallback.',
      ],
      stack: ['JavaScript', 'Fetch API', 'CSS'],
      image: 'proj-weather.jpg',
      note: 'Layout preview',
      links: [{ label: 'View the code', href: 'https://github.com/mohamedkoider123-coder/weatherapi' }],
    },
  ],
}

export const experience = {
  eyebrow: '04 . Field work',
  title: 'Experience',
  sub: 'Hands-on roles alongside my studies, across development and community work.',
  items: [
    {
      logo: 'gdg-bracket.svg',
      brand: true,
      tag: 'GDG On Campus . Menoufia National University . 2025 - Present',
      role: 'PR Head',
      body: 'Lead public relations for the Google Developer Groups On Campus chapter at Menoufia National University: connecting students, sponsors and the wider tech community, and supporting outreach, branding and communication for chapter events.',
      specs: [
        ['Role', 'PR Head'],
        ['Chapter', 'GDG On Campus, MNU'],
        ['Location', 'Menoufia, Egypt'],
        ['Status', 'Ongoing'],
      ],
    },
    {
      logo: 'eye.jpeg',
      tag: 'EYE . Ministry of Youth & Sports of Egypt . Jul 2026 . Present',
      role: 'Organizational Relations (OR) Specialist',
      body: 'Member of the Organizational Relations Committee within the Egyptian Youth Entity, responsible for managing and organizing events and collective community work.',
      specs: [
        ['Committee', 'Organizational Relations'],
        ['Type', 'Part-time, Hybrid'],
        ['Location', 'Egypt'],
        ['Status', 'Ongoing'],
      ],
    },
  ],
}

export const education = {
  eyebrow: '05 . Path',
  title: 'Education',
  sub: 'The academic foundation behind everything I build.',
  items: [
    {
      tag: 'Menofia National University . 2025 - Present',
      title: 'BSc Computer Science & Artificial Intelligence',
      body: 'Currently entering my 2nd academic year, focused on core computer science fundamentals, data structures, and intelligent systems.',
      specs: [['Year', 'Sophomore'], ['Focus', 'Data Structures & AI'], ['Status', 'In progress']],
    },
    {
      tag: 'Tanta, Egypt . Graduated 2025',
      title: 'High School Diploma',
      body: 'Completed the Mathematical Sciences track with a cumulative grade of 80.00%, building the analytical base for engineering study.',
      specs: [['Track', 'Mathematical Sciences'], ['Grade', '80.00%'], ['Status', 'Graduated']],
    },
    {
      tag: 'Professional training . Codeify',
      title: 'Full-Stack Web Development',
      body: 'Front-end and back-end web technologies, with a training period at Codeify. Working through the programme alongside my own React projects.',
      specs: [['Scope', 'Front-end + Back-end'], ['Provider', 'Codeify'], ['Status', 'In progress']],
    },
  ],
}

export const certifications = {
  eyebrow: '06 . Proof',
  title: 'Certifications',
  sub: 'Verified credentials - open any card to read the certificate.',
  items: [
    {
      image: 'cert-codeify.jpg',
      issuer: 'Codeify Academy',
      title: 'Frontend Development with React.js',
      badge: 'Completed',
      body: 'HTML, CSS, JavaScript, Bootstrap, React, Git & GitHub, and a hands-on final project. Instructor: Yusif Sameh.',
      meta: ['28 Nov 2026', 'CDF-FE-2026-019'],
    },
    {
      image: 'cert-huawei.jpg',
      issuer: 'Huawei ICT Academy',
      title: 'HCIA-IoT V3.0 Course',
      badge: 'Course completed',
      body: 'Course completion for HCIA-IoT V3.0. The certificate notes that it confirms the course study and exam, not the Huawei certification exam itself.',
      meta: ['01 Sep 2026', 'EBG20260901000003'],
    },
    {
      image: 'cert-networking.jpeg',
      issuer: 'Cisco Networking Academy',
      title: 'Computer Networking',
      badge: 'Completed',
      body: 'Network architectures, protocols, routing, switching and configuration principles using simulation tools.',
      meta: ['Joint University Program'],
    },
    {
      image: 'cert-iot.jpeg',
      issuer: 'Cisco Networking Academy . ELCC Academy',
      title: 'Introduction to IoT & Digital Transformation',
      badge: 'Completed',
      body: 'Foundational concepts of interconnected devices, data collection, and digital transformation across industries.',
      meta: ['08 Jul 2026'],
    },
  ],
}

export const marquee = [
  'React 19', 'Vite', 'React Router', 'Context API', 'Axios', 'Formik + Yup',
  'JavaScript ES6+', 'HTML5 & CSS3', 'Node.js', 'Express', 'SQL', 'Python', 'Java',
  'Git & GitHub', 'IoT Fundamentals', 'Cisco Networking', 'Three.js', 'GSAP',
]
