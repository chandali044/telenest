import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-display text-sm tracking-widest uppercase">About Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6">
              Built by <span className="gradient-text">Truckers</span>, for Truckers
            </h2>
            <div className="line-accent mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6">
              Telenest Trucking LLC was founded with a single mission: to give owner-operators and small fleet owners the same advantages that large carriers enjoy. We understand the challenges of the trucking industry because we've lived them.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our team of experienced dispatchers leverages cutting-edge technology and deep industry relationships to find the most profitable loads on the best lanes. We treat every truck like it's our own.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "50M+", label: "Miles Dispatched" },
                { value: "99%", label: "Client Retention" },
                { value: "0%", label: "Hidden Fees" },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-lg p-4 text-center">
                  <div className="text-xl font-display font-bold text-primary text-glow">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 border-glow">
              <h3 className="font-display text-xl font-bold mb-6 text-foreground">Our Process</h3>
              {[
                { step: "01", title: "Sign Up", desc: "Quick onboarding — share your MC, equipment, and lane preferences." },
                { step: "02", title: "Get Matched", desc: "We find loads that match your truck type, preferred lanes, and rate expectations." },
                { step: "03", title: "Hit the Road", desc: "Accept the load, and we handle broker communication, paperwork, and tracking." },
                { step: "04", title: "Get Paid", desc: "Fast invoicing and follow-up so you get paid on time, every time." },
              ].map((item, i) => (
                <div key={item.step} className="flex gap-4 mb-6 last:mb-0">
                  <div className="w-10 h-10 shrink-0 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-display text-sm font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
