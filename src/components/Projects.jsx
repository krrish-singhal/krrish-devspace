import { memo } from 'react';
import {
  FaCarSide,
  FaComments,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaMobileAlt,
  FaServer,
  FaShoppingBag,
  FaTicketAlt,
  FaUserTie,
  FaUsersCog,
  FaWhatsapp,
} from 'react-icons/fa';
import OrbixImage from '../assets/Orbix.png';
import GetHiredImage from '../assets/get_hired.png';
import AupulensImage from '../assets/aupulens.png';
import DevaWallsImage from '../assets/deva_walls.png';
import MSTradersImage from '../assets/mas_traders.png';


const projectSections = [
  {
    title: 'Live Production Projects',
    subtitle: 'Platforms currently built for real users, operational workflows, and live data.',
    icon: FaServer,
    projects: [
      {
        title: 'DKJU ERP System',
        period: 'Mar 2026 - Present',
        icon: FaServer,
        image: '/dkju.png',
        description:
          'Developed and maintained a large-scale education ERP platform managing admissions, student records, fee management, academic tracking, transfer processes, and institutional administration across South India.',
        tags: ['40K+ live users', 'Admissions', 'Fees', 'Academic tracking', 'Administration'],
        live: 'https://www.dkju.in',
      },
      {
        title: 'CrewHive',
        period: 'Apr 2026 - Present',
        icon: FaWhatsapp,
        image: '/crewhive.png',
        description:
          'Developed an automated WhatsApp-based platform powered by a self-coded bot system to provide rural and village-level employment opportunities through automated communication and task distribution.',
        tags: ['WhatsApp Automation', 'APIs', 'Backend Systems', 'Rural Employment'],
        live: 'https://crew-hive-one.vercel.app',
      },
      {
        title: 'TicketLelo',
        period: 'Mar 2023',
        icon: FaTicketAlt,
        image: '/ticketlelo.png',
        description:
          'Built an end-to-end event and ticket management ecosystem where organizers can host, manage, approve, and execute events with custom forms, payments, email automation, and dashboards.',
        tags: ['Next.js', 'Payment Gateway', 'Role-Based Access', 'Email Automation'],
        live: 'https://www.ticketlelo.com',
      },
      {
        title: 'eJamaath',
        period: '2026 - Present',
        icon: FaServer,
        image: '/ejamaath.png',
        description:
          'Developed a centralized administration platform to digitize mosque (Mahal) operations and community management. Engineered a robust multi-tenant ecosystem featuring automated billing, dynamic certificate generation, comprehensive member census tracking, and inventory management across secure, localized custom portals.',
        tags: ['SaaS Platform', 'Multi-tenant', 'Role-Based Access', 'Next.js', 'Payment Gateway', 'Database Optimization'],
        live: 'https://www.ejamaath.com',
      },
      {
        title: 'Aupulens',
        period: '2026 - Present',
        icon: FaServer,
        image: AupulensImage,
        description:
          'An AI native automation system designed for businesses to handle everything required for their business and make every workflow of the user to their fingertips.',
        tags: ['AI Automation', 'B2B', 'Workflow Management'],
        live: 'https://aupulens-erp.vercel.app',
      },
    ],
  },
  {
    title: 'Web Development Projects',
    subtitle: 'Full-stack web applications built with scalable frontend and backend architecture.',
    icon: FaUsersCog,
    projects: [
      {
        title: 'Skillion',
        period: 'Dec 2025 - Jan 2026',
        icon: FaGraduationCap,
        image: 'https://cdn.phototourl.com/uploads/2026-02-08-52a163c2-72a9-42ba-b7e4-ef7ff97c46d0.png',
        description:
          'Built a MERN-based Learning Management System with secure authentication, role-based access, course management, responsive dashboards, and real-time progress tracking for students and educators.',
        tags: ['MERN Stack', 'Authentication', 'Role-Based Access', 'Course Management'],
        github: 'https://github.com/krrish-singhal/skillion-frontend',
        live: 'https://skillion-frontend-gilt.vercel.app/',
      },
      {
        title: 'Orbix',
        period: 'Oct 2025 - Nov 2025',
        icon: FaCarSide,
        image: OrbixImage,
        description:
          'Developed a ride-hailing platform with real-time ride booking, fare calculation, driver authentication, OTP-based ride verification, maps integration, vehicle options, and an interactive UI.',
        tags: ['MERN Stack', 'Maps Integration', 'OTP Verification', 'Fare Calculation'],
        github: 'https://github.com/krrish-singhal/Orbix_Frontend-',
        live: 'https://orbix-frontend.vercel.app/',
      },
      {
        title: 'Shop Matrix',
        period: '2025',
        icon: FaShoppingBag,
        image: '/shop_matrix.png',
        description:
          'Full-stack e-commerce platform with product catalog, shopping cart, secure checkout, payment integration, order tracking, and inventory management system.',
        tags: ['MERN Stack', 'Shopping Cart', 'Payment Integration', 'Inventory'],
        github: 'https://github.com/krrish-singhal/shop-matrix',
        live: 'https://shop-matrix.vercel.app',
      },

      {
        title: 'Craving Cart',
        period: '2024',
        icon: FaShoppingBag,
        image: '/craving-cart.png',
        description:
          'Food delivery web application with restaurant browsing, menu management, real-time order tracking, payment processing, user reviews, ratings, and delivery notifications.',
        tags: ['MERN Stack', 'Food Delivery', 'Real-time Tracking', 'Payment Gateway'],
        github: 'https://github.com/krrish-singhal/craving-cart',
        live: 'https://craving-cart.vercel.app',
      },
      {
        title: 'Get Hired',
        period: '2026',
        icon: FaGraduationCap,
        image: GetHiredImage,
        description:
          'Built a MERN-based placement intelligence platform with secure authentication, real-time market insights, targeted skill-building modules, college-specific placement analytics, and responsive dashboards for student career preparation.',
        tags: ['MERN Stack', 'Analytics', 'Dashboards', 'Authentication'],
        github: 'https://github.com/krrish-singhal/GetHired',
        live: 'https://get-hired-lyart.vercel.app/',
      },
    ],
  },
  {
    title: 'Mobile App Projects',
    subtitle: 'React Native mobile applications focused on product flows, real-time systems, and backend communication.',
    icon: FaMobileAlt,
    projects: [
      {
        title: 'MS Traders',
        period: '2026',
        icon: FaShoppingBag,
        image: MSTradersImage,
        imageClassName: 'h-full w-full object-contain py-2',
        description:
          'Grocery mobile application providing seamless product browsing, cart management, secure checkout, and reliable delivery tracking for an enhanced shopping experience.',
        tags: ['React Native', 'E-Commerce', 'Grocery'],
      },
      {
        title: 'Deva Walls',
        period: '2026',
        icon: FaMobileAlt,
        image: DevaWallsImage,
        imageClassName: 'h-full w-full object-contain py-2',
        bgClass: 'bg-[#ffde59]',
        description:
          'A comprehensive wallpaper application featuring a vast collection of God wallpapers with personal image customization capabilities.',
        tags: ['React Native', 'Wallpapers', 'Customization'],
      },
      {
        title: 'Baatchit',
        period: '2025',
        icon: FaComments,
        visual: 'bg-gradient-to-br from-blue-700 via-sky-600 to-emerald-500',
        description:
          'Built a real-time chatting application enabling instant communication and synchronized messaging through WebSocket-based architecture for low-latency interaction across devices.',
        tags: ['React Native', 'Node.js', 'WebSockets', 'Express.js'],
        github: 'https://github.com/krrish-singhal/baatchit-app',
      },
    ],
  },
];

