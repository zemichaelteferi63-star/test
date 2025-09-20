import React from 'react';
import { CreditCard, Building, User, AlertTriangle, FileText } from 'lucide-react';

const PaymentDetails: React.FC = () => {
  return (
    <section id="payment" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-[#034f02] mb-4">Payment Details</h2>
          <p className="text-lg text-gray-600">Complete payment information for tuition fees</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-200">
          <div className="grid gap-6 animate-fade-in-up animate-delay-300">
            {/* Bank Information */}
            <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg border border-green-200 animate-fade-in-left animate-delay-100">
              <Building className="h-6 w-6 text-[#034f02] mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[#034f02] mb-1">Bank Name</h3>
                <p className="text-gray-800 font-medium">Commercial Bank of Ethiopia</p>
              </div>
            </div>

            {/* Account Number */}
            <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-200 animate-fade-in-right animate-delay-200">
              <CreditCard className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-800 mb-1">Account Number</h3>
                <p className="text-gray-800 font-mono text-lg font-bold">1000006955219</p>
              </div>
            </div>

            {/* Account Name */}
            <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg border border-purple-200 animate-fade-in-left animate-delay-300">
              <User className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-purple-800 mb-1">Account Name</h3>
                <p className="text-gray-800 font-medium">Ethiopian Airlines Group</p>
              </div>
            </div>

            {/* Payment Covers */}
            <div className="flex items-start space-x-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
              <FileText className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-orange-800 mb-1">Payment Covers</h3>
                <p className="text-gray-800 font-medium">Tuition fees only</p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="flex items-start space-x-4 p-4 bg-red-50 rounded-lg border border-red-200">
              <AlertTriangle className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">⚠️ Narrative Requirement</h3>
                <p className="text-gray-800 font-medium mb-2">
                  Ensure your full name is clearly mentioned in the payment narrative.
                </p>
                <p className="text-sm text-gray-600">
                  This is crucial for proper identification and processing of your payment. 
                  Include your first name and last name exactly as registered.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Instructions */}
          <div className="mt-8 p-6 bg-[#034f02] text-white rounded-lg">
            <h4 className="font-bold text-lg mb-3">Payment Instructions</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start space-x-2">
                <span className="text-green-300 font-bold">1.</span>
                <span>Make the payment to the above bank account details</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-300 font-bold">2.</span>
                <span>Include your full name in the payment narrative/description</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-300 font-bold">3.</span>
                <span>Take a clear photo or scan of your payment receipt</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-300 font-bold">4.</span>
                <span>Upload the payment slip during registration</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentDetails;