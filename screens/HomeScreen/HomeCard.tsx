"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function HomeCard({
  image,
  primary_text,
  secondary_text,
  button_text,
  reverse,
}: {
  image: string;
  primary_text: string;
  secondary_text: string;
  button_text: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`p-5 bg-accent flex flex-col md:flex-row gap-8 rounded-3xl items-center ${
        reverse && "md:flex-row-reverse md:justify-between"
      }`}
    >
      <img
        src={image}
        alt="image"
        className="object-cover w-[400px] h-[300px] rounded-3xl"
      />
      <div className="flex flex-col gap-5">
        <h3 className="text-primary-c text-2xl md:text-3xl font-semibold">
          {primary_text}
        </h3>
        <p className="text-lg">{secondary_text}</p>
        <Button className="bg-tertiary-c w-fit">{button_text}</Button>
      </div>
    </div>
  );
}

export function ZumbaCard() {
  const schedule: string[] = [
    "Wednesday • 2PM – 6PM",
    "Thursday • 2PM – 6PM",
    "Friday • 2PM – 6PM",
    "Saturday • 2PM – 6PM",
    "Sunday • 2PM – 6PM",
  ];

  const prices = [
    { label: "Single Session", price: "₦3,500" },
    { label: "10 Sessions", price: "₦30,000" },
    { label: "20 Sessions", price: "₦57,000" },
    { label: "30 Sessions", price: "₦85,000" },
    { label: "2 Months", price: "₦170,000" },
    { label: "3 Months", price: "₦260,000" },
    { label: "6 Months", price: "₦515,000" },
    { label: "8 Months", price: "₦750,000" },
    { label: "1 Year", price: "₦800,000" },
  ];

  return (
    <section className="w-full px-4 mx-auto">
      <div className="rounded-3xl overflow-hidden border-2 border-primary-c/30 shadow-xl bg-linear-to-br from-primary-c/20 to-transparent">
        {/* Header */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-c">
            Group Lessons / Zumba
          </h2>
          <p className="max-w-3xl text-base md:text-lg">
            Short on time? Join our Zumba group lessons designed for busy
            professionals. Stay motivated, burn calories, and achieve your
            fitness goals with guidance from certified trainers.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 pb-10">
          {/* Schedule */}
          <div className="rounded-2xl bg-primary-c/5 border-2 border-primary-c/20 p-6">
            <h3 className="text-xl font-semibold mb-4">Class Schedule</h3>
            <ul className="flex flex-col gap-2">
              {schedule.map((day, index) => (
                <li
                  key={index}
                  className="border-b border-muted pb-2 text-sm md:text-base"
                >
                  {day}
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing */}
          <div className="rounded-2xl bg-primary-c/5 border-2 border-primary-c/20 p-6">
            <h3 className="text-xl font-semibold mb-4">Pricing Plans</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prices.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between bg-white/10 rounded-xl px-4 py-2 text-sm md:text-base"
                >
                  <span>{item.label}</span>
                  <span className="font-bold text-primary-c">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary-c/10 px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-medium text-center md:text-left">
            Reserve your spot now — Call / WhatsApp{" "}
            <span className="font-bold">+234 706 3706 551</span>
          </p>
          <Button className="bg-primary-c text-tertiary-c font-semibold px-8 py-3 rounded-xl">
            I’m Interested
          </Button>
        </div>
      </div>
    </section>
  );
}

type MassageService = {
  name: string;
  duration: string;
  price: string;
};

export function MassageCard() {
  const services: MassageService[] = [
    { name: "Full Body Massage", duration: "60 mins", price: "₦45,000" },
    { name: "Oil Massage", duration: "60 mins", price: "₦45,000" },
    { name: "Sport Massage", duration: "60 mins", price: "₦35,000" },
    { name: "Deep Tissue Massage", duration: "60 mins", price: "₦35,000" },
    { name: "Head & Neck Massage", duration: "30 mins", price: "₦35,000" },
    { name: "Foot Massage", duration: "30 mins", price: "₦35,000" },
    { name: "Tired Leg Massage", duration: "30 mins", price: "₦40,000" },
    { name: "Back Massage", duration: "30 mins", price: "₦40,000" },
  ];

  return (
    <section className="w-full px-4 mx-auto">
      <div className="rounded-3xl overflow-hidden border-2 border-primary-c/30 shadow-xl bg-linear-to-br from-primary-c/20 to-transparent">
        {/* Header */}
        <div className="p-8 md:p-12 ">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-c">
            Massage Therapy
          </h2>
          <p className="max-w-3xl text-base md:text-lg">
            Enjoy perfect relaxation at BC Gym Center. Our massage therapies
            help relieve muscle tension, improve blood circulation, and restore
            energy — perfect after intense workouts or for total wellness.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 pb-10">
          {/* Services */}
          <div className="rounded-2xl bg-primary-c/5 backdrop-blur-3xl border-2 border-primary-c/20 p-6">
            <h3 className="text-xl font-semibold mb-4">
              Massage Services & Pricing
            </h3>

            <ul className="flex flex-col gap-3 text-sm md:text-base">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border-b border-muted pb-2"
                >
                  <div>
                    <p className="font-medium">{service.name}</p>
                    <span className="text-xs opacity-70">
                      {service.duration}
                    </span>
                  </div>
                  <span className="font-bold text-primary-c">
                    {service.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking Form */}
          <div className="rounded-2xl bg-primary-c/5 backdrop-blur-3xl border-2 border-primary-c/20 p-6">
            <h3 className="text-xl font-semibold mb-4">
              Book a Massage Session
            </h3>

            <div className="flex flex-col gap-4">
              <Input placeholder="Full Name" />
              <Input type="email" placeholder="Email Address" />
              <Input placeholder="Phone Number" />
              <Input type="date" />

              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Massage Type" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service, index) => (
                    <SelectItem key={index} value={service.name}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button className="bg-primary-c text-tertiary-c font-semibold mt-2">
                Send Request
              </Button>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary-c/10 px-8 py-6 text-center">
          <p className="font-medium">
            Interested? Contact us for reservations and enquiries.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SnookerBarCard() {
  return (
    <section className="w-full px-4 mx-auto">
      <div className="rounded-3xl overflow-hidden border-2 border-primary-c/30 shadow-xl bg-linear-to-br from-primary-c/20 to-transparent">
        {/* Header */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-c">
            Snooker Bar & Lounge
          </h2>
          <p className="max-w-3xl text-base md:text-lg">
            Step into our Snooker Bar — a relaxing space for recreation,
            friendly competition, and chilling with friends. Enjoy drinks, WiFi,
            and big-screen entertainment.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 pb-10">
          {/* Features */}
          <div className="rounded-2xl bg-primary-c/5 border-2 border-primary-c/20 p-6">
            <h3 className="text-xl font-semibold mb-4">What We Offer</h3>
            <ul className="flex flex-col gap-3 text-sm md:text-base">
              <li className="border-b border-muted pb-2">🎱 Snooker Tables</li>
              <li className="border-b border-muted pb-2">📶 Free WiFi</li>
              <li className="border-b border-muted pb-2">📺 TV Screens</li>
              <li className="border-b border-muted pb-2">
                🥤 Drinks & Lounge Seating
              </li>
            </ul>
          </div>

          {/* Reservation */}
          <div className="rounded-2xl bg-primary-c/5 border-2 border-primary-c/20 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-4">Reservations</h3>
              <p className="text-sm md:text-base">
                Perfect for casual hangouts or private bookings. Contact us to
                reserve a table or plan an event.
              </p>
            </div>

            <Button className="bg-primary-c text-tertiary-c font-semibold mt-6">
              I’m Interested
            </Button>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary-c/10 px-8 py-6 text-center">
          <p className="font-medium">
            Relax • Play • Enjoy — BC Gym Snooker Lounge
          </p>
        </div>
      </div>
    </section>
  );
}
