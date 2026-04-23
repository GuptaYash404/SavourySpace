export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-brown mb-4">Our Story</h1>
        <p className="text-brand-brown-light text-lg">A journey of spices, tradition, and culinary excellence.</p>
      </div>

      <div className="relative h-80 rounded-3xl overflow-hidden mb-12 shadow-xl">
        <img 
          src="/images/spices_hero.png" 
          alt="Spices" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-8">
          <h2 className="text-white text-2xl font-serif font-bold">The Heart of India, Served on a Plate.</h2>
        </div>
      </div>

      <div className="prose prose-lg mx-auto text-brand-brown leading-relaxed space-y-6">
        <p>
          Founded in the vibrant streets of Mumbai, SavorySpace began with a simple mission: to bring authentic, uncompromised Indian flavors to the modern palate. What started as a humble family kitchen has now blossomed into a beloved culinary destination.
        </p>
        <p>
          Our chefs travel across the subcontinent, from the fragrant spice markets of Kerala to the historic tandoors of Delhi, carefully sourcing the finest ingredients and time-honored recipes. Every dish we serve is a tribute to India's rich culinary heritage.
        </p>
        <div className="bg-orange-50 border-l-4 border-brand-orange p-6 rounded-r-xl my-8">
          <p className="font-serif italic text-xl text-brand-orange-dark">
            "Food is not just about sustenance; it is about storytelling. Every spice, every simmer, and every serving tells a story of tradition."
          </p>
        </div>
        <p>
          Today, SavorySpace is more than just a restaurant. It is a gathering place for those who appreciate the art of fine Indian dining, served in an atmosphere of unparalleled warmth and hospitality.
        </p>
      </div>
    </div>
  );
}
