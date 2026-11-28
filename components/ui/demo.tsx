import { Elias } from './elias-author-hero'

/**
 * Tailored Elias Hero demonstration for Farhan Anwar Wali
 * Configured with Farhan's bio, tech stack, highlighted projects, and profile portrait.
 */
export default function EliasAuthorHeroDemo() {
  return (
    <div className="min-h-screen bg-[#08090D] text-[#F3F1F6]">
      <Elias
        name={{
          first: 'Farhan',
          last: 'Wali',
        }}
        intro={{
          roles: ['Backend & Systems Architect', 'DSA Specialist', 'Agentic AI & Vision Developer'],
          headline: [
            'Architecting resilient distributed backends,',
            'exploring computer vision,',
            'and pioneering autonomous agent systems.',
          ],
          description:
            'B.Tech CSE student (2024–2028) with a 9.23 SGPA foundation. Competitive programmer with 300+ LeetCode problems solved, autonomous robotics lead, and national hackathon winner.',
        }}
        portrait={{
          src: '/assets/asset1.png',
          alt: 'Farhan Anwar Wali portrait',
        }}
        navigation={[
          { label: 'Work', href: '#projects', active: true },
          { label: 'Academics', href: '#academics' },
          { label: 'Honors', href: '#honors' },
          { label: 'Contact', href: '#contact' },
        ]}
        books={[
          {
            title: 'Sentinel Guard',
            label: 'Flagship Autonomous System',
            cover: 'linear-gradient(135deg, #171020 0%, #291744 50%, #792EFF 100%)',
            spine: '#291744',
            pages: '#F3F1F6',
            description: 'AI-driven surveillance & threat recognition telemetry network with real-time RTSP stream analysis.',
            year: '2024',
            isbn: 'FastAPI / YOLOv8 / WebSockets',
            href: 'https://github.com/FarhanAnwarWali',
          },
          {
            title: 'Neurasync Core',
            label: 'Distributed Architecture',
            cover: 'linear-gradient(135deg, #08090D 0%, #171020 50%, #792EFF 100%)',
            spine: '#171020',
            pages: '#F3F1F6',
            description: 'High-throughput async state synchronization platform built with Redis Pub/Sub, Kafka, and PostgreSQL.',
            year: '2024',
            isbn: 'FastAPI / Redis / Kafka / Docker',
            href: 'https://github.com/FarhanAnwarWali',
          },
          {
            title: 'Project Prahar',
            label: 'Robotics & Hardware Systems',
            cover: 'linear-gradient(135deg, #291744 0%, #792EFF 60%, #DFFF00 100%)',
            spine: '#291744',
            pages: '#F3F1F6',
            description: 'Autonomous rover telemetry stack with multi-sensor fusion, obstacle traversal, and micro-ROS orchestration.',
            year: '2024',
            isbn: 'ROS2 / Python / Embedded C++',
            href: 'https://github.com/FarhanAnwarWali',
          },
        ]}
        letter={{
          date: 'Nov 2026',
          recipient: 'Fellow Engineers & Innovators',
          body: [
            'Engineering is about discipline under pressure. From writing low-latency async services to building autonomous rovers, every challenge is a system waiting to be solved.',
            'Let us build technology that pushes boundaries and operates with high precision.',
          ],
          signoff: 'Warm regards,',
          signature: 'Farhan Anwar Wali',
        }}
        theme={{
          accent: '#DFFF00',
          paper: '#171020',
          ink: '#F3F1F6',
        }}
      />
    </div>
  )
}
