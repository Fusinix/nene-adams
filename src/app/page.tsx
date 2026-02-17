/** @format */

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────
   NAV LINKS
   ───────────────────────────────────────────── */
const NAV_LINKS = [
	{ label: "About", href: "#about" },
	{ label: "Party Roles", href: "#party-roles" },
	{ label: "Agenda", href: "#agenda" },
	{ label: "Think Tank", href: "#think-tank" },
	{ label: "Youth", href: "#youth" },
	{ label: "Track Record", href: "#track-record" },
	{ label: "Contact", href: "#contact" },
];

/* ─────────────────────────────────────────────
   TRANSFORMATIONAL AGENDA DATA
   ───────────────────────────────────────────── */
const AGENDA_ITEMS = [
	{
		number: "01",
		title: "Restructure ProForum as NDC's Intellectual Resource",
		description:
			"Transform ProForum to be the go-to intellectual resource base for the NDC, driving evidence-based policy and strategic direction.",
	},
	{
		number: "02",
		title: "Create Value Through Speaking & Debates",
		description:
			"Create value for members through speaking engagements and intellectual debates that elevate professional discourse and public policy.",
	},
	{
		number: "03",
		title: "Mobilise Financial Resources",
		description:
			"Mobilise financial resources to support the Forum's activities and sponsor qualified members to pursue professional and academic growth.",
	},
	{
		number: "04",
		title: "Influence Party Policies",
		description:
			"Influence party policies by issuing policy briefs and academic papers grounded in research, data, and professional expertise.",
	},
	{
		number: "05",
		title: "Enhance Governance Capacity",
		description:
			"Enhance governance capacity of members through training, workshops, and conferences that build leadership and technical skills.",
	},
	{
		number: "06",
		title: "Align with International Institutions",
		description:
			"Align the forum with international governance and leadership institutions, expanding the network's global relevance and influence.",
	},
	{
		number: "07",
		title: "Expand to 20+ Countries",
		description:
			"Increase membership by establishing branches in at least 20 more countries, building a truly global network of NDC professionals.",
	},
	{
		number: "08",
		title: "Promote Gender Equity & Inclusion",
		description:
			"Promote gender equity, diversity, and inclusion in all forum activities, ensuring every voice is heard and represented.",
	},
	{
		number: "09",
		title: "Secure Permanent ProForum Office",
		description:
			"Work to get a permanent office for ProForum to ensure all functional departments get a functional, well-resourced workspace.",
	},
	{
		number: "10",
		title: "Align Departments with Government & Party",
		description:
			"Align all functional departments to the office of the government and the Party as a whole for coordinated impact.",
	},
	{
		number: "11",
		title: "Support NDC Electoral Campaigns",
		description:
			"Support NDC electoral campaigns by providing manpower, funding, and strategic professional expertise to secure victories.",
	},
];

/* ─────────────────────────────────────────────
   NDC PARTY ROLES DATA
   ───────────────────────────────────────────── */
const PARTY_ROLES = [
	{
		category: "Tema West Constituency",
		roles: [
			"Elder, St James E branch, Lashibi",
			"Chairman, Finance Committee (2020 elections)",
			"Parliamentary Candidate Aspirant (2024 NDC Primaries)",
		],
	},
	{
		category: "Regional & National",
		roles: [
			"Member, Regional Reorganization Committee (pre-2024 elections)",
			"Member, GAR Eastern Corridor for JDM (2024 elections)",
			"Member, Presidential Campaign Secretariat led by Prof Joshua Alabi (2024)",
		],
	},
	{
		category: "NDC Professional Forum",
		roles: [
			"Executive Member, GAR ProForum Chapter",
			"Chairman, Finance, Economic & Social Development Committee",
			"Member, Constituency Committee Connect Programme (GAR ProForum)",
		],
	},
];

/* ─────────────────────────────────────────────
   CONTRIBUTIONS DATA
   ───────────────────────────────────────────── */
