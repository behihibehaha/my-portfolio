import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { to: 'about', label: t('nav.about') },
    { to: 'skills', label: t('nav.skills') },
    { to: 'experience', label: t('nav.experience') },
    { to: 'portfolio', label: t('nav.portfolio') },
    { to: 'contact', label: t('nav.contact') },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold">
              <span className="text-primary">Trung</span> Dang
            </h3>
            <p className="mt-2 text-gray-400 text-sm">
              {t('footer.role')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                offset={-80}
                duration={800}
                className="text-gray-400 hover:text-primary text-sm cursor-pointer transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex justify-center md:justify-end gap-4">
            <a
              href="mailto:trungdang.bridge@gmail.com"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FaEnvelope size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} Dang Bao Trung. {t('footer.madeWith')}{' '}
            <FaHeart className="inline text-primary mx-1" size={12} /> {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
