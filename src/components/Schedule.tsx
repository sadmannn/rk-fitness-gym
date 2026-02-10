import React from 'react';
import SectionHeader from './SectionHeader';
import { SCHEDULE_DATA } from '../constants';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-4">
        <SectionHeader subtitle="Our Gym Class" title="Training" highlight="Schedule" />
        
        <div className="mt-16 overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Table Header */}
            <div className="grid grid-cols-8 gap-1 mb-1">
              {['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, idx) => (
                <div key={day} className={`p-4 text-center font-display font-bold uppercase text-sm tracking-wider ${idx === 0 ? 'bg-brand text-white' : 'bg-brand-card text-gray-300'}`}>
                  {day}
                </div>
              ))}
            </div>

            {/* Table Body */}
            <div className="space-y-1">
              {SCHEDULE_DATA.map((row, idx) => (
                <div key={idx} className="grid grid-cols-8 gap-1">
                  <div className="bg-brand-card/50 p-4 flex items-center justify-center text-xs font-medium text-gray-400">
                    {row.time}
                  </div>
                  {/* We iterate through days manually to match data structure */}
                  <ScheduleCell activity={row.mon} />
                  <ScheduleCell activity={row.tue} />
                  <ScheduleCell activity={row.wed} />
                  <ScheduleCell activity={row.thu} />
                  <ScheduleCell activity={row.fri} />
                  <ScheduleCell activity={row.sat} />
                  <ScheduleCell activity={row.sun} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ScheduleCell: React.FC<{ activity: string }> = ({ activity }) => {
  const isRest = activity === 'Rest';
  const isHighlighted = ['CrossFit', 'Body Pump', 'Boxing'].includes(activity);
  
  return (
    <div className={`p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-brand/20 group cursor-default min-h-[80px]
      ${isHighlighted ? 'bg-brand-card border-b-2 border-brand' : 'bg-brand-card'}
    `}>
      <span className={`font-display font-bold uppercase text-sm mb-1 ${isRest ? 'text-gray-600' : 'text-white group-hover:text-brand'}`}>
        {activity}
      </span>
      {!isRest && <span className="text-[10px] text-gray-500">Robert Prison</span>}
    </div>
  );
};

export default Schedule;