function ProjectCard({ project }) {
  const ProjectIcon = project.icon;
  const hasActions = project.github || project.live;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className={`relative h-44 overflow-hidden ${project.bgClass || (project.image ? 'bg-gray-100 dark:bg-gray-800' : project.visual)}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={project.imageClassName || "h-full w-full object-cover"}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-white">
            <ProjectIcon className="h-16 w-16" />
          </div>
        )}
        <div className="absolute left-4 top-4 rounded-full bg-white/95 dark:bg-gray-950/95 px-3 py-1 text-xs font-bold text-gray-800 dark:text-gray-200 shadow-sm">
          {project.period}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-semibold text-gray-700 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {hasActions && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-900 dark:bg-gray-800 border border-transparent dark:border-gray-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gray-800 dark:hover:bg-gray-800"
              >
                <FaGithub className="h-4 w-4" />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#3cf26f] to-[#2dd15f] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg"
              >
                <FaExternalLinkAlt className="h-4 w-4" />
                Live
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="text-[#3cf26f]">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-3xl mx-auto">
            Production platforms, web applications, and mobile app projects grouped by the work they represent.
          </p>
        </div>

        <div className="space-y-16">
          {projectSections.map((section) => {
            const SectionIcon = section.icon;

            return (
              <div key={section.title}>
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3cf26f] to-[#2dd15f] text-white">
                        <SectionIcon className="h-6 w-6" />
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{section.title}</h3>
                    </div>
                    <p className="max-w-3xl text-gray-600 dark:text-gray-400">{section.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {section.projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-14">
          <a
            href="https://github.com/krrish-singhal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 dark:bg-gray-800 border border-transparent dark:border-gray-800 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-gray-800 dark:hover:bg-gray-800"
          >
            <FaGithub className="h-5 w-5" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(Projects);
