
import React from 'react';

interface HeaderProps {
  onTabChange?: (tab: 'PISO' | 'CONCURSOS' | 'BENEFICIOS' | 'REGRAS' | 'SINDICATO') => void;
}

const Header: React.FC<HeaderProps> = ({ onTabChange }) => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.246 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent hidden sm:block">
            EducaFoco
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex gap-6 text-sm font-medium text-slate-600">
          <button onClick={() => onTabChange?.('PISO')} className="hover:text-blue-600 transition-colors">Piso</button>
          <button onClick={() => onTabChange?.('BENEFICIOS')} className="hover:text-blue-600 transition-colors">Benefícios</button>
          <button onClick={() => onTabChange?.('CONCURSOS')} className="hover:text-blue-600 transition-colors">Concursos</button>
          <button onClick={() => onTabChange?.('SINDICATO')} className="hover:text-blue-600 transition-colors">Sindicatos</button>
          <button onClick={() => onTabChange?.('REGRAS')} className="hover:text-blue-600 transition-colors">Regras</button>
        </nav>

        {/* Developer Attribution Link */}
        <div className="flex items-center gap-4">
          <a 
            href="https://www.linkedin.com/in/orafaelhaddad/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 group px-3 py-1.5 rounded-full hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
          >
            <div className="flex flex-col items-end hidden md:flex">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none">Desenvolvido por</span>
              <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600">Prof. Rafael Haddad</span>
            </div>
            <div className="bg-slate-800 p-1.5 rounded-full text-white group-hover:bg-blue-600 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
