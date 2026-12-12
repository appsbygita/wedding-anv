import Image from 'next/image'
export default function InvitingStatement() {
  return (
    <section className="space-y-6">
      <div className="bg-cream rounded-3xl p-6 sm:p-10 border border-terracotta/10 text-center space-y-3 shadow-sm">
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Kehadiran dan doa Bapak/Ibu/Saudara/i sangat berarti dan akan melengkapi sukacita kami.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Dengan kasih dan penuh syukur,
          <br />
          Jakub & Susana
          <br />
          beserta seluruh keluarga
        </p>
      </div>
    </section>
  )
}
