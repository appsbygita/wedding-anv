import Image from 'next/image'

export default function StoryAndGallery() {
  return (
    <section className="space-y-6">
      <div className="bg-cream rounded-3xl p-6 sm:p-10 border border-terracotta/10 text-center space-y-3 shadow-sm">
        <p className="font-serif text-charcoal/80 text-3xl sm:text-3xl max-w-xl mx-auto leading-tight">
          60 Tahun Bersama<br/> dalam Kasih dan Anugerah-Nya
        </p>
        <div className="overflow-hidden rounded-3xl w-fit mx-auto mt-6">
          <Image src="/img/pic-500.gif" alt="Jakub & Susana" width={500} height={500} />
        </div>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Enam puluh tahun yang lalu, kami memulai perjalanan hidup bersama. Sejak saat itu, begitu banyak cerita telah kami lalui. Ada tawa, air mata, tantangan, sukacita, dan begitu banyak pengalaman yang mewarnai perjalanan kami.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Hari ini, ketika menoleh ke belakang, hati kami dipenuhi satu ungkapan: Bersyukur, Bersyukur, dan Bersyukur. 
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Bersyukur atas kasih Tuhan yang selalu menyertai, atas kesetiaan yang memampukan kami melewati setiap musim kehidupan, atas keluarga yang telah Tuhan anugerahkan, dan atas setiap berkat yang boleh kami nikmati hingga hari ini.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Seperti tertulis dalam Mazmur 136:1:
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          <em>“Bersyukurlah kepada TUHAN, sebab Ia baik! Bahwasanya untuk selama-lamanya kasih setia-Nya.”</em>
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Enam puluh tahun pernikahan adalah anugerah yang sungguh luar biasa bagi kami. Dan kami ingin berbagi rasa syukur ini bersama orang-orang yang kami kasihi.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Dengan penuh sukacita, kami mengundang Bapak/Ibu/Sdr/i untuk hadir dalam ibadah syukur dan peringatan 60th pernikahan Jakub & Susana.
        </p>

      </div>

    </section>
  )
}
