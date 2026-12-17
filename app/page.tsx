"use client";
import Image from "next/image";
import { UserRound, LogIn, LogOut } from "lucide-react";
import { useState} from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-black h-screen min-h-dvh w-full px-3 py-5  lg:px-70 lg:py-20">

      <div className="flex h-full w-full flex-col rounded-xl bg-slate-950 p-4 text-white sm:p-6 lg:p-15">

        {/* Header */}
        <div className="flex w-full items-center justify-between gap-3">
          <div>
            <h3 className="text-xs sm:text-sm md:text-xl">
              YOUR DAILY CHECKLIST
            </h3>

            <h1 className="mt-1 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">
              Daily Task Tracker
            </h1>

            <p className="mt-2 text-sm md:text-base">
              Keep the tasks you want to repeat or add new tasks just for today.
            </p>
          </div>

          <div className="relative shrink-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Open profile menu"
              aria-expanded={isOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 md:h-16 md:w-16"
            >
              <UserRound className="h-10 w-10 text-white md:h-12 md:w-12" />
            </button>

            {isOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-40 rounded-xl border border-slate-700 bg-slate-800 p-2 shadow-xl">
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-slate-700">
                  <LogIn size={18} />
                  Login
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-slate-700">
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Main container */}
        <div className="mt-6 w-full rounded-2xl bg-green-100 p-4 text-slate-800 sm:p-6 lg:p-8">

          {/* Date selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold">
                Date
              </label>

              <input
                type="date"
                defaultValue="2026-12-17"
                className="rounded-xl border border-gray-200 p-2 text-sm font-semibold md:p-3"
              />
            </div>

            <button className="rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-500 md:px-4 md:py-3">
              Back to today
            </button>
          </div>

          {/* Daily progress */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold md:text-xl">
              Today · Thursday, Dec 17
            </h2>

            <span className="text-sm font-semibold text-emerald-800">
              0 of 1 done
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-2 w-full rounded-full bg-emerald-100">
            <div className="h-full w-[0%] rounded-full bg-emerald-600" />
          </div>

          {/* Task list */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 py-5">

            <div className="flex min-w-0 items-center gap-3">
              <input
                type="checkbox"
                className="h-5 w-5 shrink-0 cursor-pointer accent-emerald-800"
              />

              <span className="break-words text-sm md:text-base">
                Read a little
              </span>
            </div>

            <div className="flex gap-3 text-sm text-emerald-800 md:gap-5">
              <button>Edit</button>
              <button>Remove</button>
            </div>

          </div>

          {/* Add task */}
          <div className="mt-5 flex gap-2">
            <input
              type="text"
              placeholder="Add a task..."
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-3 text-sm outline-none focus:border-emerald-700"
            />

            <button className="shrink-0 rounded-xl bg-emerald-800 px-3 py-3 text-sm font-semibold text-white hover:bg-emerald-900 md:px-4">
              Add task
            </button>
          </div>

          {/* Repeat option */}
          <label className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 accent-emerald-800"
            />
            Repeat every day
          </label>

        </div>
      </div>
    </div>
  );
}
