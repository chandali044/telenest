import { motion } from "framer-motion";
import { Truck, Route, DollarSign, FileText, Headphones, Shield } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Truck Dispatching",
    description: "Expert dispatchers finding the highest-paying loads for dry van, reefer, flatbed, and power-only trucks.",
  },
  {
    icon: Route,
    title: "Route Optimization",
    description: "Smart route planning to minimize deadhead miles and maximize your revenue per mile.",
  },
  {
    icon: DollarSign,
    title: "Rate Negotiation",
    description: "Aggressive rate negotiation with brokers and shippers to get you the best rates on every load.",
  },
  {
    icon: FileText,
    title: "Paperwork & Invoicing",
    description: "Complete back-office support including BOL management, invoicing, and document handling.",
  },
  {
    icon: Headphones,
    title: "24/7 Dispatch Support",
    description: "Round-the-clock support so your trucks never sit idle. We're always here when you need us.",
  },
  {
    icon: Shield,
    title: "Compliance Assistance",
    description: "Stay compliant with FMCSA regulations, ELD mandates, and insurance requirements.",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-display text-sm tracking-widest uppercase">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <div className="line-accent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-xl p-8 group hover:border-primary/40 transition-all duration-300 hover:border-glow"
            >
              <div className="w-14 h-14 rounded-lg gradient-primary flex items-center justify-center mb-5 group-hover:box-glow transition-shadow">
                <service.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
