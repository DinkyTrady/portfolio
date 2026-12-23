export interface NavItem {
	id: string;
	panelId: string;
	label: string;
}

export interface FactItem {
	label: string;
	value: string;
}

export interface ProjectItem {
	name: string;
	type: string;
	summary: string;
	contribution: string;
	languages: string;
	url: string;
	linkLabel: string;
}

export interface ResumeItem {
	id: string;
	tabId: string;
	kicker: string;
	heading: string;
	date: string;
	role: string;
	place: string;
	details: string[];
}

export interface RepositoryItem {
	name: string;
	type: string;
	languages: string[];
	description: string;
	url: string;
}

export interface SkillGroup {
	name: string;
	languages: { name: string; repositories: number }[];
}

export interface ContactItem {
	label: string;
	value: string;
	href: string;
	external?: boolean;
}

export const profile = {
	name: 'Randy Dinky Saputra',
	role: 'Backend developer',
	location: 'Surabaya, Indonesia',
	email: 'ranoriginmycentral@gmail.com',
	github: 'https://github.com/DinkyTrady',
	cvPath: '/cv',
};

export const navItems: NavItem[] = [
	{ id: 'tab-about', panelId: 'about-panel', label: 'About' },
	{ id: 'tab-projects', panelId: 'projects-panel', label: 'Projects' },
	{ id: 'tab-experience', panelId: 'experience-panel', label: 'Experience' },
	{ id: 'tab-education', panelId: 'education-panel', label: 'Education' },
	{ id: 'tab-skills', panelId: 'skills-panel', label: 'Skills' },
	{ id: 'tab-repositories', panelId: 'repositories-panel', label: 'Repositories' },
	{ id: 'tab-contact', panelId: 'contact-panel', label: 'Contact' },
];

export const aboutParagraphs: string[] = [
	'I’m Randy Dinky Saputra, an Informatics Engineering undergraduate at Universitas Negeri Surabaya (UNESA), based in Surabaya, Indonesia. I focus on backend development and web applications, especially REST APIs, business logic, request validation, error handling, and relational data.',
	'I previously worked as a Back-End Engineer at Diginesa. I contributed to project planning and technical discussions, developed APIs and business logic, integrated databases, and worked with cross-functional teammates to align backend behavior with product requirements.',
	'My project work includes Java with Spring Boot, TypeScript with Hono, and PHP with Laravel. I’m particularly interested in strongly typed systems, clear API design, relational databases, and code that is easier to maintain and less error-prone.',
];

export const aboutFacts: FactItem[] = [
	{ label: 'Education', value: 'B.Sc. Informatics Engineering, UNESA' },
	{ label: 'Academic record', value: 'GPA 3.82 / 4.00' },
	{ label: 'Languages', value: 'Indonesian · English' },
];

export const featuredProjects: ProjectItem[] = [
	{
		name: 'Sumberejo Village Website',
		type: 'Government website',
		summary:
			'A village information website shaped around needs identified directly with local officials.',
		contribution:
			'I gathered requirements with village officials, built the Laravel site, and managed its deployment to hosting.',
		languages: 'PHP · Laravel · Livewire · Tailwind CSS',
		url: 'https://sumberejo.my.id',
		linkLabel: 'Visit website',
	},
	{
		name: 'Bookshelf-API',
		type: 'REST API',
		summary:
			'A book-catalog API rebuilt from a learning assignment as an independently developed TypeScript service.',
		contribution:
			'I implemented CRUD operations, request validation, error handling, database migrations, and pagination, while separating database access from repository responsibilities.',
		languages: 'TypeScript · Bun · Hono · Drizzle · SQLite',
		url: 'https://github.com/DinkyTrady/Bookshelf-Api',
		linkLabel: 'View source',
	},
	{
		name: 'Stocko-Supply',
		type: 'Warehouse management',
		summary:
			'A warehouse application for managing stock, categories, suppliers, and incoming and outgoing goods.',
		contribution:
			'I designed and developed the application with Spring Boot and PostgreSQL, organizing the inventory workflows and relational data.',
		languages: 'Java · Spring Boot · PostgreSQL · Docker · Tailwind CSS',
		url: 'https://github.com/DinkyTrady/Stocko-Supply',
		linkLabel: 'View source',
	},
];

export const experienceEntry: ResumeItem = {
	id: 'experience-panel',
	tabId: 'tab-experience',
	kicker: 'Work history',
	heading: 'Experience',
	date: 'April 2025 – April 2026',
	role: 'Back-End Engineer',
	place: 'Diginesa · Magetan, Indonesia · Hybrid',
	details: [
		'Contributed to planning and technical discussions for software projects, translating product requirements into backend implementation. Developed APIs, business logic, and database integrations, and coordinated with cross-functional teammates on product and frontend integration needs.',
	],
};

export const educationEntry: ResumeItem = {
	id: 'education-panel',
	tabId: 'tab-education',
	kicker: 'Academic background',
	heading: 'Education',
	date: 'August 2024 – Present',
	role: 'B.Sc. in Informatics Engineering',
	place: 'Universitas Negeri Surabaya (UNESA) · Surabaya, Indonesia',
	details: [
		'GPA: 3.82 / 4.00 · Expected graduation: July 2028',
		'Relevant coursework includes data structures and algorithms, database systems, object-oriented programming, software engineering, operating systems, and computer architecture.',
	],
};

