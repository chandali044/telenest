import { motion } from "framer-motion";
import { Target, TrendingUp, Clock, Users } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Higher Revenue",
    description: "Our dispatchers consistently secure loads that increase your gross revenue by 15-25%.",
  },
  {
    icon: Clock,
    title: "Zero Downtime",
    description: "Pre-planned loads ensure your truck is always moving. No more waiting at truck stops.",
  },
  {
    icon: Target,
    title: "Dedicated Dispatcher",
    description: "A personal dispatcher who knows your lanes, preferences, and equipment inside out.",
  },
  {
    icon: Users,
    title: "No Forced Dispatch",
    description: "You choose what loads to take. We suggest, you decide. Full transparency, always.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-display text-sm tracking-widest uppercase">Why Telenest Trucking</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 mb-4">
            Why Carriers <span className="gradient-text">Trust Us</span>
          </h2>
          <div className="line-accent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 items-start"
            >
              <div className="w-12 h-12 shrink-0 rounded-lg border border-primary/30 flex items-center justify-center border-glow">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
