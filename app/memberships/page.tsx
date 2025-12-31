/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo } from "react";
import { useForm, Resolver } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// ----------------- Validation schema -----------------
const membershipSchema = z.object({
  surname: z.string().min(1, "Surname is required"),
  firstName: z.string().min(1, "First name is required"),
  homeAddress: z.string().min(1, "Home address is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(7, "Phone is required"),
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  maritalStatus: z.string().optional(),
  age: z.coerce.number().min(0).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),

  guarantorName: z.string().optional(),
  guarantorPhone: z.string().optional(),
  relationship: z.string().optional(),
  emergencyNumber: z.string().optional(),

  medicalCondition: z.boolean().optional(),
  medicalDetails: z.string().optional(),
  fitnessGoals: z.string().optional(),
  needTrainer: z.boolean().optional(),
  previousMember: z.boolean().optional(),
  previousGymName: z.string().optional(),

  arrivalTime: z.enum(["7:30-12:30", "12:30-16:30", "16:30-21:00"]).optional(),

  planType: z.enum(["premium", "session"]).optional(),
  planChoice: z.string().optional(),

  paymentMethods: z.array(z.string()).optional(),
  proofOfPayment: z.any().optional(),

  agreeToTerms: z.boolean().refine(Boolean, "You must agree to the terms"),
});

type MembershipForm = z.infer<typeof membershipSchema>;

// ----------------- Plans / lookup -----------------
const premiumPlans = [
  { id: "premium_1m", label: "1 month — ₦85,000" },
  { id: "premium_2m", label: "2 months — ₦137,000" },
  { id: "premium_3m", label: "3 months — ₦220,000" },
  { id: "premium_5m", label: "5 months — ₦340,000" },
  { id: "premium_8m", label: "8 months — ₦530,000" },
  { id: "premium_1y", label: "1 year — ₦800,000" },
  { id: "premium_2y", label: "2 years — ₦1,600,000" },
];

const sessionPlans = [
  { id: "session_10", label: "10 entries / month — ₦60,000" },
  { id: "session_15", label: "15 entries / month — ₦75,000" },
  { id: "session_18", label: "18 entries / month — ₦97,000" },
  { id: "session_20", label: "20 entries / month — ₦115,000" },
  { id: "session_40_2m", label: "40 entries / 2 months — ₦220,000" },
  { id: "session_50_2m", label: "50 entries / 2 months — ₦285,000" },
  { id: "session_60_3m", label: "60 entries / 3 months — ₦299,000" },
];

const planLookup: Record<string, { price: number; label: string }> = {
  premium_1m: { price: 85000, label: "Premium — 1 Month" },
  premium_2m: { price: 137000, label: "Premium — 2 Months" },
  premium_3m: { price: 220000, label: "Premium — 3 Months" },
  premium_5m: { price: 340000, label: "Premium — 5 Months" },
  premium_8m: { price: 530000, label: "Premium — 8 Months" },
  premium_1y: { price: 800000, label: "Premium — 1 Year" },
  premium_2y: { price: 1600000, label: "Premium — 2 Years" },

  session_10: { price: 60000, label: "10 Entries / Month" },
  session_15: { price: 75000, label: "15 Entries / Month" },
  session_18: { price: 97000, label: "18 Entries / Month" },
  session_20: { price: 115000, label: "20 Entries / Month" },
  session_40_2m: { price: 220000, label: "40 Entries / 2 Months" },
  session_50_2m: { price: 285000, label: "50 Entries / 2 Months" },
  session_60_3m: { price: 299000, label: "60 Entries / 3 Months" },
};

// ADMIN EMAIL (you asked to use this for now)
const ADMIN_EMAIL = "md.erhenede@gmil.com";

