"use client";

import { Instagram, MessageCircleDashed, Twitter } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useState } from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#27272A] text-tertiary-c p-8 rounded-3xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        {/* About Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary-c">
            About Us
          </h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Home</li>
            <li>About us</li>
            <li>Blog</li>
            <PolicyLinks />
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary-c">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Group Lessons</li>
            <li>Massage</li>
            <li>Snooker</li>
          </ul>
        </div>

        {/* Help Centre */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary-c">
            Help Centre
          </h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>FAQ</li>
            <li>Safety Tips</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary-c">Socials</h3>
          <div className="flex items-center gap-4">
            <Button variant={"default"} size={"icon-lg"}>
              <Instagram />
            </Button>
            <Button variant={"default"} size={"icon-lg"}>
              <Twitter />
            </Button>
            <Button variant={"default"} size={"icon-lg"}>
              <MessageCircleDashed />
            </Button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 pt-6 text-center text-xs opacity-60 flex flex-col md:flex-row justify-between w-full gap-3">
        <p className="text-primary-c">
          Copyright © 2025 Bc Gym Center. All rights reserved
        </p>

        <p className="">
          Please note that we use cookies to improve our site and your usage
          experience. By using this site, you accept our cookie policy.
        </p>
      </div>
    </footer>
  );
}

function PolicyLinks() {
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState<"Gym" | "Order" | null>(null);

  const openDoc = (type: "Gym" | "Order") => {
    setDoc(type);
    setOpen(true);
  };

  return (
    <div className="flex flex-col gap-3">
      <p
        onClick={() => openDoc("Gym")}
        className="hover:text-white cursor-pointer transition-colors"
      >
        Gym Policy
      </p>
      <p
        onClick={() => openDoc("Order")}
        className="hover:text-white cursor-pointer transition-colors"
      >
        Order Policy
      </p>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl h-[80vh] flex flex-col bg-transparent backdrop-blur-lg ">
          <DialogHeader>
            <DialogTitle>
              {doc === "Gym" ? "Gym Policy" : "Order Policy"}
            </DialogTitle>
          </DialogHeader>

          {/* Render PDF inline */}
          <div className="w-full h-full overflow-y-auto">
            <img
              src={doc === "Gym" ? "/gym policy.png" : "/ORDER POLICY 1.jpg"}
              className="flex-1 w-full rounded-md border border-gray-200"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