const CONTRIBUTIONS = [
	{
		icon: (
			<svg
				className="w-6 h-6"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
				/>
			</svg>
		),
		title: "Financial Stewardship",
		description:
			"As Chairman of the Finance Committee, Tema West Constituency (2020 elections), he played a key role in mobilizing resources for the party's electoral efforts.",
	},
	{
		icon: (
			<svg
				className="w-6 h-6"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
				/>
			</svg>
		),
		title: "Policy Advocacy",
		description:
			"A strong proponent of the 24-Hour Economy Policy, he has helped shape the NDC's economic agenda through evidence-based policy development.",
	},
	{
		icon: (
			<svg
				className="w-6 h-6"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"
				/>
			</svg>
		),
		title: "Campaign Engagement",
		description:
			"As Member of the Presidential Campaign Secretariat (2024 elections), he contributed to strategizing for John Dramani Mahama's successful campaign.",
	},
	{
		icon: (
			<svg
				className="w-6 h-6"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
				/>
			</svg>
		),
		title: "Professional Forum Leadership",
		description:
			"As Chairman of Finance, Economic & Social Development Committee (GAR ProForum), he has mobilised professionals to support NDC's vision.",
	},
];

/* ─────────────────────────────────────────────
   THINK TANK PILLARS
   ───────────────────────────────────────────── */
const THINK_TANK_PILLARS = [
	{
		title: "Policy Research & Analysis",
		description:
			"Leverage professionals' expertise to generate impactful policy papers and recommendations.",
	},
	{
		title: "Expert Engagement",
		description:
			"Foster collaboration among professionals, policymakers, and stakeholders for inclusive decision-making.",
	},
	{
		title: "Capacity Building",
		description:
			"Enhance members' skills in policy analysis, advocacy, and leadership.",
	},
	{
		title: "Strategic Partnerships",
		description:
			"Collaborate with think tanks, academia, and international organizations to amplify impact.",
	},
];

/* ─────────────────────────────────────────────
   ACHIEVEMENTS DATA
   ───────────────────────────────────────────── */
const ACHIEVEMENTS = [
	{
		year: "20+ Years",
		title: "Banking & Finance Experience",
		description:
			"Over two decades in banking, insurance, management consulting, and venture capital — ten at managerial and executive levels.",
	},
	{
		year: "PhD Finance",
		title: "SMC University, Switzerland",
		description:
			'Dissertation on "Understanding the nature of Banking Competition and Financial Stability in Ghana" — cutting-edge research with real-world impact.',
	},
	{
		year: "USD 1B+",
		title: "Investment Network Access",
		description:
			"Built a global network of venture capitalists ready to invest in viable projects exceeding USD 1 billion with sovereign guarantee backing.",
	},
	{
		year: "Senior Lecturer",
		title: "University of Professional Studies, Accra",
		description:
			"Senior Adjunct Lecturer at UPSA School of Graduate Studies — teaching Compliance and Regulations of Pension Schemes to the next generation.",
	},
	{
		year: "Global Reach",
		title: "PwC, Zenith Bank, OmniBank & More",
		description:
			"Career spanning PricewaterhouseCoopers, Zenith Bank Ghana, Union Savings & Loans (OmniBank), Provident Life (Old Mutual), and more.",
	},
	{
		year: "MA & MBA",
		title: "University of Ghana & University of Leicester",
		description:
			"MA Economic Policy Management (Monetary Economics) from UG Legon, MBA Finance from the University of Leicester, UK.",
	},
];

/* ─────────────────────────────────────────────
   WHY ME DATA
   ───────────────────────────────────────────── */
