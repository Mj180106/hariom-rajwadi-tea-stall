import { MessageCircle, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingActions() {
  const whatsappNumber = "919601625187";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const instagramLink = "#"; // Placeholder as requested

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      <motion.a
        href={instagramLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-3.5 rounded-full shadow-lg text-white hover:shadow-xl transition-shadow flex items-center justify-center"
        aria-label="Instagram"
      >
        <Instagram size={24} />
      </motion.a>

      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#25D366] p-3.5 rounded-full shadow-lg text-white hover:shadow-xl transition-shadow flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
      </motion.a>
    </div>
  );
}
