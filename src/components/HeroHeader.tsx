export default function HeroHeader() {
  return (
    <header className="w-full text-center pt-12 pb-8 px-4">
      <div className="max-w-xl mx-auto space-y-3">
        <span className="bg-cream inline-block uppercase tracking-widest text-xs font-semibold text-eucalyptus px-3.5 py-1.5 bg-peach-light rounded-full border border-terracotta/10">
          You're Invited
        </span>
        <br />
        {/* <span className="bg-cream inline-block tracking-widest bg-peach-light rounded-full border border-terracotta/10 px-3.5 py-1.5"> */}
        <h1 className="font-serif text-5xl sm:text-7xl font-normal text-charcoal tracking-tigh mb-6">
          Ibadah Syukur &<br /> Peringatan 60 Tahun Pernikahan
        </h1>
        {/* </span> */}
        {/* <p className="text-charcoal/80 text-base sm:text-xl italic font-serif">
          “Ia membuat segala sesuatu indah pada waktunya.”
          <br />
          Pengkhotbah 3:11a
        </p> */}
      </div>
    </header>
  )
}
