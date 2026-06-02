import Image from "next/image";

export default function Home() {
  return (
    // min-h-[calc(100vh-80px)] দিয়ে নেভবারের সাইজ বাদ দিয়ে বাকি পুরো স্ক্রিনের মাঝখানে আনা হয়েছে
    // pt-20 দিয়ে নিশ্চিত করা হয়েছে লেখাটি যাতে নেভবারের পেছনে না ঢোকে
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-zinc-50 font-sans dark:bg-black pt-20">
      <h1 className="text-xl font-medium text-zinc-900 dark:text-zinc-100">
        amar sonar bangladesh ami tomay valo basi na
      </h1>
    </div>
  );
}
