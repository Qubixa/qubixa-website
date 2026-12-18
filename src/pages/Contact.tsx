import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  X,
  Linkedin,
  Instagram,
  Facebook,
  ArrowRight,
  HelpCircle,
  Info,
} from "lucide-react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  service: string;
  projectBudget: string;
  projectDescription: string;
}

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    success: boolean;
    message: string;
  } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const showToast = (success: boolean, message: string) => {
    setToast({ show: true, success, message });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      console.log("Submitting form data directly to Web3Forms:", data);

      // Submit directly to Web3Forms (same as first form)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7d657e90-4b00-466b-b659-4bcbdb79974f",
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone || "",
          company: data.company || "",
          role: data.role || "",
          service: data.service || "",
          projectBudget: data.projectBudget || "",
          message: data.projectDescription,
          subject: `New contact from ${data.firstName} ${data.lastName}`,
          from_name: "Qubixa Website Contact Form",
          to_email: "sales@qubixatech.com",
          reply_to: data.email,
        }),
      });

      console.log("Web3Forms response status:", response.status);

      const result = await response.json();
      console.log("Web3Forms response data:", result);

      if (response.ok && result.success) {
        showToast(
          true,
          "Message sent successfully! We will get back to you soon."
        );
        // Reset form
        reset();
      } else {
        showToast(
          false,
          result.message || "Failed to send message. Please try again."
        );
      }
    } catch (error) {
      console.error("Fetch error:", error);
      showToast(
        false,
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "sales@qubixatech.com",
      description: "Send us an email and we'll respond within 24 hours",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 8369690693",
      description: "Available Monday to Friday, 9 AM to 6 PM IST",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "316 Preet colony gali number 5, ambala road zirakpur-140603",
      description: "Remote-first company based in Mumbai",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "9:00 AM - 6:00 PM IST",
      description: "Monday to Friday (Remote Support)",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/qubixatech",
      label: "LinkedIn",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/qubixatech?utm_source=qr&igsh=MTZrcW5kcGE1bTV4eA==",
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/qubixatech/",
      label: "Facebook",
    },
  ];
  

  // const locationAddress =
  //   "Pamcharatna Mama Parmanand Marg, Opera House Charni Road, Mumbai 400004 Maharashtra IN";
  // const encodedAddress = encodeURIComponent(locationAddress);
  // const mapSrc = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

const locationAddress =
  "316 Preet Colony, Gali Number 5, Ambala Road, Zirakpur, Punjab 140603, India";

const encodedAddress = encodeURIComponent(locationAddress);

