
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BarChart3,
  Target,
  TrendingUp,
  MousePointerClick,
  CheckCircle2,
} from "lucide-react";

const ComponentOne = () => {
  const navigate = useNavigate();

  const handlePrimary = () => {
    window.trackCTA && window.trackCTA();
    window.metaCTA && window.metaCTA();
    navigate("/contact");
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid min-h-[680px] items-center gap-16 py-20 lg:grid-cols-2 lg:py-24">

          {/* Left Content */}
          <div className="max-w-2xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">
                CUMPASDOST · PERFORMANCE AGENCY
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-gray-950 sm:text-5xl lg:text-[64px]">
              Turn Your Ad Spend Into
              <span className="block text-indigo-600">
                Real Business Growth.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              We help ambitious businesses scale with data-driven PPC
              campaigns, performance marketing, and conversion-focused
              digital strategies.
            </p>

            {/* Features */}
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
              {[
                "Google Ads Management",
                "Meta Ads Campaigns",
                "ROI Focused Strategy",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handlePrimary}
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-indigo-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Let's Grow Your Business
                <ArrowUpRight size={18} />
              </button>

              <button
                onClick={() => navigate("/services")}
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-gray-300 px-7 py-4 text-sm font-semibold text-gray-900 transition-colors hover:border-indigo-600 hover:text-indigo-600"
              >
                Explore Our Services
                <ArrowUpRight size={18} />
              </button>
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Strategy-driven marketing. Measurable business results.
            </p>
          </div>

          {/* Right Content - Static PPC Dashboard */}
          <div className="relative">

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/50 sm:p-8">

              <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Campaign Overview
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Performance Marketing Dashboard
                  </p>
                </div>

                <span className="rounded-md bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  Campaign Active
                </span>
              </div>

              {/* Dashboard Metrics */}
              <div className="grid grid-cols-2 gap-4 py-7">

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                    <Target size={20} />
                  </div>
                  <p className="text-xs font-medium text-gray-500">
                    Campaign Reach
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-950">
                    Targeted
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Audience-focused
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                    <TrendingUp size={20} />
                  </div>
                  <p className="text-xs font-medium text-gray-500">
                    Growth Strategy
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-950">
                    ROI First
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Performance focused
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <MousePointerClick size={20} />
                  </div>
                  <p className="text-xs font-medium text-gray-500">
                    Ad Optimization
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-950">
                    Data Led
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Continuous improvement
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                    <BarChart3 size={20} />
                  </div>
                  <p className="text-xs font-medium text-gray-500">
                    Reporting
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-950">
                    Transparent
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Clear insights
                  </p>
                </div>

              </div>

              {/* Strategy Card */}
              <div className="rounded-xl bg-indigo-600 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
                  Our Approach
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  Better Strategy. Better Campaigns. Better Growth.
                </h3>

                <p className="mt-2 text-sm leading-6 text-indigo-100">
                  From audience research to campaign optimization,
                  we focus on every step that contributes to business growth.
                </p>
              </div>

            </div>

            <div className="absolute -bottom-5 -right-4 -z-10 h-40 w-40 rounded-full bg-indigo-100 blur-3xl" />
          </div>

        </div>

      </div>

      {/* Bottom Trust Strip */}
      <div className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">

          <div className="text-center">
            <h4 className="font-semibold text-gray-900">
              Performance Marketing
            </h4>
            <p className="mt-1 text-sm text-gray-500">
              Strategy backed by data
            </p>
          </div>

          <div className="border-gray-200 text-center sm:border-x">
            <h4 className="font-semibold text-gray-900">
              PPC Campaign Management
            </h4>
            <p className="mt-1 text-sm text-gray-500">
              Smarter advertising solutions
            </p>
          </div>

          <div className="text-center">
            <h4 className="font-semibold text-gray-900">
              Conversion Optimization
            </h4>
            <p className="mt-1 text-sm text-gray-500">
              Focused on business outcomes
            </p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default ComponentOne;
