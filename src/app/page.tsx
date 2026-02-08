/** @format */

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────
   NAV LINKS
   ───────────────────────────────────────────── */
const NAV_LINKS = [
	{ label: "About", href: "#about" },
	{ label: "Policies", href: "#policies" },
	{ label: "Track Record", href: "#track-record" },
	{ label: "Why Me", href: "#why-me" },
	{ label: "Gallery", href: "#gallery" },
	{ label: "Contact", href: "#contact" },
];

/* ─────────────────────────────────────────────
   POLICIES DATA
   ───────────────────────────────────────────── */
const POLICIES = [
	{
		number: "01",
		title: "Financial Transparency & Accountability",
		description:
			"Establish robust financial reporting systems to ensure every cedi is accounted for. Introduce quarterly audits and open-book practices for all association finances.",
	},
	{
		number: "02",
		title: "Capacity Building & Member Empowerment",
		description:
			"Launch training programmes in financial literacy, leadership, and professional development to uplift every member and strengthen the association from within.",
	},
	{
		number: "03",
		title: "Strategic Investment & Growth",
		description:
			"Leverage global networks of venture capitalists to attract investment into association-backed projects, creating real economic value for members.",
	},
	{
		number: "04",
		title: "Policy Advocacy & Institutional Reform",
		description:
			"Champion evidence-based policy reforms that protect members' interests and ensure the association's voice is heard at the highest levels of governance.",
	},
	{
		number: "05",
		title: "Youth & Emerging Leaders Development",
		description:
			"Create structured pathways for young professionals to contribute meaningfully, including mentorship, internship, and leadership pipeline programmes.",
	},
	{
		number: "06",
		title: "Technology & Digital Transformation",
		description:
			"Modernize the association's operations through digital platforms for communication, member management, and transparent governance processes.",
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
			"Access to a vast network of venture capitalists and international investors ready to fund viable projects — bringing real economic opportunities.",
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
			"Executive-level experience at top financial institutions — Zenith Bank, OmniBank, Old Mutual — demonstrates the ability to lead, deliver, and transform.",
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
			"Deep understanding of monetary policy, taxation, financial regulation, and their impact on citizens — ensuring informed and effective governance.",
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
			<PoliciesSection />
			<TrackRecordSection />
			<WhyMeSection />
			<GallerySection />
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
					<span className="text-[#b8860b]"> . </span>
					<span className="text-gradient">adams</span>
				</a>

				{/* Desktop links */}
				{/* <div className="flex items-center gap-8">
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-[13px] font-medium tracking-wide uppercase text-neutral-500 hover:text-neutral-900 transition-colors"
						>
							{link.label}
						</a>
					))}
				</div> */}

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
					mobileOpen ? "max-h-96 border-b border-neutral-100" : "max-h-0"
				} bg-white/95 backdrop-blur-md`}
			>
				<div className="px-6 py-4 flex flex-col gap-3">
					{NAV_LINKS.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={() => setMobileOpen(false)}
							className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors py-1"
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
						<p className="text-[13px] font-medium tracking-[0.2em] uppercase text- mb-6">
							Candidate for Vice Chairman
						</p>
						<h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-bold tracking-tight mb-6">
							Dr. Nene Adams
							<br />
							<span className="text-neutral-400">Asafotei</span>
						</h1>
						<p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-lg mb-10 font-light">
							Financial Economist &amp; Public Policy Advocate.
							<br />
							Two decades of leadership. A vision for transformation.
						</p>
						<div className="flex flex-wrap items-center gap-4">
							<a
								href="#policies"
								className="inline-flex items-center gap-2 bg-neutral-900 text-white px-7 py-3.5 text-sm font-medium tracking-wide rounded-full hover:bg-neutral-800 transition-colors max-md:w-full max-md:justify-center"
							>
								View Policies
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
								className="inline-flex items-center gap-2 border border-neutral-300 text-neutral-700 px-7 py-3.5 text-sm font-medium tracking-wide rounded-full hover:border-neutral-900 hover:text-neutral-900 transition-colors max-md:w-full max-md:justify-center"
							>
								Learn More
							</a>
						</div>
					</div>

					{/* Right: Portrait placeholder */}
					<div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade delay-300">
						<div className="relative">
							<div className="w-72 h-[420px] sm:w-80 sm:h-[460px] lg:w-[380px] lg:h-[520px] bg-neutral-100 rounded-[2rem] overflow-hidden relative">
								{/* Placeholder for portrait */}
								<div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400">
									<Image
										src="/images/nene.png"
										alt="Nene Adams Asafotei"
										width={350}
										height={500}
									/>
								</div>
							</div>
							{/* Decorative accent */}
							<div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#b8860b]/20 rounded-[1rem] -z-10" />
							<div className="absolute -top-4 -left-4 w-16 h-16 bg-[#b8860b]/5 rounded-[1rem] -z-10" />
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
					<div className="w-full h-3 bg-neutral-900 absolute animate-[scroll-line_2s_ease-in-out_infinite]" />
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
						<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-3">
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
							His research interests include poverty alleviation and
							microfinancing for SMEs, pension fund administration, investment
							banking and private wealth management, monetary and fiscal policy
							formulation in developing economies, and the role of electronic
							money in financial intermediation.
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
								<div key={i} className="border-t border-neutral-200 pt-4">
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
   POLICIES SECTION
   ───────────────────────────────────────────── */
function PoliciesSection() {
	const ref = useReveal();

	return (
		<section
			id="policies"
			className="py-24 md:py-32 bg-neutral-950 text-white"
			ref={ref}
		>
			<div className="max-w-6xl mx-auto px-6 reveal">
				<div className="mb-16 max-w-2xl">
					<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-3">
						Policies
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						A clear agenda for
						<br />
						meaningful change.
					</h2>
					<p className="text-neutral-400 text-base md:text-lg leading-relaxed">
						Six strategic pillars designed to strengthen the association,
						empower its members, and drive sustainable progress.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 rounded-2xl overflow-hidden">
					{POLICIES.map((policy) => (
						<div
							key={policy.number}
							className="bg-neutral-950 p-8 md:p-10 group hover:bg-neutral-900 transition-colors duration-300"
						>
							<span className="text-[11px] font-mono tracking-wider text-[#b8860b]">
								{policy.number}
							</span>
							<h3 className="font-semibold text-lg mt-3 mb-3 leading-snug group-hover:text-[#b8860b] transition-colors duration-300">
								{policy.title}
							</h3>
							<p className="text-sm text-neutral-500 leading-relaxed">
								{policy.description}
							</p>
						</div>
					))}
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
					<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-3">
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
								<span className="text-[11px] tracking-[0.2em] uppercase text-[#b8860b] font-semibold">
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
					<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-3">
						Why Me
					</p>
					<h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
						The right person,
						<br />
						at the right time.
					</h2>
					<p className="text-neutral-500 text-base md:text-lg leading-relaxed">
						Combining academic rigour, global networks, executive experience,
						and policy expertise to deliver the leadership this association
						deserves.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{WHY_ME.map((item, i) => (
						<div
							key={i}
							className="bg-white rounded-2xl p-8 md:p-10 border border-neutral-100 hover:border-neutral-200 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
						>
							<div className="w-12 h-12 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-5">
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
					<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-3">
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
							{/* Placeholder */}
							<div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400">
								{item.image ?
									<Image
										src={item.image}
										// width={400}
										// height={500}
										fill
										alt={item.caption}
										className="object-cover object-left"
									/>
								:	null}
								<span className="text-[10px] tracking-wider uppercase mt-2 opacity-30">
									Photo
								</span>
							</div>

							{/* Hover overlay */}
							<div className="absolute inset-0 bg-neutral-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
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
					<p className="text-[11px] tracking-[0.3em] uppercase text-[#b8860b] font-medium mb-4">
						Support the Vision
					</p>
					<h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-2xl mx-auto leading-tight">
						Together, we build a stronger association.
					</h2>
					<p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto mb-10">
						Dr. Nene Adams Asafotei is ready to serve. Join the movement for
						transparent, competent, and visionary leadership.
					</p>
					<a
						href="https://wa.me/+233557437276?text=Hello%20Dr.%20Nene%20Adams%20Asafotei%2C%20I%20would%20like%20to%20connect%20regarding%20your%20campaign."
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 bg-[#b8860b] text-white px-8 py-4 text-sm font-medium tracking-wide rounded-full hover:bg-[#a0750a] transition-colors"
					>
						Let's Chat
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
							nene<span className="text-[#b8860b]">.</span>
						</a>
						<span className="text-xs text-neutral-500">
							Dr. Nene Adams Asafotei — Vice Chairman Campaign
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
							href="#policies"
							className="text-xs text-neutral-500 hover:text-white transition-colors"
						>
							Policies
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
						Vice Chairman.
					</p>
					<p className="text-[11px] text-neutral-600">Built with purpose.</p>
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
