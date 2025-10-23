"use client";
import Image from "next/image";

interface MeetingInfo {
  name: string;
  title: string;
  time: string;
  platform: string;
  hostImg: string;
  members: string[];
  extraCount: number;
}

export default function MeetingCard({ meeting }: { meeting: MeetingInfo }) {
  return (
    <div className="relative w-[200px] rounded-2xl border border-gray-200 bg-white shadow-sm p-3 flex flex-col justify-between overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(220,220,220,0.3) 0px, rgba(220,220,220,0.3) 2px, transparent 2px, transparent 6px)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Image
            src={meeting.hostImg}
            alt="Host"
            width={30}
            height={30}
            className="rounded-full"
          />
          <div>
            <span className="text-sm font-semibold text-gray-900">
              {meeting.name}
            </span>
            <p className="text-xs text-gray-500 truncate">
              {meeting.title.slice(0, 17)}..
            </p>
            <p className="text-xs text-gray-500 font-medium">{meeting.time}</p>
          </div>
        </div>
      </div>

   
      <div className="relative z-10 flex items-center pt-6 justify-between">
        <div className="flex -space-x-2">
          {meeting.members?.length > 0 &&
            meeting.members.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt={`Member ${index + 1}`}
                width={24}
                height={24}
                className="rounded-full border-2 border-white"
              />
            ))}
          {meeting.members?.length > 0 && (
            <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white text-[10px] font-medium text-gray-600 flex items-center justify-center">
              +{meeting.extraCount}
            </div>
          )}
        </div>
        {meeting.platform && (
          <span className="text-xs font-medium text-gray-600">
            on {meeting.platform}
          </span>
        )}
      </div>
    </div>
  );
}