const WHY_ME = [
	{
		icon: (
			<svg
				className="w-7 h-7"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
				/>
			</svg>
		),
		title: "Academic Excellence",
		description:
			"PhD in Finance, MA in Economic Policy, MBA in Finance — a rare combination of academic depth that translates directly into sound policy decisions.",
	},
	{
		icon: (
			<svg
				className="w-7 h-7"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
				/>
			</svg>
		),
		title: "Global Network",
		description:
			"Access to a vast network of venture capitalists and international investors ready to fund viable projects — bringing real economic opportunities to ProForum members.",
	},
	{
		icon: (
			<svg
				className="w-7 h-7"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
				/>
			</svg>
		),
		title: "Proven Leadership",
		description:
			"Executive-level experience at Zenith Bank, OmniBank, Old Mutual, and PwC — plus active NDC campaign roles from constituency to presidential level.",
	},
	{
		icon: (
			<svg
				className="w-7 h-7"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.5}
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
				/>
			</svg>
		),
		title: "Policy Expertise",
		description:
			"Deep understanding of monetary policy, taxation, financial regulation, and the 24-Hour Economy Policy — ensuring informed and effective governance.",
	},
];

/* ─────────────────────────────────────────────
   GALLERY PLACEHOLDERS
   ───────────────────────────────────────────── */
const GALLERY_ITEMS = [
	{
		id: 1,
		caption: "Community Engagement",
		aspect: "aspect-[4/3]",
		image: "/images/community-work.jpeg",
	},
	{
		id: 2,
		caption: "Leadership Forum",
		aspect: "aspect-square",
		image: "/images/community-work-2.jpeg",
	},
	{ id: 3, caption: "Policy Roundtable", aspect: "aspect-[3/4]", image: "" },
	{ id: 4, caption: "Member Outreach", aspect: "aspect-[4/3]", image: "" },
	{ id: 5, caption: "Conference Speaker", aspect: "aspect-square", image: "" },
	{ id: 6, caption: "Stakeholder Meeting", aspect: "aspect-[4/3]", image: "" },
];

/* ═════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═════════════════════════════════════════════ */
export default function Home() {
	return (
		<div className="min-h-screen">
			<Navbar />
			<HeroSection />
			<StatsBar />
			<AboutSection />
			<PartyRolesSection />
			<AgendaSection />
			<ThinkTankSection />
			<YouthSection />
			<TrackRecordSection />
			<WhyMeSection />
			{/* <GallerySection /> */}
			<Footer />
		</div>
	);
}

/* ─────────────────────────────────────────────
   NAVBAR
   ───────────────────────────────────────────── */
