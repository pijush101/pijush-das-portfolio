import React from 'react';
import { EDUCATION, CERTIFICATIONS } from '../data';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function EducationCertifications() {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 font-sans">
      
      {/* Education Timeline */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
            Academic Background
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Education Timeline
          </h2>
        </div>

        <div className="relative border-l border-zinc-200 pl-6 space-y-8 dark:border-zinc-800">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-2 ring-zinc-900 dark:bg-zinc-950 dark:ring-zinc-200">
                <GraduationCap className="h-2 w-2 text-zinc-900 dark:text-zinc-200" />
              </div>
              
              <div className="space-y-1">
                <span className="inline-flex items-center space-x-1.5 rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <Calendar className="h-3 w-3" />
                  <span>{edu.period}</span>
                </span>
                
                <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-1">
                  {edu.institution}
                </h3>
                <p className="font-sans text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {edu.degree}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-zinc-400 mt-2">
                  <span className="flex items-center space-x-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{edu.location}</span>
                  </span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 px-2 py-0.5 rounded-md">
                    {edu.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Certifications */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
            Technical Accreditation
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Verified Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-3.5 rounded-xl border bg-white p-4.5 shadow-xs transition-all border-zinc-100 hover:border-zinc-300 dark:bg-zinc-950 dark:border-zinc-900 dark:hover:border-zinc-850"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 shrink-0">
                <Award className="h-4.5 w-4.5 text-zinc-900 dark:text-white" />
              </div>
              
              <div className="space-y-1">
                <span className="font-mono text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide flex items-center space-x-1">
                  <ShieldCheck className="h-3 w-3 text-zinc-950 dark:text-white" />
                  <span>VERIFIED CERTIFICATE</span>
                </span>
                <h4 className="font-display text-xs font-bold leading-normal text-zinc-900 dark:text-white line-clamp-2">
                  {cert.title}
                </h4>
                <p className="font-sans text-[11px] text-zinc-500 dark:text-zinc-400">
                  {cert.provider}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4.5 dark:border-zinc-800 dark:bg-zinc-950/20">
          <div className="flex items-start space-x-3">
            <CheckCircle2 className="h-4 w-4 text-zinc-900 dark:text-white shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-zinc-600 dark:text-zinc-400 leading-normal">
              All credentials meet global compliance standards. Data integrity audits for regression modeling (Ames Housing) and machine learning classifiers (Emotion Detection) are backed by formal certifications in Generative AI, IoT architectures, and Predictive Modeling.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
