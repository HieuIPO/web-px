"use client";

import { FormEvent, useEffect, useState } from "react";

import { createPublicContact } from "@/services/contactService";
import { getProcedures } from "@/services/serviceService";

type ServiceOption = {
  id: number;
  title: string;
};

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  fullName: "",
  phone: "",
  email: "",
  category: "",
  message: "",
};
export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  useEffect(() => {
    let isMounted = true;

    const loadServices = async () => {
      setIsLoadingServices(true);

      try {
        const procedures = await getProcedures();
        const options = procedures
          .map((procedure) => ({
            id: Number(procedure.id),
            title: procedure.title,
          }))
          .filter((procedure) => Number.isFinite(procedure.id));

        if (isMounted) {
          setServiceOptions(options);
        }
      } catch {
        if (isMounted) {
          setServiceOptions([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingServices(false);
        }
      }
    };

    void loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Vui lÃ²ng nháº­p há» vÃ  tÃªn.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Vui lÃ²ng nháº­p sá»‘ Ä‘iá»‡n thoáº¡i.";
    }
    if (!formData.category.trim()) {
      newErrors.category = "Vui lÃ²ng chá»n chuyÃªn má»¥c.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Vui lÃ²ng nháº­p ná»™i dung pháº£n há»“i.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitSuccess(false);
    setSubmitError("");

    if (!validateForm()) { //* Cháº·n submit náº¿u sai: 
      return;
    }

    try {
      setIsSubmitting(true);
      await createPublicContact({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        category: formData.category.trim(),
        content: formData.message.trim(),
      });

      setSubmitSuccess(true);
      setFormData(initialFormData);
      setErrors({});
    } catch {
      setSubmitError("KhÃ´ng thá»ƒ gá»­i yÃªu cáº§u lÃºc nÃ y. Vui lÃ²ng thá»­ láº¡i sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full rounded-lg border bg-slate-50 px-4 py-3 text-slate-900 outline-none transition-all focus:ring-2 focus:ring-[#1f7a5a]/30 ${
      errors[field] ? "border-red-500" : "border-slate-300 focus:border-[#1f7a5a]"
    }`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="mb-2 text-2xl font-bold text-slate-900">GÃ³p Ã½ &amp; LiÃªn há»‡</h2>
      <p className="mb-6 text-sm text-slate-600">Vui lÃ²ng Ä‘iá»n thÃ´ng tin Ä‘á»ƒ gá»­i yÃªu cáº§u trá»±c tiáº¿p Ä‘áº¿n há»‡ thá»‘ng tiáº¿p nháº­n há»“ sÆ¡.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Há» vÃ  tÃªn <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
            className={inputClass("fullName")}
            placeholder="Nháº­p há» vÃ  tÃªn"
          />
          {errors.fullName ? <p className="mt-1 text-xs text-red-500">{errors.fullName}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Sá»‘ Ä‘iá»‡n thoáº¡i <span className="text-red-500">*</span></label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            className={inputClass("phone")}
            placeholder="Nháº­p sá»‘ Ä‘iá»‡n thoáº¡i"
          />
          {errors.phone ? <p className="mt-1 text-xs text-red-500">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className={inputClass("email")}
            placeholder="email@example.com"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">ChuyÃªn má»¥c liÃªn há»‡ <span className="text-red-500">*</span></label>
          <select
            value={formData.category}
            onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
            className={inputClass("category")}
            disabled={isLoadingServices || serviceOptions.length === 0}
          >
            <option value="">
              {isLoadingServices ? "Äang táº£i danh sÃ¡ch chuyÃªn má»¥c..." : "Chá»n chuyÃªn má»¥c"}
            </option>
            {serviceOptions.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.category ? <p className="mt-1 text-xs text-red-500">{errors.category}</p> : null}
          {!isLoadingServices && serviceOptions.length === 0 ? (
            <p className="mt-1 text-xs text-amber-600">KhÃ´ng táº£i Ä‘Æ°á»£c danh sÃ¡ch chuyÃªn má»¥c. Vui lÃ²ng thá»­ táº£i láº¡i trang.</p>
          ) : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700">Ná»™i dung <span className="text-red-500">*</span></label>
          <textarea
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            className={inputClass("message")}
            placeholder="Nháº­p ná»™i dung pháº£n há»“i"
          />
          {errors.message ? <p className="mt-1 text-xs text-red-500">{errors.message}</p> : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isLoadingServices || serviceOptions.length === 0}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1f7a5a] px-5 py-3 font-bold text-white transition-colors hover:bg-[#155a42]"
        >
          {isSubmitting ? "Äang gá»­i..." : "Gá»­i yÃªu cáº§u"}
        </button>

        {submitError ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {submitError}
          </p>
        ) : null}

        {submitSuccess ? (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
            ÄÃ£ gá»­i yÃªu cáº§u thÃ nh cÃ´ng. ChÃºng tÃ´i sáº½ tiáº¿p nháº­n vÃ  pháº£n há»“i sá»›m nháº¥t.
          </p>
        ) : null}
      </form>
    </div>
  );
}
