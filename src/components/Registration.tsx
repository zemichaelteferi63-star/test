import React, { useState } from 'react';
import { Upload, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const Registration: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<'1st' | '2nd' | '3rd' | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    programType: '',
    section: '',
    studentId: '',
    paymentSlip: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const yearConfigs = {
    '1st': { api: '8051631372:AAH84k6WJuDsSfCt69s7CUbb9Gkl5FCqcwI', chatId: '-4912240773' },
    '2nd': { api: '8475598580:AAHjWbuAnuPGsY-bHFcjcintrIA-i9WTkJk', chatId: '-4891726957' },
    '3rd': { api: '8267689735:AAHg51rVRFYUZ11kcgRdQS2ogX-ODsFN6To', chatId: '-4979575195' }
  };

  const programTypes = [
    'Aeronautical Engineering',
    'Aircraft Maintenance Engineering',
    'Aviation Management'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      
      // Simulate upload progress
      const uploadInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(uploadInterval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      
      setFormData({
        ...formData,
        paymentSlip: file
      });
    } else {
      setFormData({
        ...formData,
        paymentSlip: null
      });
      setUploadProgress(0);
    }
  };

  const uploadImageToTelegram = async (file: File): Promise<string | null> => {
    if (!selectedYear) return null;
    
    const config = yearConfigs[selectedYear];
    const formData = new FormData();
    formData.append('chat_id', config.chatId);
    formData.append('photo', file);
    formData.append('caption', 'Payment Slip Upload');
    
    try {
      const response = await fetch(`https://api.telegram.org/bot${config.api}/sendPhoto`, {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const result = await response.json();
        return result.result.photo[result.result.photo.length - 1].file_id;
      }
      return null;
    } catch (error) {
      console.error('Error uploading image to Telegram:', error);
      return null;
    }
  };

  const sendToTelegram = async (message: string) => {
    if (!selectedYear) return false;
    
    const config = yearConfigs[selectedYear];
    const telegramUrl = `https://api.telegram.org/bot${config.api}/sendMessage`;
    
    try {
      const response = await fetch(telegramUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: config.chatId,
          text: message,
          parse_mode: 'HTML'
        })
      });
      
      return response.ok;
    } catch (error) {
      console.error('Error sending to Telegram:', error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if image is still uploading
    if (isUploading) {
      alert('Please wait for the image upload to complete before submitting.');
      return;
    }
    
    // Check if image upload is complete
    if (formData.paymentSlip && uploadProgress < 100) {
      alert('Please wait for the image upload to finish.');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      let imageUploadStatus = 'Not uploaded ❌';
      
      // Upload image first if available
      if (formData.paymentSlip) {
        const imageId = await uploadImageToTelegram(formData.paymentSlip);
        imageUploadStatus = imageId ? 'Successfully uploaded ✅' : 'Upload failed ❌';
      }

      const message = `
<b>🎓 New Student Registration - ${selectedYear} Year</b>

<b>Student Information:</b>
• Name: ${formData.firstName} ${formData.lastName}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Student ID: ${formData.studentId}
• Program: ${formData.programType}
• Section: ${formData.section}
• Year: ${selectedYear}
• Payment Slip: ${imageUploadStatus}

<i>Registration submitted via Ethiopian Aviation University website</i>
      `;

      const success = await sendToTelegram(message);
      
      if (success) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          programType: '',
          section: '',
          studentId: '',
          paymentSlip: null
        });
        setUploadProgress(0);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedYear(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      programType: '',
      section: '',
      studentId: '',
      paymentSlip: null
    });
    setSubmitStatus('idle');
    setUploadProgress(0);
    setIsUploading(false);
  };

  return (
    <section id="registration" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-[#034f02] mb-4">Ethiopian Aviation University Enrollment Form</h2>
          <p className="text-lg text-gray-600">Select your year level to begin registration</p>
        </div>

        {!selectedYear ? (
          <div className="grid md:grid-cols-3 gap-6 mb-8 animate-fade-in-up animate-delay-200">
            {(['1st', '2nd', '3rd'] as const).map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-500 hover:transform hover:scale-105 border-2 border-transparent hover:border-[#065804] animate-fade-in-up"
              >
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#034f02] mb-4">{year}</div>
                  <div className="text-lg font-semibold text-gray-800">Year Students</div>
                  <p className="text-sm text-gray-600 mt-2">Click to register</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-[#034f02]">{selectedYear} Year Student Registration</h3>
              <button
                onClick={resetForm}
                className="px-4 py-2 text-[#034f02] border border-[#034f02] rounded-md hover:bg-[#034f02] hover:text-white transition-colors duration-200"
              >
                Back to Year Selection
              </button>
            </div>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <p className="text-green-700 font-medium">Thanks for registering! Your application has been submitted successfully.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <p className="text-red-700 font-medium">There was an error submitting your registration. Please try again.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Program Type *
                  </label>
                  <select
                    name="programType"
                    value={formData.programType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  >
                    <option value="">Select Program</option>
                    {programTypes.map((program) => (
                      <option key={program} value={program}>{program}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section *
                  </label>
                  <input
                    type="text"
                    name="section"
                    value={formData.section}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., Section A"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID Number *
                </label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#034f02] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Slip Upload *
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-[#034f02] transition-colors duration-200">
                  <div className="space-y-1 text-center">
                    {isUploading ? (
                      <div className="space-y-3">
                        <Loader className="mx-auto h-12 w-12 text-[#034f02] animate-spin" />
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#034f02] h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-[#034f02] font-medium">
                          Uploading... {uploadProgress}%
                        </p>
                      </div>
                    ) : formData.paymentSlip && uploadProgress === 100 ? (
                      <div className="space-y-3">
                        <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                        <p className="text-sm text-green-600 font-medium">
                          ✓ {formData.paymentSlip.name}
                        </p>
                        <p className="text-xs text-green-500">Upload Complete - Ready to submit</p>
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#034f02] hover:text-[#065804] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#034f02]">
                          <span className="text-sm">Change file</span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                          <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#034f02] hover:text-[#065804] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#034f02]">
                            <span>Upload payment slip</span>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              onChange={handleFileChange}
                              required
                              className="sr-only"
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isUploading || (formData.paymentSlip && uploadProgress < 100)}
                className="w-full bg-[#034f02] text-white py-3 px-4 rounded-md font-medium hover:bg-[#065804] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#034f02] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 
                 isUploading ? 'Please wait for upload to complete...' :
                 (formData.paymentSlip && uploadProgress < 100) ? 'Waiting for upload...' :
                 'Submit Registration'}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

export default Registration;