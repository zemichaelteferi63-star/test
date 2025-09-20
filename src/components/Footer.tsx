import React from 'react';
import { Plane } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#034f02] text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* University Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Plane className="h-6 w-6 text-white" />
              <span className="font-bold text-lg">Ethiopian Aviation University</span>
            </div>
            <p className="text-green-100 text-sm">
              Pioneer Of Aviation Excellence - Shaping the future of aviation professionals
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-semibold text-lg">Contact Information</h4>
            <div className="space-y-2 text-sm text-green-100">
              <p>📞 +251115174600</p>
              <p>✉️ etauinfo@ethiopianairlines.com</p>
              <p>📍 Addis Ababa, Ethiopia</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-lg">Connect With Us</h4>
            <div className="flex items-center space-x-3">
              <a
                href="https://t.me/eauadmission"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121L9.23 13.617l-2.97-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
                </svg>
                <span className="text-sm font-medium">Telegram</span>
              </a>
            </div>
            <p className="text-xs text-green-100">
              Join our Telegram channel for admission updates and announcements
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-green-800 text-center">
          <p className="text-sm text-green-100">
            © 2025 Ethiopian Aviation University. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;