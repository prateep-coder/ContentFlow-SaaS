import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-slate-900 via-slate-950 to-slate-900 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & CTA */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary-600 to-blue-600">
                <Calendar className="h-7 w-7 text-white" />
              </div>
              <span className="text-2xl font-semibold text-white">
                ContentFlow
              </span>
            </Link>

            <p className="text-slate-300 max-w-xl mb-6">
              Streamline your content workflow — plan, schedule and analyze
              across platforms from one beautiful dashboard.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/8 border border-white/10 text-white hover:bg-white/10 transition"
              >
                Get started
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 text-slate-200 bg-white/2 hover:bg-white/5 transition"
              >
                Contact sales
              </a>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition text-slate-300"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition text-slate-300"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition text-slate-300"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400 mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  API
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400 mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-300 hover:text-white transition"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} ContentFlow. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-slate-300 hover:text-white text-sm transition"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-slate-300 hover:text-white text-sm transition"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-slate-300 hover:text-white text-sm transition"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
