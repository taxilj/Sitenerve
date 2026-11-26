'use client';

import React from "react";
import Link from "next/link";
import EyesFollowCursor from '@/components/EyesFollowCursor';
import { ArrowUp, ArrowUpRight } from "lucide-react";

const whatsappMessage = encodeURIComponent(
  "Hi SiteNerve, I want to discuss the ₹25,000 7-Day Business Website package."
);

const ConnectComponent = () => {
  return (
    <section className="w-full min-h-[100svh] md:min-h-[130vh] flex flex-col rounded-t-2xl justify-center items-center bg-emerald-700 text-[#212121] font-FoundersGrotesk font-bold px-[3.8vw] py-16 md:py-[3.8vw] relative overflow-hidden">
      <div data-scroll data-scroll-speed=".1" className="flex flex-col items-center w-full">
            <div data-scroll data-scroll-speed=".2" className="absolute justify-center flex pointer-events-none">
                <EyesFollowCursor/>
            </div>
        <h1 className="text-[16vw] md:text-[14vw] lg:text-[12vw] font-extrabold lg:leading-35 leading-none text-center mb-8 tracking-wide ">
          READY
          <br />
          TO START
          <br />
          THE PROJECT?
        </h1>

        <div className="flex flex-col items-center gap-2 w-full max-w-md mt-10 mb-10">
          <div className="flex flex-col items-center justify-center space-y-4 font-Neue tracking-wide ">
          <div className='relative w-full items-center justify-center '>
                <div className="flex flex-col items-center justify-center space-y-4">
                    <a
                      href={`https://wa.me/919104980549?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-center pl-8 pr-6 py-4  bg-[#212121] hover:bg-black text-white rounded-full transition-colors  duration-200 cursor-pointer"
                    >
                          WhatsApp us
                        <div
                            className='relative ml-8 w-2 h-2 group-hover:scale-500 bg-white duration-200 rounded-full'>
                            <ArrowUpRight
                                className="absolute w-2 h-2 text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </div>
                    </a>
                </div>
            </div>
          </div>
          <span className="text-lg font-bold">OR</span>
          <div className="flex flex-col items-center justify-center space-y-4 font-Neue tracking-wide ">
           <div className='relative w-full items-center justify-center '>
                <div className="flex flex-col items-center justify-center space-y-4">
                    {/* TODO: replace with mailto:<real SiteNerve email> once configured */}
                    <Link
                      href="/Contact"
                      className="group flex items-center justify-center pl-8 pr-6 py-4  bg-transparent  border border-black text-black rounded-full transition-colors  duration-200 cursor-pointer"
                    >
                        Send project details
                        <div
                            className='relative ml-8 w-2 h-2 group-hover:scale-500 bg-black duration-200 rounded-full'>
                            <ArrowUp
                                className="absolute w-2 h-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </div>
                    </Link>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

ConnectComponent.displayName = 'Connect';

export const Connect = React.memo(ConnectComponent);
