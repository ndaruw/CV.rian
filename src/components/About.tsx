import React, { useState } from 'react';
import { Download, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO, PRINCIPLES_DATA } from '../data/portfolioData';
import { generateCvPdf } from '../utils/generateCvPdf';

export const About: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownloadCV = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setDownloadError(null);
    setDownloadSuccess(false);

    try {
      await generateCvPdf();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch {
      setDownloadError('Gagal membuat file CV PDF. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="tentang" className="py-24 bg-[#F8F9FA] dark:bg-[#0B192C] border-t border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-xs font-bold tracking-widest text-[#FF4B3E] uppercase mb-2">
            FILOSOFI & LATAR BELAKANG
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0B192C] dark:text-white tracking-tight">
            Welcome To My Page
          </h2>
        </div>

        <div className="max-w-4xl">
          
          {/* Narrative & Values */}
          <div className="space-y-6">
            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
              {PERSONAL_INFO.aboutIntro}
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {PERSONAL_INFO.philosophy}
            </p>

            {/* Principles List */}
            <div className="pt-4 space-y-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                PRINSIP UTAMA
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {PRINCIPLES_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 transition-all hover:border-slate-300 dark:hover:border-slate-700"
                  >
                    <span className="text-xs font-bold text-[#FF4B3E] block mb-1">
                      0{idx + 1}.
                    </span>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Download CV Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={handleDownloadCV}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] dark:bg-white dark:text-[#0B192C] hover:bg-slate-800 dark:hover:bg-slate-100 rounded-lg transition-all shadow-xs active:scale-98 cursor-pointer disabled:opacity-70 disabled:cursor-wait whitespace-nowrap shrink-0"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Menyiapkan PDF...</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>Unduh Resume (CV) Lengkap</span>
                  </>
                )}
              </button>

              {downloadSuccess && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={15} />
                  <span>CV PDF berhasil diunduh!</span>
                </span>
              )}

              {downloadError && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF4B3E]">
                  <AlertCircle size={15} />
                  <span>{downloadError}</span>
                </span>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
