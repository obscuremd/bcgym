/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo } from "react";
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

/* ---------------- Schema ---------------- */
const membershipSchema = z.object({
  surname: z.string().min(1),
  firstName: z.string().min(1),
  homeAddress: z.string().min(1),
  dateOfBirth: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(7),

  gender: z.enum(["Male", "Female", "Other"]).optional(),
  maritalStatus: z.string().optional(),
  age: z.coerce.number().optional(),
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

  agreeToTerms: z.boolean().refine(Boolean),
});

type MembershipForm = z.infer<typeof membershipSchema>;

/* ---------------- Plans ---------------- */
const premiumPlans = [
  { id: "premium_1m", label: "1 month — ₦85,000" },
  { id: "premium_2m", label: "2 months — ₦137,000" },
  { id: "premium_3m", label: "3 months — ₦220,000" },
];

const sessionPlans = [
  { id: "session_10", label: "10 entries — ₦60,000" },
  { id: "session_20", label: "20 entries — ₦115,000" },
];

const planLookup: Record<string, { price: number; label: string }> = {
  premium_1m: { price: 85000, label: "Premium — 1 Month" },
  premium_2m: { price: 137000, label: "Premium — 2 Months" },
  premium_3m: { price: 220000, label: "Premium — 3 Months" },
  session_10: { price: 60000, label: "10 Entries / Month" },
  session_20: { price: 115000, label: "20 Entries / Month" },
};

const ADMIN_EMAIL = "md.erhenede@gmil.com";

/* ---------------- Reusable UI ---------------- */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t pt-4 space-y-4">
      <h4 className="font-semibold">{title}</h4>
      {children}
    </section>
  );
}

function TextField({
  label,
  error,
  ...props
}: {
  label: string;
  error?: any;
} & React.ComponentProps<typeof Input>) {
  return (
    <div>
      <Label>{label}</Label>
      <Input {...props} />
      {error && <p className="text-xs text-red-600">{String(error.message)}</p>}
    </div>
  );
}

function CheckboxField({ label, register }: { label: string; register: any }) {
  return (
    <label className="flex items-center gap-2">
      <Checkbox {...register} />
      <span>{label}</span>
    </label>
  );
}

/* ---------------- Component ---------------- */
export default function MembershipPage() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MembershipForm>({
    resolver: zodResolver(membershipSchema) as Resolver<MembershipForm>,
    defaultValues: {
      medicalCondition: false,
      needTrainer: false,
      previousMember: false,
      agreeToTerms: false,
    },
  });

  const medicalCondition = watch("medicalCondition");
  const previousMember = watch("previousMember");
  const planType = watch("planType");
  const planChoice = watch("planChoice");

  const selectedPlan = useMemo(
    () => (planChoice ? planLookup[planChoice] : null),
    [planChoice]
  );

  /* ---------------- Submit ---------------- */
  async function onSubmit(values: MembershipForm) {
    const plan = values.planChoice ? planLookup[values.planChoice] : null;

    const body = `
Name: ${values.surname} ${values.firstName}
Phone: ${values.phone}
Email: ${values.email}
Plan: ${plan?.label}
Arrival: ${values.arrivalTime}
`;

    await fetch("/api/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: ADMIN_EMAIL,
        subject: "New VIP Membership",
        body,
      }),
    });

    alert("Registration sent.");
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen p-6 bg-muted rounded-3xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-8">
        {/* Personal */}
        <Section title="Personal Information">
          <div className="grid md:grid-cols-3 gap-4">
            <TextField
              label="Surname"
              {...register("surname")}
              error={errors.surname}
            />
            <TextField
              label="First Name"
              {...register("firstName")}
              error={errors.firstName}
            />
            <TextField
              label="Date of Birth"
              type="date"
              {...register("dateOfBirth")}
              error={errors.dateOfBirth}
            />
            <TextField
              label="Home Address"
              {...register("homeAddress")}
              error={errors.homeAddress}
            />
            <TextField
              label="Phone"
              {...register("phone")}
              error={errors.phone}
            />
            <TextField label="Email" {...register("email")} />
          </div>
        </Section>

        {/* Health */}
        <Section title="Health & Fitness">
          <CheckboxField
            label="Medical condition"
            register={register("medicalCondition")}
          />
          {medicalCondition && <Textarea {...register("medicalDetails")} />}

          <Textarea {...register("fitnessGoals")} placeholder="Fitness goals" />

          <CheckboxField
            label="Need a trainer"
            register={register("needTrainer")}
          />
          <CheckboxField
            label="Previous member"
            register={register("previousMember")}
          />

          {previousMember && (
            <TextField label="Previous Gym" {...register("previousGymName")} />
          )}
        </Section>

        {/* Plan */}
        <Section title="Membership Plan">
          <div className="flex gap-4">
            {["premium", "session"].map((type) => (
              <button
                type="button"
                key={type}
                className={cn(
                  "border px-4 py-2 rounded",
                  planType === type && "border-primary-c bg-primary-c/10"
                )}
                onClick={() => setValue("planType", type as any)}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {(planType === "premium" ? premiumPlans : sessionPlans).map((p) => (
              <label key={p.id} className="border p-3 rounded">
                <input
                  type="radio"
                  {...register("planChoice")}
                  value={p.id}
                  className="hidden"
                />
                {p.label}
              </label>
            ))}
          </div>

          {selectedPlan && (
            <p className="text-sm">
              Selected: ₦{selectedPlan.price.toLocaleString()}
            </p>
          )}
        </Section>

        {/* Agreement */}
        <CheckboxField
          label="I agree to the terms"
          register={register("agreeToTerms")}
        />
        {errors.agreeToTerms && (
          <p className="text-xs text-red-600">You must accept the terms</p>
        )}

        <Button disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </form>
    </div>
  );
}
