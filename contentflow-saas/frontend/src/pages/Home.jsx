import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Calendar,
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Shield,
  Globe,
  Rocket,
} from "lucide-react";

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description:
        "Schedule across platforms with intelligent timing suggestions for maximum reach.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Deep insights and reports to help you understand what content works best.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Approval workflows, roles and shared calendars to keep teams aligned.",
    },
    {
      icon: Zap,
      title: "AI Optimization",
      description:
        "AI-powered content suggestions, hashtags and headline recommendations.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Encryption, SSO and enterprise-grade controls to protect your data.",
    },
    {
      icon: Globe,
      title: "Multi-Platform",
      description:
        "Publish to Twitter, LinkedIn, Facebook, Instagram and more — from one place.",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$19",
      period: "/mo",
      description: "For individuals & small teams",
      features: ["5 social accounts", "100 scheduled posts", "Basic analytics"],
      cta: "Start Free Trial",
    },
    {
      name: "Professional",
      price: "$49",
      period: "/mo",
      popular: true,
      description: "Scale your presence",
      features: [
        "15 accounts",
        "Unlimited posts",
        "Advanced reports",
        "Team seats",
      ],
      cta: "Start Free Trial",
    },
    {
      name: "Enterprise",
      price: "Contact",
      period: "",
      description: "Custom for large orgs",
      features: ["Unlimited accounts", "Custom SLAs", "Dedicated support"],
      cta: "Contact Sales",
    },
  ];

  const stats = [
    { number: "10K+", label: "Active users" },
    { number: "500K+", label: "Posts scheduled" },
    { number: "95%", label: "Satisfaction" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      {/* HERO */}
      <header className="pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm mb-6">
              <Rocket className="h-4 w-4" />
              Trusted by 10,000+ creators
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Streamline your{" "}
              <span className="text-primary-600">content workflow</span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-2xl">
              Create, schedule and analyze content across all platforms from one
              cohesive dashboard. Save time, increase engagement and grow your
              audience.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center sm:justify-start gap-4">
              <Link
                to={user ? "/dashboard" : "/register"}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold shadow hover:scale-[1.02] transition"
              >
                {user ? "Go to Dashboard" : "Start Free Trial"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="#"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition"
              >
                Watch Demo
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-md mx-auto lg:mx-0">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-slate-900">
                    {s.number}
                  </div>
                  <div className="text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white shadow-lg p-8 transform -translate-y-6">
              <div className="h-40 rounded-xl bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-primary-700 font-semibold uppercase">
                    Live Preview
                  </div>
                  <div className="mt-3 text-2xl font-bold text-slate-900">
                    Content calendar
                  </div>
                  <div className="mt-2 text-sm text-slate-500">
                    Drag & drop scheduling across platforms
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Mon</div>
                  <div className="mt-2 text-sm font-medium">3 posts</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Tue</div>
                  <div className="mt-2 text-sm font-medium">5 posts</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">Wed</div>
                  <div className="mt-2 text-sm font-medium">2 posts</div>
                </div>
              </div>
            </div>

            {/* decorative blobs */}
            <div className="pointer-events-none absolute -left-10 -top-10 w-44 h-44 bg-primary-200 rounded-full opacity-30 blur-3xl animate-blob"></div>
            <div className="pointer-events-none absolute right-4 bottom-0 w-32 h-32 bg-blue-200 rounded-full opacity-25 blur-3xl animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </header>

      {/* FEATURES */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Everything you need
            </h2>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Powerful features to plan, publish and analyze — all in one place.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition"
                >
                  <div className="w-14 h-14 rounded-lg bg-primary-50 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Start with a 14-day free trial — no credit card required.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pricingPlans.map((p, idx) => (
              <div
                key={idx}
                className={`relative rounded-2xl p-6 bg-white border ${
                  p.popular
                    ? "ring-2 ring-primary-500 shadow-xl transform scale-[1.02]"
                    : "shadow-sm"
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full text-sm bg-primary-600 text-white font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center pt-3 pb-6">
                  <div className="text-xl font-semibold text-slate-900">
                    {p.name}
                  </div>
                  <div className="mt-3">
                    <span className="text-3xl font-bold text-slate-900">
                      {p.price}
                    </span>
                    <span className="text-sm text-slate-500 ml-1">
                      {p.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {p.features.map((feat, i2) => (
                    <li
                      key={i2}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <Link
                    to={user ? "/dashboard" : "/register"}
                    className={`w-full block text-center px-4 py-3 rounded-lg font-semibold ${
                      p.popular
                        ? "bg-gradient-to-r from-primary-600 to-blue-600 text-white"
                        : "border border-slate-200 text-slate-800 bg-white"
                    }`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 text-sm text-slate-500">
            All plans include a 14-day free trial • Cancel anytime
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold text-slate-900">
            Ready to transform your content strategy?
          </h3>
          <p className="mt-3 text-slate-600">
            Join thousands of teams using ContentFlow to save time and grow
            reach.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to={user ? "/dashboard" : "/register"}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold shadow"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="#"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-slate-200 bg-white text-slate-700"
            >
              Schedule a demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
