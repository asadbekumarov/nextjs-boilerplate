// import Image from "next/image";
// import Link from "next/link";
// import NewsImage from "@/assets/images/news/cart.jpg";
// import { MdKeyboardArrowRight } from "react-icons/md";

// const newsData = [
//     {
//         id: 1,
//         date: "22.12.2025",
//         title: "Sixth Form and University Application Newsletter - December / Year 12",
//         description:
//             "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates. head of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
//     },
//     {
//         id: 2,
//         date: "22.12.2025",
//         title: "Sixth Form and University Application Newsletter - December / Year 12",
//         description:
//             "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates. head of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
//     },
//     {
//         id: 3,
//         date: "22.12.2025",
//         title: "Sixth Form and University Application Newsletter - December / Year 12",
//         description:
//             "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates. head of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
//     },
//         {
//         id: 4,
//         date: "22.12.2025",
//         title: "Sixth Form and University Application Newsletter - December / Year 12",
//         description:
//             "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates. head of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
//     },
// ];

// const News = () => {
//     return (
//         <section className=" bg-[#eff7fd]">
//             <div className="relative mx-auto max-w-[1232px] px-4 py-10">
//                 <h2 className="mb-8 text-3xl font-bold">News</h2>

//                 <div className="flex justify-between">
//                     {newsData.map(item => (
//                         <div key={item.id} className="flex flex-col">
//                             <p className="text-sm text-[#909598] mb-3">
//                                 {item.date}
//                             </p>
//                             <Image
//                                 src={NewsImage}
//                                 alt="News image"
//                                 className="h-[357px] w-[357px] object-cover MB-6"
//                             />

//                             <div className="flex flex-col w-[357px]">
//                                 <h3 className="text-2xl text-[#2a2b7c]">
//                                     {item.title}
//                                 </h3>

//                                 <p className="text-[18px] text-[#222222] mt-4">
//                                     {item.description}
//                                 </p>

//                                 <Link
//                                     href="/news"
//                                     className="mt-6 inline-flex items-center gap-2 font-medium text-[#db1278] hover:underline"
//                                 >
//                                     Read more
//                                     <MdKeyboardArrowRight />
//                                 </Link>
//                             </div>
//                         </div>

//                     ))}
//                     <button className="w-[357px] h-[56px] bg-[#2294d2] mt-6 text-white text-lg font-bold rounded-md">
//                             VIEAW ALL NEWS
//                              <MdKeyboardArrowRight />
//                         </button>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default News;
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NewsImage from "@/assets/images/news/cart.jpg";
import { MdKeyboardArrowRight } from "react-icons/md";

const newsData = [
    {
        id: 1,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
    {
        id: 2,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
    {
        id: 3,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
    {
        id: 4,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
    {
        id: 5,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
    {
        id: 6,
        date: "22.12.2025",
        title: "Sixth Form and University Application Newsletter - December / Year 12",
        description:
            "We hope you found the information on SAT and 6th Form updates last month useful. Ahead of the holidays, we would like to wish you and your family well and give you some other pertinent updates.",
    },
];

const News = () => {
    const [visibleCount, setVisibleCount] = useState(3);

    return (
        <section className="bg-[#eff7fd] py-16">
            <div className="relative mx-auto max-w-[1232px] px-4 py-10">
                <h2 className="mb-8 text-[32px] w-[80px] text-[#222222] border-b-2 border-[#db1278]">
                    News
                </h2>

                {/* CARDLAR */}
                <div className="flex flex-wrap justify-between gap-y-12">
                    {newsData.slice(0, visibleCount).map(item => (
                        <div key={item.id} className="flex flex-col">
                            <p className="text-sm text-[#909598] mb-3">
                                {item.date}
                            </p>

                            <Image
                                src={NewsImage}
                                alt="News image"
                                className="h-[357px] w-[357px] object-cover mb-6 cursor-pointer"
                            />

                            <div className="flex flex-col w-[357px]">
                                <h3 className="text-2xl text-[#2a2b7c]">
                                    {item.title}
                                </h3>

                                <p className="text-[18px] text-[#222222] mt-4">
                                    {item.description}
                                </p>

                                <Link
                                    href="/news"
                                    className="mt-6 inline-flex items-center gap-2 font-medium text-[#db1278]"
                                >
                                    Read more <MdKeyboardArrowRight />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* BUTTON – O‘RTADA */}
                {visibleCount < newsData.length && (
                    <div className="flex justify-center mt-6">
                        <button
                            onClick={() => setVisibleCount(prev => prev + 3)}
                            className="w-[193px] h-[41px] bg-[#2294d2] py-3 px-4 text-white text-[16px] font-semibold flex items-center justify-center gap-2"
                        >
                            VIEW ALL NEWS
                            <MdKeyboardArrowRight className="text-[24px]" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default News;