function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 50);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<nav
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
				scrolled ?
					"bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_#e5e5e5]"
				:	"bg-transparent"
			}`}
		>
			<div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
				{/* Logo */}
				<a href="#" className="font-serif font-bold text-xl tracking-tight">
					<span className="text-neutral-900">nene</span>
					<span className="text-red-600">.</span>
				</a>

				{/* Desktop links */}
				<div className="hidden md:flex items-center gap-8">
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-[13px] font-medium tracking-wide uppercase text-neutral-500 hover:text-red-600 transition-colors"
						>
							{link.label}
						</a>
					))}
				</div>

				{/* Mobile hamburger */}
				<button
					onClick={() => setMobileOpen(!mobileOpen)}
					className="md:hidden p-2 -mr-2"
					aria-label="Toggle menu"
				>
					<div className="w-5 flex flex-col gap-1">
						<span
							className={`block h-[1.5px] bg-neutral-900 transition-all duration-300 ${
								mobileOpen ? "rotate-45 translate-y-[5.5px]" : ""
							}`}
						/>
						<span
							className={`block h-[1.5px] bg-neutral-900 transition-all duration-300 ${
								mobileOpen ? "opacity-0" : ""
							}`}
						/>
						<span
							className={`block h-[1.5px] bg-neutral-900 transition-all duration-300 ${
								mobileOpen ? "-rotate-45 -translate-y-[5.5px]" : ""
							}`}
						/>
					</div>
				</button>
			</div>

			{/* Mobile menu */}
			<div
				className={`md:hidden overflow-hidden transition-all duration-400 ${
					mobileOpen ? "max-h-[500px] border-b border-neutral-100" : "max-h-0"
				} bg-white/95 backdrop-blur-md`}
			>
				<div className="px-6 py-4 flex flex-col gap-3">
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={() => setMobileOpen(false)}
							className="text-sm font-medium text-neutral-600 hover:text-red-600 transition-colors py-1"
						>
							{link.label}
						</a>
					))}
				</div>
			</div>
		</nav>
	);
}

/* ─────────────────────────────────────────────
   HERO SECTION
   ───────────────────────────────────────────── */
function HeroSection() {
	return (
		<section className="relative min-h-screen flex items-center pt-16">
			<div className="max-w-6xl mx-auto px-6 w-full">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
					{/* Left: Text */}
					<div className="animate-slide-up order-2 lg:order-1">
						<p className="text-[13px] font-medium tracking-[0.2em] uppercase text-red-600 mb-6">
							Global Vice President Candidate, NDC Professional Forum
						</p>
						<h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-bold tracking-tight mb-6">
							Dr. Nene Adams
							<br />
							<span className="text-primary">Asafotei</span>
						</h1>
						<p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-lg mb-4 font-light">
							Transformational Leader. Economic Visionary.
							<br />
							Strategic Thinker &amp; Planner.
						</p>
						<p className="text-sm text-red-600/80 font-medium tracking-wide mb-10">
							Empowering Today, Transforming Tomorrow.
						</p>
						<div className="flex flex-wrap items-center gap-4">
							<a
								href="#agenda"
								className="inline-flex items-center gap-2 bg-red-600 text-white px-7 py-3.5 text-sm font-medium tracking-wide rounded-full hover:bg-red-700 transition-colors max-md:w-full max-md:justify-center"
							>
								View Agenda
								<svg
									className="w-4 h-4"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									strokeWidth={2}
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="m19.5 8.25-7.5 7.5-7.5-7.5"
									/>
								</svg>
							</a>
							<a
								href="#about"
								className="inline-flex items-center gap-2 border border-neutral-300 text-neutral-700 px-7 py-3.5 text-sm font-medium tracking-wide rounded-full hover:border-red-600 hover:text-red-600 transition-colors max-md:w-full max-md:justify-center"
							>
								Learn More
							</a>
						</div>
					</div>

					{/* Right: Portrait */}
					<div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade delay-300">
						<div className="relative">
							<div className="w-72 h-[420px] sm:w-80 sm:h-[460px] lg:w-[380px] lg:h-[520px] bg-neutral-100 rounded-[2rem] overflow-hidden relative">
								<div className="absolute inset-0 flex flex-col items-center justify-end text-neutral-400">
									<Image
										src="/images/bg-rem-2.png"
										alt="Dr. Nene Adams Asafotei"
										width={350}
										height={600}
									/>
								</div>
							</div>
							{/* Decorative accent */}
							<div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-red-600/20 rounded-[1rem] -z-10" />
							<div className="absolute -top-4 -left-4 w-16 h-16 bg-red-600/5 rounded-[1rem] -z-10" />
						</div>
					</div>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className="max-md:hidden absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade delay-500">
				<span className="text-[10px] tracking-[0.3em] uppercase text-neutral-400">
					Scroll
				</span>
				<div className="w-[1px] h-8 bg-neutral-300 relative overflow-hidden">
					<div className="w-full h-3 bg-red-600 absolute animate-[scroll-line_2s_ease-in-out_infinite]" />
				</div>
			</div>

			<style jsx>{`
				@keyframes scroll-line {
					0% {
						top: -12px;
					}
					100% {
						top: 32px;
					}
				}
			`}</style>
		</section>
	);
}

/* ─────────────────────────────────────────────
   STATS BAR
   ───────────────────────────────────────────── */
function StatsBar() {
	return (
		<section className="border-y border-neutral-100 bg-neutral-50/50">
			<div className="max-w-6xl mx-auto px-6">
				<div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-neutral-100">
					{[
						{ value: "20+", label: "Years Experience" },
						{ value: "PhD", label: "Finance" },
						{ value: "$1B+", label: "Network Access" },
						{ value: "3", label: "Advanced Degrees" },
					].map((stat, i) => (
						<div key={i} className="py-8 md:py-10 px-4 text-center">
							<div className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-1">
								{stat.value}
							</div>
							<div className="text-[11px] md:text-xs tracking-[0.15em] uppercase text-neutral-500 font-medium">
								{stat.label}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   ABOUT SECTION
   ───────────────────────────────────────────── */
function AboutSection() {
	const ref = useReveal();

	return (
		<section id="about" className="py-24 md:py-32" ref={ref}>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
					{/* Label */}
					<div className="lg:col-span-4">
						<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
							About
						</p>
						<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight">
							A leader built
							<br />
							on expertise.
						</h2>
					</div>

					{/* Content */}
					<div className="lg:col-span-8 space-y-6">
						<p className="text-neutral-600 leading-relaxed text-base md:text-lg">
							Dr. Nene Adams Asafotei is a Financial Economist and Public Policy
							Advocate with expertise spanning financial management and
							modeling, economic intelligence, monetary policy, strategic
							management, commercial and investment banking, derivative
							instruments and markets, taxation and fraud examination, forensic
							auditing, corporate and venture capital funding, and financial
							markets operations.
						</p>
						<p className="text-neutral-600 leading-relaxed text-base md:text-lg">
							As a Senior Adjunct Lecturer with the School of Graduate Studies
							at the University of Professional Studies, Accra (UPSA), he
							lectures in Compliance and Regulations of Pension Schemes —
							shaping the next generation of financial leaders while continuing
							to contribute to policy discourse.
						</p>
						<p className="text-neutral-600 leading-relaxed text-base md:text-lg">
							A dedicated NDC member with roles spanning constituency to
							national levels, Dr. Asafotei is a committed leader driving
							NDC&apos;s growth and policies through expertise, integrity, and
							unwavering service.
						</p>

						{/* Education highlights */}
						<div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
							{[
								{
									degree: "PhD Finance",
									school: "SMC University, Switzerland",
								},
								{
									degree: "MA Economic Policy",
									school: "University of Ghana, Legon",
								},
								{
									degree: "MBA Finance",
									school: "University of Leicester, UK",
								},
							].map((edu, i) => (
								<div key={i} className="border-t border-red-600/20 pt-4">
									<div className="font-semibold text-sm text-neutral-900">
										{edu.degree}
									</div>
									<div className="text-xs text-neutral-500 mt-1">
										{edu.school}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   NDC PARTY ROLES SECTION
   ───────────────────────────────────────────── */
function PartyRolesSection() {
	const ref = useReveal();

	return (
		<section
			id="party-roles"
			className="py-24 md:py-32 bg-neutral-50"
			ref={ref}
		>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="mb-16 max-w-2xl">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
						NDC Party Roles
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						Committed at every level
						<br />
						of the party.
					</h2>
					<p className="text-neutral-500 text-base md:text-lg leading-relaxed">
						From constituency grassroots to national campaign strategy — a track
						record of dedicated party service.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{PARTY_ROLES.map((group, i) => (
						<div
							key={i}
							className="bg-white p-8 border border-neutral-100 hover:border-red-600/20 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
						>
							<h3 className="font-semibold text-lg mb-5 text-neutral-900">
								{group.category}
							</h3>
							<ul className="space-y-3">
								{group.roles.map((role, j) => (
									<li key={j} className="flex items-start gap-3">
										<span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
										<span className="text-sm text-neutral-600 leading-relaxed">
											{role}
										</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Contributions */}
				<div className="mt-20">
					<h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight mb-10">
						Contributions &amp; Initiatives
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{CONTRIBUTIONS.map((item, i) => (
							<div
								key={i}
								className="bg-white p-8 border border-neutral-100 hover:border-red-600/20 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
							>
								<div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center mb-4">
									{item.icon}
								</div>
								<h4 className="font-semibold text-base mb-2">{item.title}</h4>
								<p className="text-sm text-neutral-500 leading-relaxed">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   TRANSFORMATIONAL AGENDA SECTION
   ───────────────────────────────────────────── */
function AgendaSection() {
	const ref = useReveal();

	return (
		<section
			id="agenda"
			className="py-24 md:py-32 bg-neutral-950 text-white"
			ref={ref}
		>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="mb-16 max-w-2xl">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-500 font-medium mb-3">
						Transformational Agenda
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						A clear agenda for
						<br />
						ProForum&apos;s transformation.
					</h2>
					<p className="text-neutral-400 text-base md:text-lg leading-relaxed">
						Eleven strategic pillars designed to restructure, empower, and
						globalise the NDC Professional Forum.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 overflow-hidden">
					{AGENDA_ITEMS.map((item) => (
						<div
							key={item.number}
							className="bg-neutral-950 p-8 md:p-10 group hover:bg-neutral-900 transition-colors duration-300"
						>
							<span className="text-[11px] font-mono tracking-wider text-red-500">
								{item.number}
							</span>
							<h3 className="font-semibold text-lg mt-3 mb-3 leading-snug group-hover:text-red-400 transition-colors duration-300">
								{item.title}
							</h3>
							<p className="text-sm text-neutral-500 leading-relaxed">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   THINK TANK SECTION
   ───────────────────────────────────────────── */
function ThinkTankSection() {
	const ref = useReveal();

	return (
		<section id="think-tank" className="py-24 md:py-32" ref={ref}>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
					{/* Left */}
					<div className="lg:col-span-5">
						<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
							The Vision
						</p>
						<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6">
							Transforming ProForum into a Policy Think Tank
						</h2>
						<p className="text-neutral-500 text-base md:text-lg leading-relaxed mb-8">
							The NDC Professionals Forum, a vibrant network of experts across
							various fields, is poised for transformation under Dr.
							Asafotei&apos;s leadership as Global Vice President — evolving
							into a premier policy think tank driving NDC&apos;s agenda with
							evidence-based insights.
						</p>

						{/* Goals */}
						<div className="space-y-4">
							<h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
								Goals
							</h3>
							{[
								"Inform NDC's policy decisions with expert insights",
								"Enhance the forum's influence in Ghana's policy landscape",
								"Empower professionals to drive national development",
							].map((goal, i) => (
								<div key={i} className="flex items-start gap-3">
									<svg
										className="w-5 h-5 text-red-600 mt-0.5 shrink-0"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										strokeWidth={2}
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="m4.5 12.75 6 6 9-13.5"
										/>
									</svg>
									<span className="text-sm text-neutral-600 leading-relaxed">
										{goal}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Right: Pillars */}
					<div className="lg:col-span-7">
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
							{THINK_TANK_PILLARS.map((pillar, i) => (
								<div
									key={i}
									className="bg-neutral-50 p-8 border border-neutral-100 hover:border-red-600/20 transition-all duration-300"
								>
									<div className="w-10 h-10 rounded-lg bg-red-600/10 text-red-600 flex items-center justify-center mb-4 font-serif font-bold text-lg">
										{String(i + 1).padStart(2, "0")}
									</div>
									<h3 className="font-semibold text-base mb-2">
										{pillar.title}
									</h3>
									<p className="text-sm text-neutral-500 leading-relaxed">
										{pillar.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   YOUTH SECTION
   ───────────────────────────────────────────── */
function YouthSection() {
	const ref = useReveal();

	return (
		<section
			id="youth"
			className="py-24 md:py-32 bg-red-900 text-white"
			ref={ref}
		>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
					{/* Left: Image */}
					<div className="relative">
						<div className="aspect-[4/3] bg-red-700/30 overflow-hidden relative">
							<Image
								src="/images/community-work.jpeg"
								alt="Youth engagement and empowerment"
								fill
								className="object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-red-900/40 to-transparent" />
						</div>
						{/* Decorative */}
						<div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-white/20 rounded-[1rem] -z-10" />
					</div>

					{/* Right: Content */}
					<div>
						<p className="text-[11px] tracking-[0.3em] uppercase text-red-200 font-medium mb-3">
							Youth &amp; Emerging Leaders
						</p>
						<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6">
							Investing in the next
							<br />
							generation of leaders.
						</h2>
						<p className="text-red-100/90 text-base md:text-lg leading-relaxed mb-8">
							Young professionals are the future of the NDC and Ghana. Dr.
							Asafotei is committed to creating structured pathways for emerging
							leaders to contribute meaningfully and rise through the ranks.
						</p>

						<div className="space-y-5">
							{[
								{
									title: "Mentorship Programmes",
									description:
										"Pairing young professionals with experienced leaders for career guidance and political development.",
								},
								{
									title: "Skills Training",
									description:
										"Workshops in policy analysis, financial literacy, leadership, and digital skills to build capacity.",
								},
								{
									title: "Leadership Pipeline",
									description:
										"Structured internship and leadership programmes ensuring youth have a clear path to influence.",
								},
								{
									title: "Global Exposure",
									description:
										"Connecting young members with international governance institutions and professional networks.",
								},
							].map((item, i) => (
								<div key={i} className="flex items-start gap-4">
									<div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
										<span className="text-xs font-bold text-white">
											{String(i + 1).padStart(2, "0")}
										</span>
									</div>
									<div>
										<h3 className="font-semibold text-base mb-1">
											{item.title}
										</h3>
										<p className="text-sm text-red-100/70 leading-relaxed">
											{item.description}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   TRACK RECORD SECTION
   ───────────────────────────────────────────── */
function TrackRecordSection() {
	const ref = useReveal();

	return (
		<section id="track-record" className="py-24 md:py-32" ref={ref}>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="mb-16 max-w-2xl">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
						Track Record
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						Results speak
						<br />
						louder than promises.
					</h2>
					<p className="text-neutral-500 text-base md:text-lg leading-relaxed">
						A career defined by leadership, excellence, and transformative
						impact across finance, academia, and policy.
					</p>
				</div>

				<div className="space-y-0 border-t border-neutral-200">
					{ACHIEVEMENTS.map((item, i) => (
						<div
							key={i}
							className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-neutral-100 group hover:bg-neutral-50 transition-colors px-2 md:px-4 -mx-2 md:-mx-4 rounded-lg"
						>
							<div className="md:col-span-3">
								<span className="text-[11px] tracking-[0.2em] uppercase text-red-600 font-semibold">
									{item.year}
								</span>
							</div>
							<div className="md:col-span-3">
								<h3 className="font-semibold text-neutral-900 text-base">
									{item.title}
								</h3>
							</div>
							<div className="md:col-span-6">
								<p className="text-sm text-neutral-500 leading-relaxed">
									{item.description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   WHY ME SECTION
   ───────────────────────────────────────────── */
function WhyMeSection() {
	const ref = useReveal();

	return (
		<section id="why-me" className="py-24 md:py-32 bg-neutral-50" ref={ref}>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="text-center mb-16 max-w-2xl mx-auto">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
						Why Me
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						The right person,
						<br />
						at the right time.
					</h2>
					<p className="text-neutral-500 text-base md:text-lg leading-relaxed">
						Combining academic rigour, global networks, executive experience,
						and policy expertise to deliver the transformational leadership
						ProForum deserves.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{WHY_ME.map((item, i) => (
						<div
							key={i}
							className="bg-white p-8 md:p-10 border border-neutral-100 hover:border-red-600/20 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
						>
							<div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center mb-5">
								{item.icon}
							</div>
							<h3 className="font-semibold text-lg mb-3">{item.title}</h3>
							<p className="text-sm text-neutral-500 leading-relaxed">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   GALLERY SECTION
   ───────────────────────────────────────────── */
function GallerySection() {
	const ref = useReveal();

	return (
		<section id="gallery" className="py-24 md:py-32" ref={ref}>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="mb-16 max-w-2xl">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-600 font-medium mb-3">
						Gallery
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight">
						In the field &amp;
						<br />
						in the community.
					</h2>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{GALLERY_ITEMS.map((item) => (
						<div
							key={item.id}
							className={`${item.aspect} bg-neutral-100 rounded-xl overflow-hidden relative group cursor-pointer`}
						>
							{/* Image or placeholder */}
							<div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400">
								{item.image ?
									<Image
										src={item.image}
										fill
										alt={item.caption}
										className="object-cover object-left"
									/>
								:	null}
								{!item.image && (
									<>
										<svg
											className="w-10 h-10 opacity-20"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
											strokeWidth={1}
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
											/>
										</svg>
										<span className="text-[10px] tracking-wider uppercase mt-2 opacity-30">
											Photo
										</span>
									</>
								)}
							</div>

							{/* Hover overlay */}
							<div className="absolute inset-0 bg-red-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
								<span className="text-white text-sm font-medium">
									{item.caption}
								</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

/* ─────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────── */
function Footer() {
	return (
		<footer id="contact" className="bg-neutral-950 text-white">
			{/* CTA Section */}
			<div className="border-b border-neutral-800">
				<div className="max-w-6xl mx-auto px-6 py-20 md:py-28 text-center">
					<p className="text-[11px] tracking-[0.3em] uppercase text-red-500 font-medium mb-4">
						Support the Vision
					</p>
					<h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-2xl mx-auto leading-tight">
						Re-energizing ProForum for a stronger tomorrow.
					</h2>
					<p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto mb-10">
						Dr. Nene Adams Asafotei brings expert-driven economic revival to
						drive growth, create jobs, and empower professionals. He&apos;s got
						the vision, the track record, and the impact.
					</p>
					<a
						href="https://wa.me/+233557437276?text=Hello%20Dr.%20Nene%20Adams%20Asafotei%2C%20I%20would%20like%20to%20connect%20regarding%20your%20campaign."
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 text-sm font-medium tracking-wide rounded-full hover:bg-red-700 transition-colors"
					>
						Let&apos;s Chat
						<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
						</svg>
					</a>
				</div>
			</div>

			{/* Bottom bar */}
			<div className="max-w-6xl mx-auto px-6 py-8">
				<div className="flex flex-col md:flex-row items-center justify-between gap-6">
					<div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
						<a href="#" className="font-serif font-bold text-lg">
							nene<span className="text-red-500">.</span>
						</a>
						<span className="text-xs text-neutral-500">
							Dr. Nene Adams Asafotei — Global Vice President Campaign
						</span>
					</div>

					<div className="flex items-center gap-6">
						<a
							href="#about"
							className="text-xs text-neutral-500 hover:text-white transition-colors"
						>
							About
						</a>
						<a
							href="#agenda"
							className="text-xs text-neutral-500 hover:text-white transition-colors"
						>
							Agenda
						</a>
						<a
							href="#track-record"
							className="text-xs text-neutral-500 hover:text-white transition-colors"
						>
							Track Record
						</a>
					</div>
				</div>

				<div className="border-t border-neutral-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
					<p className="text-[11px] text-neutral-600">
						&copy; {new Date().getFullYear()} All rights reserved. Campaign for
						Global Vice President — NDC Professional Forum.
					</p>
					<p className="text-[11px] text-neutral-600">
						Empowering Today, Transforming Tomorrow.
					</p>
				</div>
			</div>
		</footer>
	);
}

/* ─────────────────────────────────────────────
   REVEAL ON SCROLL HOOK
   ───────────────────────────────────────────── */
function useReveal() {
	const ref = useRef<HTMLElement>(null);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const el = entry.target.querySelector(".reveal");
					if (el) {
						if (entry.isIntersecting) {
							el.classList.add("visible");
						}
					}
				});
			},
			{ threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return ref;
}