export const repositories: RepositoryItem[] = [
	{
		name: 'nvim',
		type: 'Configuration',
		languages: ['Lua'],
		description:
			'Personal Neovim configuration built on the LazyVim starter, with custom plugin setup and GitUI in place of Lazygit.',
		url: 'https://github.com/DinkyTrady/nvim',
	},
	{
		name: 'dotsfiles',
		type: 'Configuration',
		languages: ['Lua', 'Shell'],
		description:
			'Personal Linux dotfiles and setup scripts, organized to apply configuration files with GNU Stow.',
		url: 'https://github.com/DinkyTrady/dotsfiles',
	},
	{
		name: 'aplikasi-inventaris',
		type: 'Archived application',
		languages: ['Java'],
		description:
			'An archived, terminal-based CRUD inventory application for recording goods and tracking incoming and outgoing stock.',
		url: 'https://github.com/DinkyTrady/aplikasi-inventaris',
	},
	{
		name: 'odin-recipes',
		type: 'Learning project',
		languages: ['HTML'],
		description:
			'A small recipe website created while learning the fundamentals of web development through The Odin Project.',
		url: 'https://github.com/DinkyTrady/odin-recipes',
	},
	{
		name: 'examind',
		type: 'Learning platform',
		languages: ['HTML', 'Python', 'JavaScript', 'CSS'],
		description:
			'A Django learning platform with authentication and a dashboard for students and learners.',
		url: 'https://github.com/DinkyTrady/examind',
	},
	{
		name: 'backbasic',
		type: 'Learning',
		languages: ['C'],
		description:
			'A collection of notes and small programs from learning the C programming language.',
		url: 'https://github.com/DinkyTrady/backbasic',
	},
	{
		name: 'mybookshelf-flutter',
		type: 'Flutter application',
		languages: ['Dart', 'HTML', 'Kotlin'],
		description:
			'A Flutter library and bookshelf application with book details, book forms, authentication, and Firebase packages.',
		url: 'https://github.com/DinkyTrady/mybookshelf-flutter',
	},
	{
		name: 'school-management',
		type: 'School management',
		languages: ['HTML', 'Python', 'JavaScript', 'CSS', 'Lua'],
		description:
			'A Django school-management system for academic and administrative workflows, using HTMX and MySQL.',
		url: 'https://github.com/DinkyTrady/school-management',
	},
	{
		name: 'rock-paper-scissor',
		type: 'Learning project',
		languages: ['JavaScript', 'HTML'],
		description:
			'A five-round Rock, Paper, Scissors game that takes browser prompts as input and reports the final scores.',
		url: 'https://github.com/DinkyTrady/rock-paper-scissor',
	},
	{
		name: 'myshot',
		type: 'Wayland utility',
		languages: ['C', 'Makefile', 'Shell'],
		description:
			'A Wayland screenshot utility with a screen-freeze step, implemented with a small C program and a shell script.',
		url: 'https://github.com/DinkyTrady/myshot',
	},
	{
		name: 'IARS',
		type: 'Academic reservation system',
		languages: ['PHP', 'Blade', 'CSS', 'JavaScript'],
		description:
			'An academic room-reservation system covering room bookings and schedules, with administrative workflows for rooms, lecturers, courses, and users.',
		url: 'https://github.com/DinkyTrady/IARS',
	},
	{
		name: 'Arey-Web',
		type: 'React application',
		languages: ['TypeScript', 'CSS', 'JavaScript', 'HTML'],
		description:
			'A React and TypeScript web application organized around routing, pages, navigation, and shared components.',
		url: 'https://github.com/DinkyTrady/Arey-Web',
	},
	{
		name: 'smart-pet-water',
		type: 'Embedded systems',
		languages: ['C++', 'C'],
		description:
			'An ESP32 pet-fountain monitor that checks water level and cleanliness with ultrasonic and TDS sensors, then reports status through LEDs, a buzzer, and serial output.',
		url: 'https://github.com/DinkyTrady/smart-pet-water',
	},
];

export const allRepositories = [
	...repositories,
	{ name: 'Bookshelf-Api', languages: ['TypeScript', 'Dockerfile'] },
	{ name: 'Stocko-Supply', languages: ['HTML', 'Java', 'Dockerfile', 'JavaScript', 'CSS'] },
];

const languageCounts = new Map<string, number>();
for (const repository of allRepositories) {
	for (const language of repository.languages) {
		languageCounts.set(language, (languageCounts.get(language) ?? 0) + 1);
	}
}

export const skillGroups: SkillGroup[] = [
	{ name: 'Frontend & web', languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Blade'] },
	{ name: 'Backend & APIs', languages: ['Java', 'Python', 'PHP', 'TypeScript', 'JavaScript'] },
	{ name: 'DevOps & tooling', languages: ['Dockerfile', 'Shell', 'Makefile', 'Lua'] },
	{ name: 'Systems & embedded', languages: ['C', 'C++'] },
	{ name: 'Mobile', languages: ['Dart', 'Kotlin'] },
	{ name: 'Scientific coursework', languages: ['MATLAB', 'Typst'] },
].map((group) => ({
	name: group.name,
	languages: group.languages.map((language) => ({
		name: language,
		repositories: languageCounts.get(language) ?? 0,
	})),
}));

export const contacts: ContactItem[] = [
	{
		label: 'Email',
		value: 'ranoriginmycentral@gmail.com',
		href: 'mailto:ranoriginmycentral@gmail.com',
	},
	{
		label: 'GitHub',
		value: 'github.com/DinkyTrady',
		href: 'https://github.com/DinkyTrady',
		external: true,
	},
  {
    label: 'LinkedIn',
    value: "Randy Dinky Saputra",
    href: "https://www.linkedin.com/in/randy-dinky-saputra-4b042537a",
    external: true
  }
];
