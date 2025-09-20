import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactUs: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-[#034f02] mb-4">Contact Us</h2>
          <p className="text-lg text-gray-600">Get in touch with Ethiopian Aviation University</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 animate-fade-in-up animate-delay-200">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg animate-fade-in-left animate-delay-100">
              <Phone className="h-6 w-6 text-[#034f02] mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                <a 
                  href="tel:+251115174600" 
                  className="text-[#034f02] hover:text-[#065804] transition-colors duration-200"
                >
                  +251115174600
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
              <Mail className="h-6 w-6 text-[#034f02] mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                <a 
                  href="mailto:etauinfo@ethiopianairlines.com" 
                  className="text-[#034f02] hover:text-[#065804] transition-colors duration-200"
                >
                  etauinfo@ethiopianairlines.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
              <MapPin className="h-6 w-6 text-[#034f02] mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Location</h3>
                <p className="text-gray-700">
                  Ethiopian Aviation University<br />
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-6">
            <div className="bg-[#034f02] text-white p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-4">Office Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>Closed</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
              <h3 className="font-bold text-[#034f02] text-lg mb-3">Need Help?</h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                Our admission team is here to help you with any questions about enrollment, 
                programs, or payment procedures. Don't hesitate to reach out!
              </p>
              <div className="text-xs text-gray-600">
                <p>Response time: Within 24 hours during business days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 p-6 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="font-bold text-red-800 mb-2">Notice</h3>
          <p className="text-gray-700 text-sm">
            For detailed information regarding the tuition fees of each course, please refer to the EAU Admission Telegram channel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;