const mapSrc = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sora text-text-light dark:text-text-dark">
      {/* Toast Notification */}
      {toast?.show && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          className={`fixed top-4 right-4 z-50 max-w-sm w-full ${
            toast.success
              ? "bg-green-50 border border-green-200 text-green-800"
              : "bg-red-50 border border-red-200 text-red-800"
          } rounded-lg shadow-lg p-4`}
        >
          <div className="flex items-start">
            <div
              className={`flex-shrink-0 ${
                toast.success ? "text-green-400" : "text-red-400"
              }`}
            >
              {toast.success ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <X className="w-5 h-5" />
              )}
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => setToast(null)}
              className="ml-4 flex-shrink-0 inline-flex text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Hero Section with Background Image */}
      <section
        className="h-[700px] relative bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-700/90"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="font-syne font-bold text-5xl lg:text-6xl mb-6 leading-tight">
              Get in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-primary-200">
                Touch
              </span>
            </h1>
            <p className="font-sora text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Ready to transform your business with innovative technology
              solutions? Let's discuss your project and explore how we can help
              you achieve your goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Form - Left Column (2/3 width) */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-12">
                  {/* Section 01: Tell Us About Yourself */}
                  <div>
                    <h2 className="text-base font-semibold leading-7 font-syne text-primary-600">
                      <span className="text-primary-600">01.</span> Tell Us
                      About Yourself
                    </h2>
                    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="first-name"
                        >
                          First Name
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("firstName", {
                              required: "First name is required",
                            })}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="first-name"
                            placeholder="John"
                            type="text"
                          />
                          {errors.firstName && (
                            <p className="mt-1 text-sm text-red-600 font-sora">
                              {errors.firstName.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="last-name"
                        >
                          Last Name
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("lastName", {
                              required: "Last name is required",
                            })}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="last-name"
                            placeholder="Doe"
                            type="text"
                          />
                          {errors.lastName && (
                            <p className="mt-1 text-sm text-red-600 font-sora">
                              {errors.lastName.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="email"
                        >
                          Email Address
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("email", {
                              required: "Email is required",
                              pattern: {
                                value: /^\S+@\S+$/i,
                                message: "Invalid email address",
                              },
                            })}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="email"
                            placeholder="doe@mydomain.com"
                            type="email"
                          />
                          {errors.email && (
                            <p className="mt-1 text-sm text-red-600 font-sora">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="phone"
                        >
                          Phone
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("phone", {
                              required: "Phone number is required",
                              pattern: {
                                value: /^[0-9]{10,15}$/,
                                message: "Enter a valid phone number",
                              },
                            })}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="phone"
                            placeholder="Enter your phone number"
                            type="tel"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-sm text-red-600 font-sora">
                              {errors.phone.message}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="company"
                        >
                          Company
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("company")}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="company"
                            placeholder="Enter your company name"
                            type="text"
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="role"
                        >
                          Role
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("role")}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="role"
                            placeholder="Enter your role"
                            type="text"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 02: What Can We Help You With? */}
                  <div>
                    <h2 className="text-base font-semibold leading-7 font-syne text-primary-600">
                      <span className="text-primary-600">02.</span> What Can We
                      Help You With?
                    </h2>
                    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="service"
                        >
                          Service Interested In
                        </label>
                        <div className="mt-2">
                          <select
                            {...register("service")}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2YjcyOGYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaGV2cm9uLWRvd24iPjxwYXRoIGQ9Im02IDkgNiA2IDYtNiIvPjwvc3ZnPg==')] bg-no-repeat bg-[center_right_1rem]"
                            id="service"
                          >
                            <option value="">Select a service</option>
                            <option value="web-development">
                              Web Development
                            </option>
                            <option value="desktop-development">
                              Desktop Development
                            </option>
                            <option value="backend-development">
                              Backend Development
                            </option>
                            <option value="ai-integration">
                              AI Integration
                            </option>
                            <option value="consulting">Consulting</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="sm:col-span-3">
                        <label
                          className="block text-sm font-medium leading-6 font-sora"
                          htmlFor="project-budget"
                        >
                          Project Budget
                        </label>
                        <div className="mt-2">
                          <input
                            {...register("projectBudget")}
                            className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                            id="project-budget"
                            placeholder="Enter your budget"
                            type="text"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 03: Tell Us About Your Project */}
                  <div>
                    <h2 className="text-base font-semibold leading-7 font-syne text-primary-600">
                      <span className="text-primary-600">03.</span> Tell Us
                      About Your Project
                    </h2>
                    <div className="mt-8">
                      <label
                        className="block text-sm font-medium leading-6 font-sora"
                        htmlFor="project-description"
                      >
                        Project Description
                      </label>
                      <div className="mt-2">
                        <textarea
                          {...register("projectDescription", {
                            required: "Project description is required",
                          })}
                          className="block w-full rounded-md border-0 py-2.5 px-3 bg-background-light dark:bg-background-dark ring-1 ring-inset ring-border-light dark:ring-border-dark placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 font-sora"
                          id="project-description"
                          placeholder="Tell us about your project..."
                          rows={4}
                        />
                        {errors.projectDescription && (
                          <p className="mt-1 text-sm text-red-600 font-sora">
                            {errors.projectDescription.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-10 relative">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex justify-center items-center py-4 px-4 border border-primary rounded-full shadow-sm text-sm font-semibold text-primary bg-transparent hover:bg-primary hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:text-primary dark:hover:text-white transition-colors duration-300 font-sora disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Submit Now
                        </>
                      )}
                    </motion.button>
                  </div>

                  {/* Location Map */}
                  <div className="mt-12">
                    <h2 className="text-base font-semibold leading-7 font-syne text-primary-600 mb-6">
                      Our Location
                    </h2>
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-border-light dark:border-border-dark">
                      <div className="h-96 w-full">
                        <iframe
                          src={mapSrc}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Qubixa Technologies Location"
                        ></iframe>
                      </div>
                      <div className="p-4 bg-background-light dark:bg-background-dark">
                        <div className="flex items-start space-x-3">
                          <MapPin
                            className="text-green-500 mt-1 flex-shrink-0"
                            size={20}
                          />
                          <div>
                            <h3 className="font-syne font-semibold text-text-light dark:text-text-dark">
                              Qubixa Technologies
                            </h3>
                            <p className="font-sora text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {locationAddress}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Column - Contact Information */}
            <div className="space-y-12">
              {/* Support Request */}
              <div>
                <h3 className="text-lg font-bold font-syne">Support Request</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 font-sora">
                  Our experts are ready to answer your questions.
                </p>
                <a
                  className="mt-4 inline-flex items-center text-sm font-semibold text-primary group font-sora"
                  href="#"
                >
                  Get Support
                  <ArrowRight
                    size={16}
                    className="ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                  />
                </a>
              </div>

              <hr className="border-border-light dark:border-border-dark" />

              {/* Need Help? */}
              <div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center">
                    <HelpCircle className="text-primary" size={20} />
                  </div>
                  <h3 className="ml-4 text-lg font-bold font-syne">
                    Need Help?
                  </h3>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 font-sora">
                  For technical questions or billing questions, please contact
                  Customer Care.
                </p>
                <a
                  className="mt-4 inline-flex items-center text-sm font-semibold text-primary group font-sora"
                  href="#"
                >
                  Help Center
                  <ArrowRight
                    size={16}
                    className="ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                  />
                </a>
              </div>

              <hr className="border-border-light dark:border-border-dark" />

              {/* Need More Info? */}
              <div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center">
                    <Info className="text-primary" size={20} />
                  </div>
                  <h3 className="ml-4 text-lg font-bold font-syne">
                    Need More Info?
                  </h3>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 font-sora">
                  For technical questions or billing questions, please contact
                  Customer Care.
                </p>
                <a
                  className="mt-4 inline-flex items-center text-sm font-semibold text-primary group font-sora"
                  href="#"
                >
                  Legality Guide
                  <ArrowRight
                    size={16}
                    className="ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                  />
                </a>
              </div>

              {/* Contact Information Cards */}
              <div className="space-y-6 pt-8">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 bg-background-light dark:bg-background-dark rounded-lg border border-border-light dark:border-border-dark"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-syne font-semibold text-lg text-primary-600 dark:text-text-dark mb-1">
                        {info.title}
                      </h3>
                      <p className="font-sora font-medium text-primary mb-2">
                        {info.details}
                      </p>
                      <p className="font-sora text-sm text-gray-600 dark:text-gray-400">
                        {info.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-border-light dark:border-border-dark">
                <h3 className="font-syne font-semibold text-lg text-text-light dark:text-text-dark mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-xl flex items-center justify-center text-text-light dark:text-text-dark hover:bg-primary hover:text-primary-600 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-syne font-bold text-4xl text-text-light dark:text-text-dark mb-6">
              Frequently Asked Questions
            </h2>
            <p className="font-sora text-lg text-gray-600 dark:text-gray-400">
              Quick answers to common questions about our services and processes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary based on complexity and scope. Simple web applications typically take 4-8 weeks, while complex enterprise solutions may take 3-6 months.",
              },
              {
                question: "Do you offer ongoing support and maintenance?",
                answer:
                  "Yes, we provide comprehensive support and maintenance services for all our products and custom solutions.",
              },
              {
                question: "What technologies do you specialize in?",
                answer:
                  "We specialize in modern web technologies including React, Next.js, Node.js, Python, and various databases.",
              },
              {
                question: "Can you work with our existing systems?",
                answer:
                  "Absolutely! We have extensive experience integrating with existing systems and databases.",
              },
              {
                question: "What is your pricing model?",
                answer:
                  "We offer flexible pricing models including fixed-price projects, hourly rates, and dedicated team options.",
              },
              {
                question: "Do you sign NDAs?",
                answer:
                  "Yes, we strictly respect confidentiality and are happy to sign NDAs to protect your intellectual property.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <h3 className="font-syne font-semibold text-lg text-text-light dark:text-text-dark mb-3">
                  {faq.question}
                </h3>
                <p className="font-sora text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
