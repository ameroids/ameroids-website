export const knowledgeBase = [
  {
    tags: ["hello", "hi", "hey", "greetings", "morning"],
    response: "Hello! I am Elara, the AI assistant for Ameroids Tech Studio (Ameroids). I've analyzed our entire database and I'm ready to help you with anything from our services and pricing to our Indore headquarters and technical expertise. What can I assist you with today?"
  },
  {
    tags: ["who are you", "what are you", "elara", "chatgpt", "ai", "bot", "ameroids"],
    response: "I am Elara, an advanced AI assistant built specifically for Ameroids Tech Studio (Ameroids). Ameroids is a modern technology studio based in Saifee Nagar, Indore, specializing in custom software development, web applications, and AI agent automation."
  },
  {
    tags: ["services", "what do you do", "offerings", "build", "create", "help"],
    response: "Ameroids Tech Studio is a full-cycle technology agency based in Indore, India. Our primary services include:\n\n1. Custom Software Development (ERP, CRM, School & Hospital Systems)\n2. Artificial Intelligence Integration & AI Agents (LLMs, Workflow Automations)\n3. High-Performance Web Development (Corporate, E-Commerce, SaaS Portals)\n4. Cloud Infrastructure & DevOps (AWS, GCP, Azure, 99.9% Uptime)\n5. UI/UX Design & 3D Interactive Experiences (WebGL, Three.js)\n\nWe engineer scalable digital solutions for startups and enterprises worldwide."
  },

  {
    tags: ["tech", "stack", "technology", "react", "node", "python", "javascript", "framework"],
    response: "We pride ourselves on using a cutting-edge, enterprise-grade tech stack:\n\n• Frontend: React, Next.js, Vue.js, TailwindCSS, Three.js (for 3D)\n• Backend: Node.js, Python (FastAPI/Django), Go\n• Database: PostgreSQL, MongoDB, Redis\n• Cloud/DevOps: AWS, Docker, Kubernetes, CI/CD pipelines\n\nWe choose the right tool for your specific architecture to ensure maximum performance."
  },
  {
    tags: ["contact", "email", "phone", "address", "location", "meet", "reach", "where", "indore", "saifee"],
    response: "We'd love to discuss your project! \n\n📍 Location: Saifee Nagar, Indore, Madhya Pradesh 452014, India\n🗺️ Google Maps: https://share.google/CKJUz6pH06YGSeGIb\n📧 Email: ameroidstechstudio@gmail.com\n📞 Phone/WhatsApp: +91-7223861653\n⏰ Hours: Monday - Saturday, 10:00 AM - 7:00 PM IST\n\nYou can also use the contact form at the bottom of our website to send us a direct message."
  },
  {
    tags: ["founder", "team", "ceo", "who owns", "about us"],
    response: "Ameroids Tech Studio was founded by a team of passionate engineers and AI specialists based in Indore. We are a tight-knit group of senior developers, AI researchers, and designers dedicated to building high-performance software and AI systems for businesses across India and globally."
  },
  {
    tags: ["process", "how it works", "workflow", "steps", "timeline"],
    response: "Our engineering process is highly structured:\n\n1. Discovery: We deeply analyze your business needs and technical constraints.\n2. Architecture: We design the database, API structure, and UI wireframes.\n3. Development: Agile sprints with weekly updates and live staging environments.\n4. QA & Testing: Rigorous security, load, and unit testing.\n5. Deployment & Scale: Launching on scalable cloud infrastructure with ongoing support."
  },
  {
    tags: ["ai", "artificial intelligence", "machine learning", "automation", "llm"],
    response: "We heavily integrate AI into modern businesses. We can build custom LLM wrappers, automate your customer support, implement intelligent data analytics, and build generative AI tools directly into your SaaS products."
  },
  {
    tags: ["seo", "marketing", "speed", "performance", "fast"],
    response: "Performance and SEO are baked into our architecture. We use server-side rendering (SSR), optimized asset delivery, and semantic HTML to ensure your site scores 95+ on Google Lighthouse, driving organic traffic and maximizing conversions."
  },
  {
    tags: ["projects", "portfolio", "past work", "experience", "delivered"],
    response: "We have delivered over 25+ successful custom software projects across various industries, including FinTech, E-Commerce, Healthcare, and SaaS. Our gallery section showcases some of our recent high-end UI/UX and 3D implementations."
  }
];

export const searchKnowledge = async (query) => {
  // Simulate "fetching large data" and processing time as requested
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1500));

  const normalizedQuery = query.toLowerCase().replace(/[^\w\s]/gi, '');
  const words = normalizedQuery.split(' ').filter(w => w.length > 2);
  
  let bestMatch = null;
  let highestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    
    for (const tag of entry.tags) {
      if (normalizedQuery.includes(tag)) {
        score += 5;
      }
      for (const word of words) {
        if (tag.includes(word)) {
          score += 2;
        }
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = entry;
    }
  }

  if (highestScore > 0 && bestMatch) {
    return bestMatch.response;
  }

  return "I'm still learning and couldn't find an exact answer to that in my database. For specific inquiries, please reach out to our human team directly at +91-7223861653 or email us at ameroidstechstudio@gmail.com. We'd love to help you out!";
};
