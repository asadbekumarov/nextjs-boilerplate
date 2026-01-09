"use client";

import React from "react";
import Image from "next/image";
import Logo from "@/assets/images/header/logo.png";
import Exit from "@/assets/images/header/exit.png";

import { FaPhoneFlip } from "react-icons/fa6";
import { FaGlobeAfrica } from "react-icons/fa";
import { GraduationCap, Menu, Search, X } from "lucide-react";

import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

const Header: React.FC = () => {
    const [language, setLanguage] = React.useState("English");
    const [portal, setPortal] = React.useState("Login to Portal");
    const [school, setSchool] = React.useState("SCHOOL");

    const [openLang, setOpenLang] = React.useState(false);
    const [openPortal, setOpenPortal] = React.useState(false);
    const [openSchool, setOpenSchool] = React.useState(false);

    const [showSearch, setShowSearch] = React.useState(false);

    return (
        <header className="relative max-w-[1880px] px-4 pt-6 overflow-hidden">
            {/* 🔍 SEARCH PANEL (TEPADAN PASTGA) */}
            <div
                className={`absolute left-0 top-0 w-full bg-white z-50 transition-transform duration-300 ${
                    showSearch ? "translate-y-0" : "-translate-y-full"
                }`}
            >
                <div className="px-4 py-3 shadow-md">
                    <div className="relative flex items-center">
                        {/* search icon */}
                        <Search
                            size={16}
                            className="absolute left-3 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full border rounded-md pl-9 pr-9 py-2 text-sm outline-none"
                        />

                        {/* close icon */}
                        <X
                            size={16}
                            className="absolute right-3 text-gray-400 cursor-pointer"
                            onClick={() => setShowSearch(false)}
                        />
                    </div>
                </div>
            </div>

            {/* HEADER CONTENT */}
            <div className="flex items-start justify-between gap-6 relative z-10">
                {/* LEFT */}
                <div className="flex items-center gap-5">
                    {/* LANGUAGE */}
                    <Select
                        value={language}
                        onValueChange={setLanguage}
                        open={openLang}
                        onOpenChange={setOpenLang}
                    >
                        <SelectTrigger className="hidden md:flex w-[100px] border-0 shadow-none">
                            {language}
                        </SelectTrigger>

                        <FaGlobeAfrica
                            className="md:hidden text-[#0077FF] cursor-pointer"
                            onClick={() => setOpenLang(true)}
                        />

                        <SelectContent side="bottom" align="start">
                            <SelectItem value="O‘zbek">O‘zbek</SelectItem>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Русский">Русский</SelectItem>
                        </SelectContent>
                    </Select>

                    {/* PORTAL */}
                    <Select
                        value={portal}
                        onValueChange={setPortal}
                        open={openPortal}
                        onOpenChange={setOpenPortal}
                    >
                        <SelectTrigger className="hidden md:flex w-[140px] border-0 shadow-none">
                            {portal}
                        </SelectTrigger>

                        <Image
                            src={Exit}
                            alt="Exit"
                            width={16}
                            height={16}
                            className="md:hidden cursor-pointer"
                            onClick={() => setOpenPortal(true)}
                        />

                        <SelectContent side="bottom" align="start">
                            <SelectItem value="Login to Portal">
                                Login to Portal
                            </SelectItem>
                            <SelectItem value="Parent Portal">
                                Parent Portal
                            </SelectItem>
                        </SelectContent>
                    </Select>

                    {/* SCHOOL */}
                    <Select
                        value={school}
                        onValueChange={setSchool}
                        open={openSchool}
                        onOpenChange={setOpenSchool}
                    >
                        <SelectTrigger className="hidden md:flex w-[180px] border-0 shadow-none">
                            {school}
                        </SelectTrigger>

                        <GraduationCap
                            className="md:hidden text-[#0077FF] cursor-pointer"
                            onClick={() => setOpenSchool(true)}
                        />

                        <SelectContent side="bottom" align="start">
                            <SelectItem value="SCHOOL">SCHOOL</SelectItem>
                            <SelectItem value="HAILEYBURY ASTNA">
                                HAILEYBURY ASTNA
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* LOGO */}
                <Image src={Logo} alt="Logo" width={100} height={100} />

                {/* RIGHT */}
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2">
                        <FaPhoneFlip className="text-[#0077FF] text-[14px]" />
                        <span className="hidden md:block text-[#0077FF] text-sm font-semibold">
                            +998 90 900 00 00
                        </span>
                    </div>

                    <Search
                        size={16}
                        className="text-[#0077FF] cursor-pointer"
                        onClick={() => setShowSearch(true)}
                    />
                    <Menu size={18} className="text-[#0077FF]" />
                </div>
            </div>
        </header>
    );
};

export default Header;
