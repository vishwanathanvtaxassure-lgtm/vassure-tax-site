export default function Page() {
  const services = [
    {
      title: "Income Tax Filing",
      desc: "Accurate filing support for salaried individuals, professionals, firms, and businesses with a focus on clarity and timely compliance.",
      icon: "₹",
    },
    {
      title: "GST Registration & Returns",
      desc: "End-to-end support for GST registration, return filing, advisory, and regular compliance requirements.",
      icon: "GST",
    },
    {
      title: "MCA Compliance Services",
      desc: "Professional support for companies, directors, LLPs, and designated partners for filings, documentation, and compliance-related work.",
      icon: "MCA",
    },
    {
      title: "PAN & TAN Services",
      desc: "Application, update, correction, and related assistance for PAN and TAN requirements.",
      icon: "PAN",
    },
    {
      title: "Startup Registration (DPIIT)",
      desc: "Guidance and support for startup recognition and registration processes under DPIIT.",
      icon: "DPIIT",
    },
    {
      title: "Business Registration",
      desc: "Support for entity setup, registrations, documentation, and advisory for new and growing businesses.",
      icon: "REG",
    },
    {
      title: "LLP & Company Works",
      desc: "Assistance with incorporation, partner or director-related filings, changes, and ongoing statutory needs.",
      icon: "LLP",
    },
    {
      title: "Tax & Compliance Advisory",
      desc: "Practical, dependable guidance to help clients stay compliant and make better financial and business decisions.",
      icon: "ADV",
    },
  ];

  const highlights = [
    {
      title: "Client-Focused Service",
      text: "Professional support for individuals, startups, firms, and companies.",
      icon: "01",
    },
    {
      title: "Clear Communication",
      text: "Dependable filing assistance with transparent and practical guidance.",
      icon: "02",
    },
    {
      title: "Timely Compliance",
      text: "Focused on deadlines, accuracy, and well-structured solutions.",
      icon: "03",
    },
  ];

  const stats = [
    { label: "Support", value: "WhatsApp Available" },
    { label: "Core Services", value: "Tax • GST • MCA" },
    { label: "Based In", value: "Pudukkottai" },
  ];

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-amber-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="VAssure Tax logo"
              className="h-24 w-auto object-contain md:h-28"
            />
            <div className="hidden sm:block">
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                VAssure Tax
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-amber-700">
                Guardian of Your Gains
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="tel:+919384549030"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/919384549030"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-800"
            >
              WhatsApp Booking
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.10),_transparent_28%),linear-gradient(to_bottom_right,_#fffdf8,_#fcfbf7)]" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute left-0 top-20 h-60 w-60 rounded-full bg-amber-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-amber-200 bg-white px-4 py-1.5 text-sm font-medium text-amber-700 shadow-sm">
              Tax • GST • MCA • Business Registration
            </p>

            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl md:leading-[1.05]">
              Premium Tax and Compliance Support for Individuals, Startups, and Businesses
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              VAssure Tax offers reliable support in Income Tax, GST, MCA works, PAN and TAN services, startup registration, and business compliance with a professional, client-focused approach.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/919384549030"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-200 transition hover:bg-amber-800"
              >
                Book on WhatsApp
              </a>
              <a
                href="tel:+919384549030"
                className="rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Call +91 93845 49030
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-1 font-semibold text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-[2rem] border border-amber-100 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="mb-8 flex items-center gap-5">
                <img
                  src="/logo.png"
                  alt="VAssure Tax mark"
                  className="h-28 w-auto object-contain"
                />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Vishwanathan Karunakaran
                  </h2>
                  <p className="text-slate-600">Founder • Tax Consultant</p>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl bg-slate-50 p-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Office Address
                  </p>
                  <p className="mt-1 leading-7 text-slate-700">
                    2323/1 West 2nd Street, Pudukkottai - 622001
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 text-slate-700">+91 93845 49030</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Email
                  </p>
                  <p className="mt-1 break-all text-slate-700">
                    vishwanathanvtaxassure@gmail.com
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
                  What We Handle
                </p>
                <p className="mt-3 leading-7 text-slate-700">
                  Income Tax Filing, GST Registration and Returns, MCA works for companies and directors, LLP and designated partner compliance, PAN and TAN services, startup registration under DPIIT, and all major business compliance support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">
            About Us
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Trusted Support for Tax, Registration, and Compliance Needs
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            At VAssure Tax, we focus on making tax and compliance services more approachable, dependable, and efficient for individuals, entrepreneurs, startups, and established businesses.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-sm font-bold text-amber-700">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Complete Professional Services Under One Roof
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              We provide end-to-end support across tax filings, registrations, MCA compliance, startup documentation, and statutory services.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[1.75rem] border border-slate-200 bg-[#fffdf8] p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-xs font-bold tracking-wide text-amber-800 shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-gradient-to-r from-[#9a6b16] to-[#c58a1b] p-8 text-white shadow-[0_20px_60px_rgba(217,119,6,0.25)] md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-100">
              Get Started
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Need Help with Tax, GST, MCA, or Registration Work?
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-amber-50">
              Connect with VAssure Tax for dependable guidance and quick support through WhatsApp, call, or email.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-white/12 p-6 backdrop-blur-sm">
            <div className="space-y-4 text-base md:text-lg">
              <p>
                <span className="font-semibold">Call:</span> +91 93845 49030
              </p>
              <p>
                <span className="font-semibold">WhatsApp:</span> Same as contact number
              </p>
              <p>
                <span className="font-semibold">Email:</span> vishwanathanvtaxassure@gmail.com
              </p>
              <p>
                <span className="font-semibold">Visit:</span> 2323/1 West 2nd Street, Pudukkottai - 622001
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919384549030"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-3 font-semibold text-amber-700 transition hover:scale-[1.02]"
              >
                Chat on WhatsApp
              </a>
              <a
                href="mailto:vishwanathanvtaxassure@gmail.com"
                className="rounded-full border border-white/40 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/919384549030"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-amber-700 px-5 py-3 font-semibold text-white shadow-2xl transition hover:scale-[1.03] hover:bg-amber-800"
      >
        WhatsApp Booking
      </a>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 VAssure Tax. All rights reserved.</p>
          <p>Premium tax, GST, and compliance services for clients in Pudukkottai and beyond.</p>
        </div>
      </footer>
    </div>
  );
}