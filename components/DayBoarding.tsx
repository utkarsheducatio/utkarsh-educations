'use client';

import Image from 'next/image';

interface DayBoardingProps {
  onEnrollClick?: (courseName?: string) => void;
}

const highlights = [
  'Classroom teaching',
  'Supervised self-study',
  'Daily practice',
  'Extra subject sessions',
  'Personal doubt solving',
  'Sunday mock tests',
];

export default function DayBoarding({ onEnrollClick }: DayBoardingProps) {
  return (
    <section id="day-boarding" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2">
          {/* Left Image */}
          <div className="relative min-h-[300px] md:min-h-full bg-gray-100">
            <Image
              src="https://ik.imagekit.io/qujrbo6v2/WhatsApp%20Image%202026-12-10%20at%2021.52.57%20(1).jpeg"
              alt="Students studying in Utkarsh Education Special Day Boarding Batch"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          </div>

          {/* Right Content */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="mb-3">
              <span className="inline-block bg-orange-50 text-orange-700 text-xs font-semibold tracking-wide px-3 py-1 rounded-md">
                NEET · JEE
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Special Day Boarding Batch
            </h2>

            <p className="text-gray-600 text-base leading-relaxed mb-5">
              A structured full-day academic programme for focused preparation.
            </p>

            <div className="pb-5 mb-5 border-b border-gray-100">
              <p className="text-2xl font-bold text-gray-900 tracking-tight">
                8 AM — 5 PM
              </p>
              <p className="text-sm text-gray-500 mt-0.5">
                Monday to Saturday
              </p>
            </div>

            <ul className="space-y-2.5 mb-6 text-gray-700 text-[15px]">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mb-5">
              <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                Limited Seats
              </span>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onEnrollClick?.('Special Day Boarding Batch')}
                className="inline-flex items-center gap-1.5 text-gray-900 font-semibold hover:text-blue-600 transition-colors group"
              >
                <span>Explore Programme</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
