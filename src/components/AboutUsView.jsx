import React from 'react';
import { Globe, Heart, Shield, BookOpen, Award, Users, Mail, MapPin } from 'lucide-react';

export default function AboutUsView() {
  const values = [
    {
      title: 'Educate, Agitate, Organize',
      desc: "Rooted in Babasaheb Dr. B.R. Ambedkar's eternal slogan for emancipation, social justice, and universal self-respect.",
      icon: BookOpen
    },
    {
      title: 'Metta (Loving Kindness)',
      desc: 'Fostering an inclusive, supportive global brotherhood and sisterhood based on unconditional compassion and mutual upliftment.',
      icon: Heart
    },
    {
      title: 'Economic & Educational Self-Reliance',
      desc: 'Creating pathways for high-growth careers, entrepreneurship, international higher studies, and institutional philanthropy.',
      icon: Award
    }
  ];

  const chapters = [
    { city: 'New Delhi & Mumbai', country: 'India (Headquarters)', members: '8,400+ members' },
    { city: 'San Jose & New York', country: 'United States', members: '1,850+ members' },
    { city: 'London & Oxford', country: 'United Kingdom', members: '920+ members' },
    { city: 'Berlin & Zurich', country: 'Germany & Switzerland', members: '480+ members' },
    { city: 'Melbourne & Sydney', country: 'Australia', members: '340+ members' }
  ];

  return (
    <div className="space-y-12 pb-8">
      {/* Hero Banner */}
      <div 
        className="rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-xl space-y-4"
        style={{
          background: 'linear-gradient(135deg, #0f172a, #1e293b, #334155)'
        }}
      >
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
            About MettaMate Movement
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Uniting Global Ambedkarites for Collective Transformation
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            MettaMate is a non-profit technology movement founded by Ambedkarite technologists, researchers, civil servants, and social innovators to build institutional infrastructure for community advancement.
          </p>
        </div>
      </div>

      {/* Core Principles */}
      <div className="space-y-4">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Our Guiding Philosophy
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Bridging timeless ideals with modern technology to serve upcoming generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-bold text-slate-900">{v.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Worldwide Chapters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Global Chapters & Diaspora Hubs
          </h3>
          <p className="text-xs text-slate-500">
            MettaMate connects community members across continents for meetups, mutual aid, and academic collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {chapters.map((c, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-xs font-bold text-slate-900 block truncate">{c.city}</span>
              <span className="text-[11px] font-semibold text-blue-600 block">{c.country}</span>
              <span className="text-[10px] text-slate-400 block pt-1">{c.members}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-lg font-bold">Have Questions or Want to Volunteer?</h3>
          <p className="text-xs text-blue-200">
            Reach out to our organizing team or partner with us for scholarships and recruitment.
          </p>
        </div>
        <a
          href="mailto:contact@mettamate.ai"
          className="px-6 py-3 rounded-xl text-xs font-bold bg-white text-blue-900 hover:bg-blue-50 shadow-md transition-all shrink-0 flex items-center gap-2"
        >
          <Mail size={16} />
          <span>contact@mettamate.ai</span>
        </a>
      </div>
    </div>
  );
}

