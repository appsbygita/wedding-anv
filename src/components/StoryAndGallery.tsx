import Image from 'next/image'

export default function StoryAndGallery() {
  return (
    <section className="space-y-6">
      <div className="bg-cream rounded-3xl p-6 sm:p-10 border border-terracotta/10 text-center space-y-3 shadow-sm">
        <p className="font-sans text-charcoal/80 text-xl sm:text-xl max-w-xl mx-auto leading-normal italic">
          "Bersyukurlah kepada TUHAN, sebab Ia baik! Sesungguhnya untuk selama-lamanya kasih
          setia-Nya."
          <br />
          Mazmur 136:1
        </p>
        <div className="overflow-hidden rounded-3xl w-fit mx-auto mt-6">
          <Image src="/img/pic-blue.gif" alt="Jakub & Susana" width={500} height={500} />
        </div>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Dengan penuh sukacita dan ucapan syukur kepada Tuhan, kami,
          <br />
          JAKUB DAN SUSANA ZAKARIA
          <br />
          beserta seluruh keluarga
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          mengundang Bapak/Ibu/Sdr/i untuk hadir dalam ibadah syukur dan peringatan 60 tahun
          pernikahan Jakub & Susana.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          60 tahun yang lalu, kami memulai perjalanan hidup bersama. Sejak saat itu, begitu banyak
          cerita telah kami lalui. Ada tawa, air mata, tantangan, sukacita, dan begitu banyak
          pengalaman yang mewarnai perjalanan kami.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Hari ini, ketika menoleh ke belakang, hati kami dipenuhi satu ungkapan: Bersyukur,
          Bersyukur, dan Bersyukur.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Bersyukur atas kasih Tuhan yang selalu menyertai, atas kesetiaan yang memampukan kami
          melewati setiap musim kehidupan, atas keluarga yang telah Tuhan anugerahkan, dan atas
          setiap berkat yang boleh kami nikmati hingga hari ini.
        </p>
        <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          60 tahun pernikahan adalah anugerah yang sungguh luar biasa bagi kami. Dan kami ingin
          berbagi rasa syukur ini bersama orang-orang yang kami kasihi.
        </p>
      </div>
    </section>
  )
}
