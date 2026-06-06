export default function Page() {
  const faqs = [
    {
      q: 'How does it work with Slack?',
      a: 'Connect your Slack workspace via OAuth. The bot sends daily prompts to your team at a scheduled time, collects responses, and delivers a clean summary to managers — no meeting required.'
    },
    {
      q: 'Can I customize the standup questions?',
      a: 'Yes. You can set custom questions per team, adjust delivery times per timezone, and choose which channels receive the daily digest.'
    },
    {
      q: 'What if a team member misses the prompt?',
      a: 'The bot sends a gentle reminder after a configurable window. Managers see who responded and who skipped, so nothing falls through the cracks.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Slack-Native · Async-First
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Kill the Daily Standup.<br />
          <span className="text-[#58a6ff]">Keep the Clarity.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Standup Eliminator sends automated daily prompts in Slack, collects async updates from your team, and delivers a crisp summary report — so managers stay informed without burning 30 minutes every morning.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $12/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <p className="mt-4 text-xs text-[#6e7681]">No credit card required · Cancel anytime · Works with any Slack workspace</p>
      </section>

      {/* How it works strip */}
      <section className="bg-[#161b22] border-y border-[#21262d] py-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { step: '1', title: 'Connect Slack', desc: 'One-click OAuth. The bot joins your channels in seconds.' },
            { step: '2', title: 'Team Updates', desc: 'Members answer async prompts on their own schedule.' },
            { step: '3', title: 'Manager Digest', desc: 'A clean summary lands in your DMs every morning.' }
          ].map(({ step, title, desc }) => (
            <div key={step}>
              <div className="w-9 h-9 rounded-full bg-[#58a6ff] text-[#0d1117] font-bold flex items-center justify-center mx-auto mb-3 text-sm">{step}</div>
              <h3 className="text-white font-semibold mb-1">{title}</h3>
              <p className="text-[#8b949e] text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] text-sm mb-8">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">per workspace · unlimited team members</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited team members',
              'Custom standup questions',
              'Per-timezone scheduling',
              'Daily manager digest',
              'Slack interactive components',
              'Response reminders',
              'CSV export'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started — $12/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">14-day free trial · No credit card needed</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Standup Eliminator · Built for remote teams
      </footer>
    </main>
  )
}
