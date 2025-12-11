import { ChatInterface } from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { Bell, Settings, ChevronRight, Car, FileText, Fingerprint, LayoutGrid, Users, User, Home as HomeIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-white px-4 py-3 flex justify-between items-center shadow-sm sticky top-0 z-20">
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" className="text-[#007c5a]">
            <Settings className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#007c5a]">
            <Bell className="h-6 w-6" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl text-[#007c5a] tracking-tighter">أبشر</span>
          <div className="w-8 h-8 bg-[#007c5a] rounded-lg flex items-center justify-center text-white">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth="2">
               <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
             </svg>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto max-w-md px-4 py-6 space-y-6 pb-24">
        
        {/* User Profile Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <User className="w-6 h-6" />
             </div>
             <div className="text-right">
                <h2 className="font-bold text-gray-800">ريم محمد راشد ال سدران</h2>
                <p className="text-xs text-gray-400">رقم الهوية: **********</p>
             </div>
          </div>
          <Button variant="ghost" size="icon" className="text-gray-400">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </Button>
        </div>

        {/* Digital Documents Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800">وثائقي الرقمية</h3>
            <Button variant="link" className="text-[#007c5a] text-xs h-auto p-0">عرض الكل</Button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {/* ID Card */}
            <div className="min-w-[160px] h-24 bg-gradient-to-br from-[#007c5a]/10 to-[#007c5a]/5 rounded-xl border border-[#007c5a]/20 p-3 relative overflow-hidden">
               <div className="absolute top-2 right-2 w-8 h-8 bg-[#007c5a]/10 rounded-full flex items-center justify-center">
                 <Fingerprint className="w-4 h-4 text-[#007c5a]" />
               </div>
               <span className="absolute bottom-3 right-3 font-bold text-sm text-[#007c5a]">هوية مواطن</span>
            </div>
            {/* Passport Card */}
            <div className="min-w-[160px] h-24 bg-gray-50 rounded-xl border border-gray-200 p-3 relative overflow-hidden">
               <div className="absolute top-2 left-2 bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full font-medium">
                 انتهت
               </div>
               <span className="absolute bottom-3 right-3 font-bold text-sm text-gray-600">جواز السفر</span>
            </div>
          </div>
          <div className="flex items-start gap-2 mt-2 bg-blue-50 p-2 rounded-lg">
            <div className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0">ℹ️</div>
            <p className="text-[10px] text-blue-600 leading-tight">
              اضغط على "عرض الكل" لرؤية باقي وثائقك و وثائق أفراد عائلتك
            </p>
          </div>
        </div>

        {/* Quick Access Section */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">الوصول السريع</h3>
          <div className="grid grid-cols-1 gap-3">
            {/* Vehicles Service */}
            <div className="bg-[#e8f5f1] rounded-2xl p-4 flex items-center justify-between relative overflow-hidden group cursor-pointer hover:bg-[#dcf0ea] transition-colors">
               <div className="relative z-10">
                 <h4 className="font-bold text-[#007c5a] mb-1">مركباتي</h4>
                 <p className="text-xs text-gray-500 max-w-[200px]">عرض التفاصيل، تجديد الوثائق، الإبلاغ عن الحوادث، والمزيد.</p>
               </div>
               <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-[#007c5a] relative z-10">
                 <Car className="w-6 h-6" />
               </div>
               {/* Decorative Circle */}
               <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-[#007c5a]/5 rounded-full group-hover:scale-110 transition-transform" />
            </div>

            <div className="grid grid-cols-2 gap-3">
               <div className="bg-[#e8f5f1] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center hover:bg-[#dcf0ea] transition-colors cursor-pointer h-32">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#007c5a] shadow-sm">
                   <Fingerprint className="w-5 h-5" />
                 </div>
                 <span className="font-bold text-sm text-[#007c5a]">خدمات التوثق</span>
               </div>
               <div className="bg-[#007c5a] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center text-white relative overflow-hidden cursor-pointer h-32 shadow-lg shadow-[#007c5a]/20">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                   <FileText className="w-5 h-5" />
                 </div>
                 <span className="font-bold text-sm">أبشر سفر</span>
                 <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20"></div>
               </div>
            </div>
          </div>
        </div>

        {/* Chat Interface Overlay Trigger (Demo Purpose) */}
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           <ChatInterface />
        </div>

      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-40 text-xs font-medium text-gray-400">
        <div className="flex flex-col items-center gap-1 text-[#007c5a]">
          <HomeIcon className="w-6 h-6" />
          <span>الرئيسية</span>
        </div>
        <div className="flex flex-col items-center gap-1 hover:text-[#007c5a] transition-colors cursor-pointer">
          <User className="w-6 h-6" />
          <span>خدماتي</span>
        </div>
        <div className="flex flex-col items-center gap-1 hover:text-[#007c5a] transition-colors cursor-pointer">
          <Users className="w-6 h-6" />
          <span>عائلتي</span>
        </div>
        <div className="flex flex-col items-center gap-1 hover:text-[#007c5a] transition-colors cursor-pointer">
          <Users className="w-6 h-6" />
          <span>عمالي</span>
        </div>
        <div className="flex flex-col items-center gap-1 hover:text-[#007c5a] transition-colors cursor-pointer">
          <LayoutGrid className="w-6 h-6" />
          <span>خدمات أخرى</span>
        </div>
      </nav>
    </div>
  );
}
