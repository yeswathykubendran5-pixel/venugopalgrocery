import React from 'react'

const REVIEWS = [
  {
    name: 'M. Selvaraj',
    location: 'N. Pudupatti, Namakkal',
    rating: 5,
    date: '2 days ago',
    comment: 'Best grocery shop in N. Pudupatti! Ponni rice quality is super clean and toor dal is first grade. Very reasonable rates.'
  },
  {
    name: 'K. Priya Dharshini',
    location: 'Namakkal Town',
    rating: 5,
    date: '1 week ago',
    comment: 'Got all school stationery for my kids—long notebooks, drawing book and school bag at very good discount. Superb store!'
  },
  {
    name: 'S. Murugesan',
    location: 'Pudupatti Bazaar',
    rating: 5,
    date: '2 weeks ago',
    comment: 'WhatsApp-la grocery list anupinen, 30 minutes-la doorstep delivery pannitaanga. Honest bill and fresh cooking oil!'
  }
]

const AboutAndReviews: React.FC = () => {
  return (
    <div>
      {/* About Us Banner */}
      <section id="about" className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-green-50 via-white to-amber-50 rounded-3xl p-8 md:p-12 border border-green-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-primary/10 text-primary flex items-center justify-center text-5xl shrink-0 shadow-inner">
            🏪
          </div>
          <div className="flex-1">
            <span className="text-xs font-black uppercase tracking-widest text-primary bg-green-100/60 px-3 py-1 rounded-full">
              About Our Store
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-2">
              Serving N. Pudupatti, Namakkal with Trust & Quality
            </h2>
            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              <strong>Venugopal Groceries</strong> has been the favorite neighborhood store for families across N. Pudupatti and surrounding villages in Namakkal. We bring you farm-fresh rice, unadulterated dals, cold-pressed oils, authentic aromatic spices, everyday household personal care essentials alongside premier student notebooks and stationery materials.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200/60">
              <div>
                <p className="text-2xl font-black text-primary">100%</p>
                <p className="text-xs text-gray-500 font-semibold">Pure & Authentic</p>
              </div>
              <div>
                <p className="text-2xl font-black text-secondary">₹ Honest</p>
                <p className="text-xs text-gray-500 font-semibold">Wholesale Pricing</p>
              </div>
              <div>
                <p className="text-2xl font-black text-primary">⚡ Quick</p>
                <p className="text-xs text-gray-500 font-semibold">Local Home Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-white py-14 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-black uppercase tracking-widest text-secondary bg-amber-50 px-3 py-1 rounded-full">
              Happy Customer Feedback
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-2">
              What Our Neighbors in Namakkal Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, idx) => (
              <div key={idx} className="bg-gray-50/70 rounded-3xl p-6 border border-gray-100 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-amber-500 text-sm">{'★'.repeat(rev.rating)}</span>
                    <span className="text-[11px] text-gray-400 font-medium">{rev.date}</span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-700 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary text-white font-bold text-xs flex items-center justify-center">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-800">{rev.name}</h4>
                    <p className="text-[10px] text-gray-400">{rev.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutAndReviews
