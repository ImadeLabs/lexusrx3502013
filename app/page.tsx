'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const images = ["/lexus2013 (1).jpg", "/lexus2013 (2).jpg", "/lexus2013 (3).jpg", "/lexus2013 (4).jpg"];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg rounded-xl">
        <h1 className="text-4xl font-bold mb-2">2013 Lexus RX 350</h1>
        <p className="text-gray-600 mb-6">Premium comfort, reliable performance.</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          {images.map((src, index) => (
            <div key={index} className="relative h-64 w-full cursor-pointer overflow-hidden rounded-lg border" onClick={() => setSelectedImage(src)}>
              <Image src={src} alt="Car View" fill className="object-cover hover:scale-105 transition-transform" />
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <div className="relative w-full max-w-4xl h-3/4"><Image src={selectedImage} alt="Large" fill className="object-contain" /></div>
          </div>
        )}

        <section className="mb-8 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Vehicle Specifications</h2>
          <ul className="grid grid-cols-2 gap-4 text-gray-700">
            <li><strong>Origin:</strong> Direct USA Spec</li>
            <li><strong>Status:</strong> Lagos Cleared</li>
            <li><strong>Condition:</strong> Excellent</li>
            <li><strong>Model:</strong> 2013 RX 350</li>
          </ul>
        </section>

        <section className="space-y-6">
          <div className="border-2 border-gray-200 p-5 rounded-lg">
            <h2 className="font-bold text-lg">Complete Payment</h2>
            <p className="text-2xl text-blue-600 font-bold">₦24,000,000</p>
          </div>

          <div className="bg-blue-600 text-white p-5 rounded-lg shadow-md">
            <h2 className="font-bold text-lg">Nigeria Civil Service Package</h2>
            <p className="mt-2 text-sm opacity-90 italic">Designed for Federal Govt workers and verified Private Sector employees.</p>
            <ul className="text-sm mt-3 list-disc list-inside space-y-1">
              <li>Initial Deposit: 80%</li>
              <li>Balance: Split monthly over 1 Year</li>
              <li>Terms and Conditions Applies</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="https://wa.me/17703769997?text=I%20am%20interested%20in%20the%20Civil%20Service%20Package%20for%20the%202013%20Lexus%20RX%20350" target="_blank" className="block text-center bg-blue-700 text-white py-4 rounded-lg font-bold hover:bg-blue-800 transition">Apply for Civil Service</a>
            <a href="https://wa.me/17703769997?text=I%20would%20like%20to%20make%20a%20Direct%20Purchase%20for%20the%202013%20Lexus%20RX%20350" target="_blank" className="block text-center bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition">Direct Purchase</a>
          </div>
        </section>
      </div>
    </main>
  );
}