// ----------------- Component -----------------
export default function MembershipPage() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<MembershipForm>({
    resolver: zodResolver(
      membershipSchema
    ) as unknown as Resolver<MembershipForm>,
    defaultValues: {
      medicalCondition: false,
      needTrainer: false,
      previousMember: false,
      agreeToTerms: false,
      paymentMethods: [],
    } as Partial<MembershipForm>,
  });

  const medicalCondition = watch("medicalCondition");
  const planType = watch("planType");
  const planChoice = watch("planChoice");
  const emailValue = watch("email") ?? "";

  // Load Paystack inline script once
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ((window as any).PaystackPop) return;
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v1/inline.js";
    s.async = true;
    document.body.appendChild(s);
    return () => {
      // keep script (no need to remove)
    };
  }, []);

  // ----------------- Pay button that only sends email & plan to Paystack -----------------
  function PaystackPayButton({
    email,
    planChoice,
  }: {
    email: string;
    planChoice: string;
  }) {
    const plan = planLookup[planChoice];

    const onPay = () => {
      if (!plan) {
        alert("Please select a plan.");
        return;
      }
      if (!email) {
        alert("Please enter a valid email.");
        return;
      }

      const PaystackPop = (window as any).PaystackPop;

      if (!PaystackPop) {
        alert(
          "Payment gateway not loaded yet. Please wait 3 seconds and try again."
        );
        return;
      }

      const handler = PaystackPop.setup({
        key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!, // FIXED NAME
        email,
        amount: plan.price * 100,
        currency: "NGN",
        ref: `BCGYM-${Date.now()}`,
        metadata: { planChoice },

        callback: async (response: any) => {
          try {
            const values = getValues();
            const fullName = `${values.surname} ${values.firstName}`.trim();

            const adminEmailBody = `
Payment Reference: ${response.reference}
Plan: ${plan.label} — ₦${plan.price.toLocaleString()}
Paid By: ${email}

----- MEMBER DETAILS -----
Full Name: ${fullName}
Phone: ${values.phone}
DOB: ${values.dateOfBirth}
Address: ${values.homeAddress}
Gender: ${values.gender}
Age: ${values.age}
City: ${values.city}
State: ${values.state}
Country: ${values.country}

----- EMERGENCY -----
Guarantor: ${values.guarantorName}
Guarantor Phone: ${values.guarantorPhone}
Relationship: ${values.relationship}
Emergency Number: ${values.emergencyNumber}

----- HEALTH -----
Medical Condition: ${values.medicalCondition ? "Yes" : "No"}
Medical Details: ${values.medicalDetails}
Fitness Goals: ${values.fitnessGoals}
Need Trainer: ${values.needTrainer ? "Yes" : "No"}
Previous Member: ${values.previousMember ? "Yes" : "No"}
Previous Gym: ${values.previousGymName}

Arrival Time: ${values.arrivalTime}
          `;

            // send full details to admin
            await fetch("/api/email", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                to: "md.erhenede@gmil.com",
                subject: `New VIP Membership — ${plan.label}`,
                body: adminEmailBody,
              }),
            });

            // optional: send receipt to user
            if (email) {
              await fetch("/api/email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  to: email,
                  subject: "BC Gym — Payment Receipt",
                  body: `Your payment was successful.\nReference: ${response.reference}\nPlan: ${plan.label}`,
                }),
              });
            }

            alert("Payment successful. Confirmation sent.");
          } catch (err) {
            console.error(err);
            alert("Payment succeeded, but post-processing failed.");
          }
        },

        onClose: () => {
          console.log("Payment window closed.");
        },
      });

      handler.openIframe();
    };

    return (
      <Button type="button" onClick={onPay} disabled={!email || !plan}>
        {plan ? `Pay ₦${plan.price.toLocaleString()}` : "Select a plan"}
      </Button>
    );
  }

  // Helper toggle payment methods
  function togglePaymentMethod(value: string) {
    const current: string[] = (watch("paymentMethods") as string[]) || [];
    if (current.includes(value)) {
      setValue(
        "paymentMethods",
        current.filter((v) => v !== value),
        {
          shouldTouch: true,
          shouldValidate: true,
        }
      );
    } else {
      setValue("paymentMethods", [...current, value], {
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  }

  // When user submits the form directly (without using Paystack) we still POST membership (optional)
  async function onSubmit(values: MembershipForm) {
    try {
      await fetch("/api/membership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      alert("Membership form submitted — thank you!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit. Please try again.");
    }
  }

  // derived plan object for small UI convenience
  const chosenPlan = useMemo(
    () => planLookup[planChoice ?? ""] ?? null,
    [planChoice]
  );

  return (
    <div className="min-h-screen p-6 bg-muted rounded-3xl">
      <div className="p-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold">BC GYM CENTER</div>
            <div className="text-sm text-muted-foreground">
              07077767630 / 07063706551 • www.bcgymcenter.com
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold">VIP MEMBERSHIP</div>
            <div className="text-xs text-muted-foreground">
              REGISTRATION FORM
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Surname</Label>
              <Input {...register("surname")} placeholder="Surname" />
              {errors.surname && (
                <p className="text-xs text-red-600">
                  {String(errors.surname.message)}
                </p>
              )}
            </div>

            <div>
              <Label>First Name</Label>
              <Input {...register("firstName")} placeholder="First name" />
              {errors.firstName && (
                <p className="text-xs text-red-600">
                  {String(errors.firstName.message)}
                </p>
              )}
            </div>

            <div>
              <Label>Date of Birth</Label>
              <Input type="date" {...register("dateOfBirth")} />
              {errors.dateOfBirth && (
                <p className="text-xs text-red-600">
                  {String(errors.dateOfBirth.message)}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <Label>Home Address</Label>
              <Input {...register("homeAddress")} placeholder="Home address" />
            </div>

            <div>
              <Label>Phone</Label>
              <Input {...register("phone")} placeholder="Phone number" />
              {errors.phone && (
                <p className="text-xs text-red-600">
                  {String(errors.phone.message)}
                </p>
              )}
            </div>

            <div>
              <Label>Email</Label>
              <Input
                {...register("email")}
                placeholder="Email (optional, used for receipt)"
              />
            </div>

            <div>
              <Label>Gender</Label>
              <Select onValueChange={(v) => setValue("gender", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Marital Status</Label>
              <Input
                {...register("maritalStatus")}
                placeholder="Marital status"
              />
            </div>

            <div>
              <Label>Age</Label>
              <Input
                type="number"
                {...register("age", { valueAsNumber: true })}
                placeholder="Age"
              />
            </div>

            <div>
              <Label>City</Label>
              <Input {...register("city")} placeholder="City" />
            </div>

            <div>
              <Label>State</Label>
              <Input {...register("state")} placeholder="State" />
            </div>

            <div>
              <Label>Country</Label>
              <Input {...register("country")} placeholder="Country" />
            </div>
          </section>

          {/* Emergency Contact */}
          <section className="border-t pt-4">
            <h4 className="font-semibold mb-3">
              Emergency Contact / Guarantor
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Guarantor&apos;s Name</Label>
                <Input {...register("guarantorName")} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input {...register("guarantorPhone")} />
              </div>
              <div>
                <Label>Relationship</Label>
                <Input {...register("relationship")} />
              </div>
              <div className="md:col-span-3">
                <Label>Emergency Number</Label>
                <Input
                  {...register("emergencyNumber")}
                  placeholder="Alternate contact"
                />
              </div>
            </div>
          </section>

          {/* Health */}
          <section className="border-t pt-4">
            <h4 className="font-semibold mb-3">Health & Fitness</h4>
            <div className="flex items-center gap-4 mb-3">
              <label className="flex items-center gap-2">
                <Checkbox {...register("medicalCondition")} />
                <span>Do you have any medical condition?</span>
              </label>
            </div>

            {medicalCondition && (
              <div>
                <Label>Medical condition details</Label>
                <Textarea
                  {...register("medicalDetails")}
                  placeholder="Describe any medical conditions..."
                />
              </div>
            )}

            <div>
              <Label>Fitness goals</Label>
              <Textarea
                {...register("fitnessGoals")}
                placeholder="What would you like to achieve at the gym?"
              />
            </div>

            <div className="flex gap-6 mt-3">
              <label className="flex items-center gap-2">
                <Checkbox {...register("needTrainer")} />
                <span>Need a personal trainer</span>
              </label>

              <label className="flex items-center gap-2">
                <Checkbox {...register("previousMember")} />
                <span>Previously a gym member</span>
              </label>
            </div>

            {watch("previousMember") && (
              <div className="mt-3">
                <Label>If yes, name of previous gym</Label>
                <Input {...register("previousGymName")} />
              </div>
            )}
          </section>

          {/* Arrival time & benefits */}
          <section className="border-t pt-4">
            <h4 className="font-semibold mb-3">Arrival Time (Entry Section)</h4>
            <RadioGroup
              defaultValue=""
              onValueChange={(v) => setValue("arrivalTime", v as any)}
            >
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <RadioGroupItem value="7:30-12:30" />
                  7:30AM — 12:30PM
                </label>
                <label className="flex items-center gap-2">
                  <RadioGroupItem value="12:30-16:30" />
                  12:30PM — 4:30PM
                </label>
                <label className="flex items-center gap-2">
                  <RadioGroupItem value="16:30-21:00" />
                  4:30PM — 9:00PM
                </label>
              </div>

              <div className="mt-3 text-sm text-muted-foreground">
                <strong>Benefits include:</strong> 1x entry for friend, changing
                room, shower, free Wi-Fi, meal plan with trainer, 5x free
                snooker.
              </div>
            </RadioGroup>
          </section>

          {/* Plans selection */}
          <section className="border-t pt-4">
            <h4 className="font-semibold mb-3">Select Your Membership Plan</h4>

            <div className="flex gap-4 mb-4">
              <label
                className={cn(
                  "p-2 rounded-lg border cursor-pointer",
                  planType === "premium"
                    ? "border-primary-c bg-primary-c/10"
                    : "border-gray-200"
                )}
                onClick={() => setValue("planType", "premium" as any)}
              >
                <input
                  type="radio"
                  className="hidden"
                  checked={planType === "premium"}
                  readOnly
                />
                <div className="text-sm font-semibold">
                  Premium Plan (Personal training)
                </div>
                <div className="text-xs text-muted-foreground">
                  Choose duration & price
                </div>
              </label>

              <label
                className={cn(
                  "p-2 rounded-lg border cursor-pointer",
                  planType === "session"
                    ? "border-primary-c bg-primary-c/10"
                    : "border-gray-200"
                )}
                onClick={() => setValue("planType", "session" as any)}
              >
                <input
                  type="radio"
                  className="hidden"
                  checked={planType === "session"}
                  readOnly
                />
                <div className="text-sm font-semibold">
                  Session Plan (Session personal training)
                </div>
                <div className="text-xs text-muted-foreground">
                  Choose entries & price
                </div>
              </label>
            </div>

            <div>
              {planType === "premium" ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {premiumPlans.map((p) => (
                    <label
                      key={p.id}
                      className="border rounded-lg p-3 cursor-pointer hover:shadow-sm"
                    >
                      <input
                        type="radio"
                        {...register("planChoice")}
                        value={p.id}
                        className="hidden"
                      />
                      <div className="font-semibold">{p.label}</div>
                    </label>
                  ))}
                </div>
              ) : planType === "session" ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {sessionPlans.map((p) => (
                    <label
                      key={p.id}
                      className="border rounded-lg p-3 cursor-pointer hover:shadow-sm"
                    >
                      <input
                        type="radio"
                        {...register("planChoice")}
                        value={p.id}
                        className="hidden"
                      />
                      <div className="font-semibold">{p.label}</div>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">
                  Select a plan type above to see available options.
                </div>
              )}
            </div>
          </section>

          {/* Agreement / disclosure */}
          <section className="border-t pt-4">
            <h4 className="font-semibold mb-2">
              Membership Privileges & Disclosure
            </h4>
            <div className="text-sm text-muted-foreground max-h-48 overflow-y-auto p-3 bg-muted rounded-md">
              <p className="mb-2">
                <strong>Address:</strong> No 2 Jaiyeoba Road, Salami Bus-stop,
                NNPC Filling Station, Shasha Road Lagos
              </p>
              <p className="mb-1">
                Membership subscription is valid for chosen duration. Membership
                auto-renews per chosen plan. Freezing, transfer, refund, and
                other policies apply as described.
              </p>
              <p className="mb-1">
                Check-in policy: present membership card at front desk.
                Replacement: ₦2,500. Freezing fee: ₦10,000. Cancellation and
                refund rules apply.
              </p>
              <p className="mb-1">
                Liability waiver: BC Gym Center is not liable for injuries. By
                participating you agree to the terms and conditions.
              </p>
              <p className="mb-0 text-xs text-muted-foreground">
                Full terms available at the gym or on request.
              </p>
            </div>

            <div className="mt-3">
              <label className="flex items-center gap-2">
                <Checkbox {...register("agreeToTerms")} />
                <span className="text-sm">
                  I have read and agree to the membership terms and disclosure.
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className="text-xs text-red-600">
                  {String(errors.agreeToTerms.message)}
                </p>
              )}
            </div>
          </section>

          {/* Submit & Pay */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4">
            <div className="text-sm text-muted-foreground">
              By signing you agree to the terms above. Date & signature will be
              collected in person.
            </div>

            <div className="flex gap-2 items-center">
              {/* Paystack button — only needs email + planChoice */}
              <PaystackPayButton
                email={emailValue}
                planChoice={planChoice ?? ""}
              />

              {/* A regular submit to save form without payment if desired */}
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? "Submitting..."
                  : "Submit Registration (Save Only)"}
              </Button>

              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  // Optionally clear; for simplicity we reload page to reset (or implement reset)
                  window.location.reload();
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </form>

        {isSubmitSuccessful && (
          <div className="mt-4 text-green-600">
            Form submitted successfully. We&apos;ll contact you shortly.
          </div>
        )}
      </div>
    </div>
  );
}
