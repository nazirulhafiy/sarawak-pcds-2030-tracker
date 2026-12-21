import { ECONOMIC_SECTOR_IDS, SECTORS } from "./trackerData.js";
import { localizeSectors } from "./localization.js";

const updateDefinitions = [
  {
    date: "2026-12-21",
    projectName: "Baleh Hydroelectric Project",
    description: {
      en: "POWERCHINA reported that first-phase face-slab concrete for the Baleh dam was completed on 3 December 2026. Two later face-slab phases remain. Reservoir impoundment from September 2027 and later generation milestones stay open.",
      ms: "POWERCHINA melaporkan penuangan konkrit panel muka empangan Baleh fasa pertama siap pada 3 Disember 2026. Dua fasa panel muka kemudian kekal. Penakungan takungan dari September 2027 dan pencapaian penjanaan kemudian kekal terbuka.",
    },
    sourceUrl: "https://www.powerchina.cn/zxzx/jcdt/art/2026/art_e3a15ccd33f04e269c182b7bef5c0bfc.html",
  },
  {
    date: "2026-12-21",
    projectName: "Sarawak Artificial Intelligence Centre (SAIC)",
    description: {
      en: "SAIC reported that it signed a Memorandum of Agreement with JKR Sarawak during HPTN 2026. The first named project is TecEyes. The signing day is not stated. HPTN ran on 1 and 2 December 2026, so the milestone uses December 2026. Publication of the Sarawak AI Blueprint stays open.",
      ms: "SAIC melaporkan ia menandatangani Memorandum Perjanjian dengan JKR Sarawak semasa HPTN 2026. Projek pertama yang dinamakan ialah TecEyes. Hari tandatangan tidak dinyatakan. HPTN berlangsung pada 1 dan 2 Disember 2026, jadi pencapaian menggunakan Disember 2026. Penerbitan Pelan Induk AI Sarawak kekal terbuka.",
    },
    sourceUrl: "https://saic.com.my/research-updates/sarawak-artificial-intelligence-centre-saic-memorandum-of-agreement-moa-with-the",
  },
  {
    date: "2026-12-21",
    projectName: "SMD Semiconductor — GaN Chip Development",
    description: {
      en: "The Star quoted SMD Semiconductor that keteq.GaN has been demonstrated in a power-conversion prototype since its 5 October unveiling, and that an initial Linyang order for technical evaluation, design-in and qualification has been received, targeting 2027 integration. Event dates were not published. Global IP registration and commercialisation stay open.",
      ms: "The Star memetik SMD Semiconductor bahawa keteq.GaN telah ditunjukkan dalam prototaip penukaran kuasa sejak pelancaran 5 Oktober, dan pesanan awal Linyang bagi penilaian teknikal, reka bentuk dan kelayakan telah diterima, dengan sasaran integrasi 2027. Tarikh peristiwa tidak diterbitkan. Pendaftaran harta intelek global dan pengkomersialan kekal terbuka.",
    },
    sourceUrl: "https://www.thestar.com.my/news/nation/2026/12/19/powering-a-smarter-future",
  },
  {
    date: "2026-12-21",
    projectName: "AirBorneo (formerly MASwings)",
    description: {
      en: "AirBorneo was added as a live card after its 1 January 2026 takeover of MASwings, Kuching–Kuala Lumpur, Singapore and Jakarta jet launches, and planned 2027 fleet modernisation with eight ATR 72-600 aircraft. The Star and Malay Mail record the Kuching to Singapore inaugural flight on 22 July 2026. That Singapore jet launch is now a dated milestone. Fleet modernisation stays open.",
      ms: "AirBorneo ditambah sebagai kad langsung selepas pengambilalihan MASwings pada 1 Januari 2026, pelancaran jet Kuching–Kuala Lumpur, Singapura dan Jakarta, serta pemodenan armada 2027 yang dirancang dengan lapan pesawat ATR 72-600. The Star dan Malay Mail merekodkan penerbangan sulung Kuching ke Singapura pada 22 Julai 2026. Pelancaran jet Singapura itu kini ialah pencapaian bertarikh. Pemodenan armada kekal terbuka.",
    },
    sourceUrl: "https://www.thestar.com.my/business/business-news/2026/07/23/airborneo-sees-strong-demand-for-its-first-international-route-from-kuching-to-singapore",
  },
  {
    date: "2026-12-21",
    projectName: "Sarawak Water Supply Grid Programme for Stressed Areas",
    description: {
      en: "The Sarawak Water Supply Grid Programme for Stressed Areas was added as a live card, with approximately RM4 billion overall investment, more than 99 percent urban and 72 percent rural coverage, and RM3.231 billion spent by September 2026.",
      ms: "Program Grid Bekalan Air Sarawak untuk Kawasan Tertekan ditambah sebagai kad langsung, dengan pelaburan keseluruhan kira-kira RM4 bilion, liputan bandar melebihi 99 peratus dan luar bandar 72 peratus, serta RM3.231 bilion dibelanjakan menjelang September 2026.",
    },
    sourceUrl: "https://dayakdaily.com/sarawaks-rm4-bln-water-grid-achieves-over-99pct-urban-coverage-72pct-rural/",
  },
  {
    date: "2026-12-21",
    projectName: "Lingga-Banting Paddy Granary Irrigation and Drainage Infrastructure Development Project",
    description: {
      en: "Lingga-Banting Paddy Granary was added as a live card. The 12.7 km farm road was 70.73 percent complete when the original contract was terminated, a new consultant is due in early 2027, and construction is expected to resume in 2028.",
      ms: "Jelapang Padi Lingga-Banting ditambah sebagai kad langsung. Jalan ladang 12.7 km telah siap 70.73 peratus apabila kontrak asal ditamatkan, perunding baharu dijangka pada awal 2027, dan pembinaan dijangka disambung semula pada 2028.",
    },
    sourceUrl: "https://www.sarawaktribune.com/lingga-banting-paddy-project-construction-to-resume-in-2028/",
  },
  {
    date: "2026-12-14",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "Sarawak Tribune and DayakDaily reported the first ART unit began dedicated-guideway testing on 10 December 2026. Borneo Post and DayakDaily reported trial operations on the Rembus–Summer Mall route from 11 December 2026, with public operations targeted for March or April 2027. The open Rembus hydrogen plant relocation stays incomplete.",
      ms: "Sarawak Tribune dan DayakDaily melaporkan unit ART pertama memulakan ujian di landasan khas pada 10 Disember 2026. Borneo Post dan DayakDaily melaporkan operasi percubaan di laluan Rembus–Summer Mall bermula 11 Disember 2026, dengan operasi awam disasarkan Mac atau April 2027. Pemindahan loji hidrogen Rembus yang terbuka kekal belum selesai.",
    },
    sourceUrl: "https://www.theborneopost.com/2026/12/11/art-public-operation-to-start-by-april-in-samarahan/",
  },
  {
    date: "2026-12-14",
    projectName: "Green Hydrogen Economy — H2ornbill & H2biscus",
    description: {
      en: "The Edge, citing Bloomberg, reported that Sumitomo announced cancellation of H2ornbill after missing a Japanese subsidy. Borneo Post quoted the Premier saying the Japan hydrogen collaboration is deferred, not cancelled. Open plan, FID, construction and production milestones stay incomplete; the USD4.2 billion package figure is unchanged.",
      ms: "The Edge, merujuk Bloomberg, melaporkan Sumitomo mengumumkan pembatalan H2ornbill selepas gagal mendapat subsidi Jepun. Borneo Post memetik Premier bahawa kerjasama hidrogen Jepun ditangguhkan, bukan dibatalkan. Pencapaian terbuka bagi pelan, FID, pembinaan dan pengeluaran kekal belum selesai; angka pakej USD4.2 bilion tidak berubah.",
    },
    sourceUrl: "https://theedgemalaysia.com/node/828836",
  },
  {
    date: "2026-12-14",
    projectName: "Kota Petra Green Technology Park",
    description: {
      en: "The Star reported a conditional Phase 1 solar land sublease agreement on 2 September 2026. A KLSE Screener company announcement shows shareholders approved the sublease at an EGM on 19 November 2026. Phase 1 site clearing, commercial operations and the Sungai Serai bridge stay open.",
      ms: "The Star melaporkan perjanjian pajakan tanah solar Fasa 1 bersyarat pada 2 September 2026. Pengumuman syarikat di KLSE Screener menunjukkan pemegang saham meluluskan pajakan itu di EGM pada 19 November 2026. Pembersihan tapak Fasa 1, operasi komersial dan jambatan Sungai Serai kekal terbuka.",
    },
    sourceUrl: "https://www.thestar.com.my/business/business-news/2026/09/02/zecon-proposes-to-sublease-land-for-rm5436mil-in-related-party-deal",
  },
  {
    date: "2026-12-14",
    projectName: "Sarawak Cancer Centre",
    description: {
      en: "Borneo Post reported that Budget 2027 allocated RM20 million for Sarawak Cancer Centre implementation. The design-and-build tender remains live, with SST still targeted for Q1 2027 and completion in 2032.",
      ms: "Borneo Post melaporkan Belanjawan 2027 memperuntukkan RM20 juta untuk pelaksanaan Pusat Kanser Sarawak. Tender reka dan bina kekal dibuka, dengan SST masih disasarkan S1 2027 dan penyiapan pada 2032.",
    },
    sourceUrl: "https://www.theborneopost.com/2026/10/12/2027-sarawak-budget-rm20-mln-allocated-for-rm1-5-bln-sarawak-cancer-centre",
  },
  {
    date: "2026-12-14",
    projectName: "Yayasan Sarawak International Secondary Schools Expansion",
    description: {
      en: "Sarawak Tribune reported that Budget 2027 allocated RM38 million for the Bintulu and Miri YSISS campuses. Completion of those campuses in 2027 and the sixth campus remain open.",
      ms: "Sarawak Tribune melaporkan Belanjawan 2027 memperuntukkan RM38 juta untuk kampus YSISS Bintulu dan Miri. Penyiapan kampus tersebut pada 2027 dan kampus keenam kekal terbuka.",
    },
    sourceUrl: "https://www.sarawaktribune.com/two-new-international-school-campuses-in-the-pipeline-for-bintulu-miri",
  },
  {
    date: "2026-12-14",
    projectName: "SCORE — Sarawak Corridor of Renewable Energy",
    description: {
      en: "DayakDaily reported that as of September 2026 the MMMLL road Package 1 had reached 39.93 percent and Package 2 32.56 percent. The 2030 MMMLL completion target and the open URDA, HDA and NRDA rural-infrastructure outcome stay incomplete.",
      ms: "DayakDaily melaporkan setakat September 2026 jalan MMMLL Pakej 1 mencapai 39.93 peratus dan Pakej 2 32.56 peratus. Sasaran penyiapan MMMLL 2030 serta hasil infrastruktur luar bandar URDA, HDA dan NRDA yang terbuka kekal belum selesai.",
    },
    sourceUrl: "https://dayakdaily.com/rm3-8-bln-miri-marudi-mulu-long-panai-long-lama-road-project-ahead-of-schedule-both-packages-exceed-30-pct",
  },
  {
    date: "2026-12-14",
    projectName: "Bintulu-Samalaju Gas Pipeline",
    description: {
      en: "The Edge and Borneo Post reported that PETROS signed a gas sales agreement with Press Metal Bintulu around 9 December 2026, a second Samalaju industrial customer after the November OCI TerraSus agreement. Physical Samalaju Industrial Zone gas supply stays open for 2026.",
      ms: "The Edge dan Borneo Post melaporkan PETROS menandatangani perjanjian jualan gas dengan Press Metal Bintulu sekitar 9 Disember 2026, pelanggan industri Samalaju kedua selepas perjanjian OCI TerraSus pada November. Bekalan gas fizikal Zon Perindustrian Samalaju kekal terbuka untuk 2026.",
    },
    sourceUrl: "https://theedgemalaysia.com/node/829116",
  },
  {
    date: "2026-12-07",
    projectName: "Coastal Road Network and Second Trunk Road (CSTR)",
    description: {
      en: "DayakDaily, citing a Sarawak JKR press release, reported that Batang Saribas 2 Bridge opened to the public on 6 December 2026 after a soft launch by Deputy Premier Douglas Uggah. The bridge is Package A4 under the Second Trunk Road. Open Limbang, Rambungan, Samarahan 2 and Lingga milestones stay incomplete.",
      ms: "DayakDaily, merujuk kenyataan media JKR Sarawak, melaporkan Jambatan Batang Saribas 2 dibuka kepada orang awam pada 6 Disember 2026 selepas pelancaran lembut oleh Timbalan Premier Douglas Uggah. Jambatan itu ialah Pakej A4 di bawah Jalan Utama Kedua. Pencapaian terbuka Limbang, Rambungan, Samarahan 2 dan Lingga kekal belum selesai.",
    },
    sourceUrl: "https://dayakdaily.com/rm385-million-batang-saribas-2-bridge-opens-to-public/",
  },
  {
    date: "2026-12-07",
    projectName: "New Kuching International Airport",
    description: {
      en: "Free Malaysia Today reported that GPS information chief Abdul Karim Rahman Hamzah said land acquisition for the proposed new Sarawak international airport at Tanjung Embang has been gazetted, with compensation payments expected to begin next year. Federal ADR approval and the open 2027 physical-construction year stay unresolved.",
      ms: "Free Malaysia Today melaporkan ketua penerangan GPS Abdul Karim Rahman Hamzah berkata pengambilan tanah bagi cadangan lapangan terbang antarabangsa baharu Sarawak di Tanjung Embang telah diwartakan, dengan bayaran pampasan dijangka bermula tahun hadapan. Kelulusan ADR persekutuan dan tahun pembinaan fizikal terbuka 2027 kekal belum diselesaikan.",
    },
    sourceUrl: "https://www.freemalaysiatoday.com/category/nation/2026/12/06/land-acquisition-for-new-sarawak-airport-to-begin-next-year",
  },
  {
    date: "2026-11-30",
    projectName: "One-Stop Early Intervention Centre (OSEIC) Miri",
    description: {
      en: "Utusan Borneo and Borneo Post reported the soft opening of OSEIC Miri on 24 November 2026, with capacity for 107 children and 102 already registered. The operations milestone is marked complete and the card status moves to Completed.",
      ms: "Utusan Borneo dan Borneo Post melaporkan pembukaan awal OSEIC Miri pada 24 November 2026, dengan kapasiti 107 kanak-kanak dan 102 sudah berdaftar. Pencapaian operasi ditandai selesai dan status kad beralih kepada Selesai.",
    },
    sourceUrl: "https://www.utusanborneo.com.my/2026/11/24/perkhidmatan-intervensi-awal-untuk-kanak-kanak-berkeperluan-khas-diperluas-fatimah",
  },
  {
    date: "2026-11-30",
    projectName: "Sarawak Artificial Intelligence Centre (SAIC)",
    description: {
      en: "IBM ASEAN and Borneo Post reported that SAIC and IBM signed a memorandum of understanding on 6 October 2026 to establish the Sarawak Quantum Safe Centre. The AI Blueprint publication milestone stays open. The centre is not treated as launched.",
      ms: "IBM ASEAN dan Borneo Post melaporkan SAIC dan IBM menandatangani memorandum persefahaman pada 6 Oktober 2026 untuk menubuhkan Sarawak Quantum Safe Centre. Pencapaian penerbitan Pelan Induk AI kekal terbuka. Pusat itu tidak dianggap telah dilancarkan.",
    },
    sourceUrl: "https://asean.newsroom.ibm.com/Sarawak-AI-Centre-and-IBM-to-Establish-Quantum-Safe-Centre",
  },
  {
    date: "2026-11-30",
    projectName: "Tanjung Embang Deep-Sea Port",
    description: {
      en: "DayakDaily reported that the Sarawak Planning Authority approved the Tanjung Embang Special Area Plan on 26 August 2026, covering the deep-sea port within the aerotropolis. Physical works in 2027 and operations in 2032 stay open. The Oct 21 coordinating task force stays on the Kuching Low-Carbon Hub card.",
      ms: "DayakDaily melaporkan Pihak Berkuasa Perancang Sarawak meluluskan Rancangan Kawasan Khas Tanjung Embang pada 26 Ogos 2026, merangkumi pelabuhan laut dalam dalam aerotropolis. Kerja fizikal 2027 dan operasi 2032 kekal terbuka. Pasukan petugas 21 Oktober kekal pada kad Kuching Low-Carbon Hub.",
    },
    sourceUrl: "https://dayakdaily.com/tanjung-embang-the-aerotropolis-that-could-redraw-sarawaks-economic-geography/",
  },
  {
    date: "2026-11-30",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "Malay Mail and DayakDaily reported Premier statements targeting ART pilot service on the Rembus–Northbank route by end-December or early January. The open fourth-quarter 2026 pilot milestone stays incomplete.",
      ms: "Malay Mail dan DayakDaily melaporkan kenyataan Premier yang menyasarkan perkhidmatan rintis ART di laluan Rembus–Northbank menjelang hujung Disember atau awal Januari. Pencapaian rintis terbuka suku keempat 2026 kekal belum selesai.",
    },
    sourceUrl: "https://dayakdaily.com/hydrogen-powered-art-service-between-samarahan-kuching-expected-by-early-january-says-premier/",
  },
  {
    date: "2026-11-23",
    projectName: "Miri Port Kuala Baram Capital Dredging",
    description: {
      en: "DredgingToday and Baird Maritime report that Miri Port Authority now expects the Kuala Baram dredging project to finish in early 2027. The open completion milestone moves from the fourth quarter of 2026 to the first quarter of 2027.",
      ms: "DredgingToday dan Baird Maritime melaporkan Pihak Berkuasa Pelabuhan Miri kini menjangka projek pengorekan Kuala Baram siap pada awal 2027. Pencapaian penyiapan terbuka beralih daripada suku keempat 2026 kepada suku pertama 2027.",
    },
    sourceUrl: "https://www.dredgingtoday.com/2026/11/20/miri-port-strengthens-operational-readiness-dredging-nears-end",
  },
  {
    date: "2026-11-23",
    projectName: "Coastal Road Network and Second Trunk Road (CSTR)",
    description: {
      en: "Bernama and Borneo Post reported that the Premier officially opened Sejingkat Bridge on 20 November 2026. The card already records the 5 October 2026 public opening. Open Limbang, Saribas 2, Rambungan, Samarahan 2 and Lingga milestones stay incomplete.",
      ms: "Bernama dan Borneo Post melaporkan Premier merasmikan Jambatan Sejingkat pada 20 November 2026. Kad sudah merekodkan pembukaan kepada orang awam pada 5 Oktober 2026. Pencapaian terbuka Limbang, Saribas 2, Rambungan, Samarahan 2 dan Lingga kekal belum selesai.",
    },
    sourceUrl: "https://www.bernama.com/en/news.php?id=2637321",
  },
  {
    date: "2026-11-16",
    projectName: "Bintulu-Samalaju Gas Pipeline",
    description: {
      en: "Borneo Post reported that PETROS and OCI TerraSus signed a gas sales agreement on 11 November 2026, naming OCI TerraSus as the first Samalaju Industrial Park industrial customer. Physical gas supply to the industrial zone stays open for end-2026.",
      ms: "Borneo Post melaporkan PETROS dan OCI TerraSus menandatangani perjanjian jualan gas pada 11 November 2026, menamakan OCI TerraSus sebagai pelanggan industri pertama Taman Perindustrian Samalaju. Bekalan gas fizikal ke zon perindustrian kekal terbuka untuk hujung 2026.",
    },
    sourceUrl: "https://www.theborneopost.com/2026/11/12/oci-terrasus-inks-gas-sales-partnership-with-petros/",
  },
  {
    date: "2026-11-16",
    projectName: "Community Social Support Centre (CSSC) Network",
    description: {
      en: "Utusan Borneo and Borneo Post reported that the completed Bintulu TTG, which also functions as CSSC, is expected to begin operations in the first quarter of 2027. The open Bintulu operations date moves from the fourth quarter of 2026. Additional divisional centres stay open.",
      ms: "Utusan Borneo dan Borneo Post melaporkan TTG Bintulu yang juga berfungsi sebagai CSSC telah siap dan dijangka mula beroperasi pada suku pertama 2027. Tarikh operasi terbuka Bintulu beralih daripada suku keempat 2026. Pusat bahagian tambahan kekal terbuka.",
    },
    sourceUrl: "https://www.utusanborneo.com.my/2026/11/11/ttg-di-bintulu-miri-siap-dibina-dijangka-beroperasi-suku-pertama-2027",
  },
  {
    date: "2026-11-16",
    projectName: "Miri Port Kuala Baram Capital Dredging",
    description: {
      en: "UKAS reported Miri Port Authority's expectation that Sungai Baram deepening finishes by the end of 2026, subject to weather. The open fourth-quarter 2026 completion milestone stays incomplete.",
      ms: "UKAS melaporkan jangkaan Pihak Berkuasa Pelabuhan Miri bahawa pendalaman Sungai Baram siap menjelang hujung 2026, tertakluk kepada cuaca. Pencapaian penyiapan terbuka suku keempat 2026 kekal belum selesai.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/52864",
  },
  {
    date: "2026-11-14",
    projectName: "Coastal Road Network and Second Trunk Road (CSTR)",
    description: {
      en: "CSTR milestones use a single 'opens to public' wording for the 16 verified CRN/STR bridges. Numbered bridges follow the official '{Name} {N} Bridge' form (e.g. Batang Saribas 1 Bridge). Pending dates for Limbang, Saribas 2, Rambungan and Samarahan 2 are sourced target or completion dates to replace with announced openings when known. Sungai Lingga is undated last; Sejingkat package wording removed from the summary.",
      ms: "Pencapaian CSTR menggunakan teks seragam 'dibuka kepada orang awam' bagi 16 jambatan CRN/STR yang disahkan. Jambatan bernombor mengikut bentuk rasmi '{Nama} {N} Bridge' (contoh: Batang Saribas 1 Bridge / Jambatan Batang Saribas 1). Tarikh terbuka Limbang, Saribas 2, Rambungan dan Samarahan 2 ialah sasaran atau penyiapan daripada sumber, diganti dengan tarikh pembukaan rasmi apabila diketahui. Sungai Lingga tanpa tarikh di akhir; rujukan pakej Sejingkat digugurkan daripada ringkasan.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/51425",
  },
  {
    date: "2026-11-09",
    projectName: "Sarawak-Singapore Electricity Interconnection",
    description: {
      en: "Deputy Minister Hazland said technical and power purchase agreements for the undersea Singapore link have been signed. Indonesian government approval for the cable route stays open. The 2032-2035 export window stays open.",
      ms: "Timbalan Menteri Hazland berkata perjanjian teknikal dan belian kuasa bagi sambungan bawah laut Singapura telah ditandatangani. Kelulusan kerajaan Indonesia bagi laluan kabel kekal terbuka. Tingkap eksport 2032-2035 kekal terbuka.",
    },
    sourceUrl: "https://themalaysianreserve.com/2026/11/04/sarawak-singapore-power-link-awaits-indonesias-nod-despite-signed-agreements/",
  },
  {
    date: "2026-11-09",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "UKAS and DayakDaily reported that LCDA leased 143 hectares in Meradong to Onemas Agriculture for hybrid paddy on 13 October 2026. Statewide farmer clustering stays open. Phase 1 from 2027 and the 2030 output target stay open.",
      ms: "UKAS dan DayakDaily melaporkan LCDA memajak 143 hektar di Meradong kepada Onemas Agriculture untuk padi hibrid pada 13 Oktober 2026. Pengelompokan petani seluruh negeri kekal terbuka. Fasa 1 dari 2027 dan sasaran pengeluaran 2030 kekal terbuka.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/50672",
  },
  {
    date: "2026-11-09",
    projectName: "Pan Borneo Highway Sarawak Phase 1",
    description: {
      en: "DanaInfra's project page now states Phase 1 at 99.98 percent as of 30 September 2026 with ten packages complete. The open Work Package 11 full-completion date stays 31 December 2028 from the Auditor General report.",
      ms: "Halaman projek DanaInfra kini menyatakan Fasa 1 pada 99.98 peratus setakat 30 September 2026 dengan sepuluh pakej siap. Tarikh penyiapan penuh terbuka Pakej Kerja 11 kekal 31 Disember 2028 daripada laporan Ketua Audit Negara.",
    },
    sourceUrl: "https://www.danainfra.com.my/index.php/pan-borneo-sarawak-project",
  },
  {
    date: "2026-11-02",
    projectName: "Coastal Road Network and Second Trunk Road (CSTR)",
    description: {
      en: "Batang Paloh Bridge opened to traffic on 30 October 2026 and Batang Lupar 2 opened on 31 October 2026. Batang Saribas 2 is targeted to open on 5 December 2026. Sejingkat Bridge contractual completion and Rambungan Bridge stay open.",
      ms: "Jambatan Batang Paloh dibuka kepada lalu lintas pada 30 Oktober 2026 dan Batang Lupar 2 dibuka pada 31 Oktober 2026. Batang Saribas 2 disasarkan dibuka pada 5 Disember 2026. Penyiapan kontrak Jambatan Sejingkat dan Jambatan Rambungan kekal terbuka.",
    },
    sourceUrl: "https://dayakdaily.com/rm298-98-mln-batang-paloh-bridge-opens-links-mukah-to-tanjung-manis/",
  },
  {
    date: "2026-11-02",
    projectName: "One-Stop Early Intervention Centre (OSEIC) Miri",
    description: {
      en: "Deputy Minister Rosey Yunus said OSEIC Miri is scheduled to begin operations in November 2026. The open operations milestone was revised from 2027 and stays incomplete until opening is confirmed.",
      ms: "Timbalan Menteri Rosey Yunus berkata OSEIC Miri dijadualkan mula beroperasi pada November 2026. Pencapaian operasi terbuka disemak daripada 2027 dan kekal belum selesai sehingga pembukaan disahkan.",
    },
    sourceUrl: "https://dayakdaily.com/swak-to-expand-early-intervention-services-for-miri-children-with-special-needs-this-month/",
  },
  {
    date: "2026-11-02",
    projectName: "Bau Gold Project",
    description: {
      en: "Besra's September 2026 quarterly reported a preferred three-year investigation and study programme for the Jugan lease. Final mining lease conditions remain open. Status stays Planning.",
      ms: "Laporan suku tahun September 2026 Besra melaporkan program penyiasatan dan kajian tiga tahun pilihan bagi pajakan Jugan. Syarat pajakan perlombongan muktamad kekal terbuka. Status kekal Merancang.",
    },
    sourceUrl: "https://www.besra.com/september-2026-quarterly-activities-appendix-5b-cash-flow-report/",
  },
  {
    date: "2026-11-02",
    projectName: "Sarawak-Sabah Link Road",
    description: {
      en: "UKAS reported SSLR Phase 1 at 78.07 percent and Phase 2 at 23.38 percent as of 21 October 2026. The open Phase 2 completion target moves to 2030. Phase 1 completion in March 2027 stays open. The displayed value stays RM7.6 billion for Phase 2 only.",
      ms: "UKAS melaporkan SSLR Fasa 1 pada 78.07 peratus dan Fasa 2 pada 23.38 peratus setakat 21 Oktober 2026. Sasaran penyiapan terbuka Fasa 2 beralih kepada 2030. Penyiapan Fasa 1 pada Mac 2027 kekal terbuka. Nilai paparan kekal RM7.6 bilion bagi Fasa 2 sahaja.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/51420",
  },
  {
    date: "2026-11-02",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "Budget 2027 allocated RM20.47 million for paddy expansion. The open 2027 milestone now names Phase 1 across seven areas covering about 2,000 hectares. Farmer clustering and the 2030 output target stay open.",
      ms: "Belanjawan 2027 memperuntukkan RM20.47 juta bagi perluasan padi. Pencapaian terbuka 2027 kini menamakan Fasa 1 merentasi tujuh kawasan meliputi kira-kira 2,000 hektar. Pengelompokan petani dan sasaran pengeluaran 2030 kekal terbuka.",
    },
    sourceUrl: "https://suarasarawak.my/belanjawan-sarawak-2027-rm20-47-juta-perkukuh-pengeluaran-padi/",
  },
  {
    date: "2026-10-26",
    projectName: "SMD Semiconductor — GaN Chip Development",
    description: {
      en: "SMD Semiconductor said Linyang keteq.GaN chip integration is planned to begin in 2027. Global IP registration and commercialisation remain open. The value stays Not disclosed.",
      ms: "SMD Semiconductor berkata integrasi cip keteq.GaN Linyang dirancang bermula pada 2027. Pendaftaran harta intelek global dan pengkomersialan kekal terbuka. Nilai kekal Tidak didedahkan.",
    },
    sourceUrl: "https://smdsemiconductor.com/smd-to-begin-keteq-gan-chip-integration-with-linyang-in-2027",
  },
  {
    date: "2026-10-26",
    projectName: "Sarawak-Singapore Electricity Interconnection",
    description: {
      en: "The Edge Malaysia reported that the Singapore interconnection is in a submarine cable survey study. Remaining licences, commercial close, and the 2032-2035 export window stay open.",
      ms: "The Edge Malaysia melaporkan sambungan Singapura sedang dalam kajian tinjauan kabel bawah laut. Lesen berbaki, penutupan komersial, dan tingkap eksport 2032-2035 kekal terbuka.",
    },
    sourceUrl: "https://theedgemalaysia.com/node/822339",
  },
  {
    date: "2026-10-26",
    projectName: "Miri Combined Cycle Gas Turbine (CCGT) Power Plant",
    description: {
      en: "The Edge Malaysia reported Q4 2027 completion for the Miri CCGT plant, refining the open completion date. The displayed value stays RM2 billion; UKAS RM2.5 billion remains held for manual review.",
      ms: "The Edge Malaysia melaporkan penyiapan S4 2027 bagi loji CCGT Miri, memperhalusi tarikh penyiapan terbuka. Nilai paparan kekal RM2 bilion; RM2.5 bilion UKAS kekal ditahan untuk semakan manual.",
    },
    sourceUrl: "https://theedgemalaysia.com/node/822339",
  },
  {
    date: "2026-10-21",
    projectName: "Kuching Low-Carbon Hub",
    description: {
      en: "UKAS reported that a Tanjung Embang coordinating task force was established. Physical development is targeted to begin in early 2027 through PPP, and Samajaya 2 High Tech Park readiness for investors in 2028 is open. The hub-wide value stays Not disclosed.",
      ms: "UKAS melaporkan pasukan petugas penyelarasan Tanjung Embang ditubuhkan. Pembangunan fizikal disasarkan bermula pada awal 2027 melalui PPP, dan kesediaan Taman Teknologi Tinggi Samajaya 2 untuk pelabur pada 2028 kekal terbuka. Nilai seluruh hab kekal Tidak didedahkan.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/51455",
  },
  {
    date: "2026-10-20",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "DayakDaily reported that 10 paddy projects covering 3,460 hectares are under implementation. Phased project completion from 2027 is open. Farmer clustering and the 2030 output target stay open.",
      ms: "DayakDaily melaporkan 10 projek padi merangkumi 3,460 hektar sedang dilaksanakan. Penyiapan projek secara berperingkat dari 2027 kekal terbuka. Pengelompokan petani dan sasaran pengeluaran 2030 kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/only-11-pct-of-swaks-9900-ha-paddy-schemes-cultivated-rm2-5-bln-needed-for-revival/",
  },
  {
    date: "2026-10-20",
    projectName: "Lubok Punggor AgriHub and Mid Sadong 1 Irrigation Project",
    description: {
      en: "The open AgriHub and irrigation completion date is set to 2027 from the same DayakDaily paddy-schemes report. The completion milestone stays open.",
      ms: "Tarikh penyiapan terbuka AgriHub dan pengairan ditetapkan kepada 2027 daripada laporan skim padi DayakDaily yang sama. Pencapaian penyiapan kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/only-11-pct-of-swaks-9900-ha-paddy-schemes-cultivated-rm2-5-bln-needed-for-revival/",
  },
  {
    date: "2026-10-20",
    projectName: "Selangau Pig Farming Area",
    description: {
      en: "Borneo Post reported that Selangau Pig Farming Area operations are targeted for 2027. Basic site infrastructure in 2028 stays open. The displayed value stays RM300 million; a 20 October Borneo Post RM200 million figure is held for manual review.",
      ms: "Borneo Post melaporkan operasi Kawasan Penternakan Babi Selangau disasarkan pada 2027. Infrastruktur asas tapak pada 2028 kekal terbuka. Nilai paparan kekal RM300 juta; angka RM200 juta Borneo Post 20 Oktober ditahan untuk semakan manual.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/10/20/dr-rundi-selangau-pig-farming-area-to-begin-operations-in-2027/",
  },
  {
    date: "2026-10-20",
    projectName: "Sarawak Cancer Centre",
    description: {
      en: "DayakDaily reported that DUS confirmed the design-and-build tender is still live, with Surat Setuju Terima (SST) targeted for Q1 2027 and completion in 2032. The displayed value stays RM1.52 billion.",
      ms: "DayakDaily melaporkan DUS mengesahkan tender reka dan bina masih dibuka, dengan Surat Setuju Terima (SST) disasarkan pada S1 2027 dan penyiapan pada 2032. Nilai paparan kekal RM1.52 bilion.",
    },
    sourceUrl:
      "https://dayakdaily.com/rm1-5-bln-sarawak-cancer-centre-targets-2032-completion-with-310-beds/",
  },
  {
    date: "2026-10-20",
    projectName: "New Kuching International Airport",
    description: {
      en: "Borneo Post reported that the Airport Development Request was submitted to the federal Ministry of Transport on 26 May 2026. Federal approval and 2027 construction remain open. Status stays Planning.",
      ms: "Borneo Post melaporkan Permohonan Pembangunan Lapangan Terbang diserahkan kepada Kementerian Pengangkutan Persekutuan pada 26 Mei 2026. Kelulusan persekutuan dan pembinaan 2027 kekal terbuka. Status kekal Perancangan.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/10/20/state-air-passenger-movements-rise-3-61pct-in-q3/",
  },
  {
    date: "2026-10-19",
    projectName: "Sarawak Infectious Disease Centre",
    description: {
      en: "Borneo Post and DayakDaily reported that the Samarahan campus reached 90 percent completion and that the project value is RM320 million. Official launch in Q3 2027 remains open.",
      ms: "Borneo Post dan DayakDaily melaporkan kampus Samarahan mencapai 90 peratus siap dan nilai projek ialah RM320 juta. Pelancaran rasmi pada S3 2027 kekal terbuka.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/10/19/rm320mln-sarawak-infectious-disease-centre-90pct-complete-on-track-for-q3-2027-opening/",
  },
  {
    date: "2026-10-19",
    projectName: "Bintulu-Samalaju Gas Pipeline",
    description: {
      en: "A DayakDaily DUN report said the Kidurong–Samalaju pipeline reached 96 percent completion. Samalaju gas supply by end-2026 remains open.",
      ms: "Laporan DUN DayakDaily berkata saluran paip Kidurong–Samalaju mencapai 96 peratus siap. Bekalan gas Samalaju menjelang akhir 2026 kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/kuching-low-carbon-hub-in-tanjung-embang-eyes-rm300b-investments-180000-jobs-by-2035/",
  },
  {
    date: "2026-10-19",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "UKAS and DayakDaily reported Phase 1 at 49 percent progress and Blue Line Phase 1 from Rembus to Northbank at 88 percent physical progress. ART pilot service in Q4 2026 and commercial service in 2027 remain open.",
      ms: "UKAS dan DayakDaily melaporkan Fasa 1 pada kemajuan 49 peratus dan Laluan Biru Fasa 1 dari Rembus ke Northbank pada kemajuan fizikal 88 peratus. Perkhidmatan rintis ART pada S4 2026 dan perkhidmatan komersial pada 2027 kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/kuching-art-pilot-run-targeted-by-end-2026-as-kuts-phase-1-hits-49-pct-progress/",
  },
  {
    date: "2026-10-15",
    projectName: "Baram Agrovoltaic Project",
    description: {
      en: "ADUN Telang Usan urged faster approval of the Temala Line-In-Line-Out (LILO) grid-connection substation so Baram agrovoltaic solar generation can connect to the state grid. The LILO approval remains an open milestone.",
      ms: "ADUN Telang Usan menggesa kelulusan pencawang sambungan grid Line-In-Line-Out (LILO) Temala dipercepat supaya penjanaan solar agrovoltaik Baram dapat disambungkan ke grid negeri. Kelulusan LILO kekal sebagai pencapaian terbuka.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/50875",
  },
  {
    date: "2026-10-13",
    projectName: "Miri Combined Cycle Gas Turbine (CCGT) Power Plant",
    description: {
      en: "UKAS reported that the 500MW Miri CCGT project reached 63 percent completion as of the third quarter of 2026. Commercial operations remain targeted for the end of 2027. The displayed value stays RM2 billion; UKAS also stated RM2.5 billion, which is held for manual review.",
      ms: "UKAS melaporkan projek CCGT Miri 500MW mencapai 63 peratus siap setakat suku ketiga 2026. Operasi komersial kekal disasarkan menjelang akhir 2027. Nilai paparan kekal RM2 bilion; UKAS turut menyatakan RM2.5 bilion, yang ditahan untuk semakan manual.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/50615",
  },
  {
    date: "2026-10-12",
    projectName: "Environment (Reduction of Greenhouse Gases Emission) Ordinance 2023",
    description: {
      en: "UKAS announced an RM20 million RMK-13 allocation for GHGMS Phase 2. Phase 2 operations and annual verified emissions reporting remain open.",
      ms: "UKAS mengumumkan peruntukan RM20 juta RMK-13 bagi GHGMS Fasa 2. Operasi Fasa 2 dan pelaporan pelepasan tahunan yang disahkan kekal terbuka.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/50544",
  },
  {
    date: "2026-10-10",
    projectName: "Bintulu-Samalaju Gas Pipeline",
    description: {
      en: "Premier Abang Johari said PETROS is constructing the about 65 km Kidurong to Samalaju gas pipeline, and that Samalaju would receive gas supply once the project is completed at the end of 2026. That schedule supersedes the earlier progressive commercial operations target from 2027.",
      ms: "Premier Abang Johari berkata PETROS sedang membina saluran paip gas kira-kira 65 km dari Kidurong ke Samalaju, dan Samalaju akan menerima bekalan gas apabila projek itu siap menjelang akhir 2026. Jadual itu menggantikan sasaran operasi komersial secara berperingkat dari 2027 yang lebih awal.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/10/10/premier-sarawak-records-rm11-2-billion-in-approved-investments-in-first-half-of-year/",
  },
  {
    date: "2026-10-06",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "Premier Abang Johari said about 7,000 hectares of State land have been gazetted exclusively for paddy production within the wider 14,000-hectare paddy programme. Farmer clustering and land leasing remain open.",
      ms: "Premier Abang Johari berkata kira-kira 7,000 hektar tanah Kerajaan Negeri telah digazet khas untuk pengeluaran padi dalam program padi seluas 14,000 hektar. Pengelompokan petani dan pajakan tanah kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/premier-sarawak-gazettes-7000-hectares-of-state-land-exclusively-for-paddy-production/",
  },
  {
    date: "2026-10-05",
    projectName: "Pan Borneo Highway Sarawak Phase 1",
    description: {
      en: "The Auditor General's Report 2/2026 said Work Package 11 at Lambir was 99.9 percent complete as of 31 March 2026. An extension of time granted on 27 July 2026 moved full completion to 31 December 2028, superseding the earlier first-quarter 2029 target.",
      ms: "Laporan Ketua Audit Negara 2/2026 menyatakan Pakej Kerja 11 di Lambir siap 99.9 peratus setakat 31 Mac 2026. Lanjutan masa yang diluluskan pada 27 Julai 2026 memindahkan penyiapan penuh ke 31 Disember 2028, menggantikan sasaran suku pertama 2029 yang lebih awal.",
    },
    sourceUrl: "https://theedgemalaysia.com/node/820481",
  },
  {
    date: "2026-10-05",
    projectName: "SMD Semiconductor — GaN Chip Development",
    description: {
      en: "Premier Abang Johari unveiled keteq.GaN, SMD Semiconductor's locally designed gallium nitride power chip, at the opening of IDECS 2026. Global IP registration and commercialisation remain open.",
      ms: "Premier Abang Johari melancarkan keteq.GaN, cip kuasa galium nitrida rekaan tempatan SMD Semiconductor, pada pembukaan IDECS 2026. Pendaftaran harta intelek global dan pengkomersialan kekal terbuka.",
    },
    sourceUrl: "https://dayakdaily.com/swak-unveils-keteq-gan-first-locally-designed-gan-power-semiconductor-chip-at-idecs-2026/",
  },
  {
    date: "2026-10-05",
    projectName: "Coastal Road Network and Second Trunk Road (CSTR)",
    description: {
      en: "The Sejingkat Bridge opened to the public on 5 October 2026 after a soft-opening ceremony. Contractual completion on 22 October and the rest of the CSTR programme remain open.",
      ms: "Jambatan Sejingkat dibuka kepada orang ramai pada 5 Oktober 2026 selepas majlis pra-pembukaan. Penyiapan kontrak pada 22 Oktober dan program CSTR yang selebihnya kekal terbuka.",
    },
    sourceUrl: "https://dayakdaily.com/sejingkat-bridge-opens-to-public-12-of-sarawaks-21-mega-bridges-now-complete/",
  },
  {
    date: "2026-10-01",
    projectName: "Kuching Low-Carbon Hub",
    description: {
      en: "PETROS entered a Joint Development Agreement with Höegh Evi for the Kuching LNG Terminal as part of the Kuching Low-Carbon Hub, targeting first gas by the end of 2029.",
      ms: "PETROS menandatangani Perjanjian Pembangunan Bersama dengan Höegh Evi untuk Terminal LNG Kuching sebagai sebahagian daripada Hab Rendah Karbon Kuching, dengan sasaran gas pertama menjelang akhir 2029.",
    },
    sourceUrl:
      "https://www.petroleumsarawak.com/publications/2026/1-october-2026-petros-and-hoegh-evi-partner-to-develop-kuching-lng-terminal",
  },
  {
    date: "2026-09-21",
    projectName: "Miri Port Kuala Baram Capital Dredging",
    description: {
      en: "Miri Port Authority said the Kuala Baram dredging project had reached about 90 percent physical progress on 21 September 2026 and was ahead of the contract schedule. Completion is expected by the end of 2026.",
      ms: "Pihak Berkuasa Pelabuhan Miri menyatakan projek pengorekan Kuala Baram mencapai kira-kira 90 peratus kemajuan fizikal pada 21 September 2026 dan mendahului jadual kontrak. Penyiapan dijangka menjelang akhir 2026.",
    },
    sourceUrl:
      "https://dayakdaily.com/kuala-baram-dredging-works-near-completion-at-90-pct-ahead-of-schedule/",
  },
  {
    date: "2026-09-21",
    projectName: "SCORE — Sarawak Corridor of Renewable Energy",
    description: {
      en: "The SCORE card now matches existing public reporting: May 2025 investment attracted and jobs created, 243 rural infrastructure projects underway, and a 2030 Miri–Marudi–Mulu road completion target.",
      ms: "Kad SCORE kini menepati laporan awam sedia ada: pelaburan ditarik dan pekerjaan diwujudkan pada Mei 2025, 243 projek infrastruktur luar bandar sedang dilaksanakan, dan sasaran penyiapan jalan Miri–Marudi–Mulu pada 2030.",
    },
    sourceUrl:
      "https://www.sarawaktribune.com/recoda-drives-rm4-5-billion-infrastructure-push-strengthens-rural-connectivity/",
  },
  {
    date: "2026-09-10",
    projectName: "Sarawak Infectious Disease Centre",
    description: {
      en: "SIDC's CEO said the Samarahan facility is scheduled for official launch in the third quarter of 2027, superseding the earlier October 2026 campus-completion target.",
      ms: "Ketua pegawai eksekutif SIDC berkata kemudahan Samarahan dijadualkan dilancarkan secara rasmi pada suku ketiga 2027, menggantikan sasaran penyiapan kampus Oktober 2026 yang lebih awal.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-infectious-disease-centre-construction-expected-to-complete-by-q3-2027/",
  },
  {
    date: "2026-09-07",
    projectName: "Sarawak Agrotechnology Park",
    description: {
      en: "M-FICORD, SLDB and the Department of Agriculture opened commercial participant applications for SARTECH Semenggok, closing on 30 September 2026. Site-development completion stays open.",
      ms: "M-FICORD, SLDB dan Jabatan Pertanian membuka permohonan peserta komersial untuk SARTECH Semenggok, ditutup pada 30 September 2026. Penyiapan pembangunan tapak kekal terbuka.",
    },
    sourceUrl: "https://mficord.sarawak.gov.my/web/subpage/announcement_view/157",
  },
  {
    date: "2026-08-28",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "Sarawak Metro said the final girder was installed for the 400-metre dedicated ART bridge across Sungai Kuap. ART pilot service in the fourth quarter of 2026 remains open.",
      ms: "Sarawak Metro berkata rasuk akhir telah dipasang bagi jambatan ART khas sepanjang 400 meter merentasi Sungai Kuap. Perkhidmatan rintis ART pada suku keempat 2026 kekal terbuka.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/08/28/final-girder-installed-for-400m-art-bridge-over-sungai-kuap/",
  },
  {
    date: "2026-08-26",
    projectName: "Community Social Support Centre (CSSC) Network",
    description: {
      en: "Bintulu Development Authority handed the community support centre keys to the ministry, which authorised SORCS to manage the centre. Operations are expected by the end of 2026.",
      ms: "Lembaga Kemajuan Bintulu menyerahkan kunci pusat sokongan komuniti kepada kementerian, yang memberi kuasa kepada SORCS untuk mengurus pusat itu. Operasi dijangka menjelang akhir 2026.",
    },
    sourceUrl: "https://sarawak.sinchew.com.my/news/20260827/sarawak/7792203",
  },
  {
    date: "2026-08-13",
    projectName: "SMD Semiconductor — GaN Chip Development",
    description: {
      en: "SMD Semiconductor and Jiangsu Linyang Energy signed an MoA covering technical evaluation, integration, qualification and commercialisation of Sarawak-developed power-semiconductor technologies.",
      ms: "SMD Semiconductor dan Jiangsu Linyang Energy menandatangani MoA yang merangkumi penilaian teknikal, integrasi, kelayakan dan pengkomersialan teknologi semikonduktor kuasa yang dibangunkan di Sarawak.",
    },
    sourceUrl:
      "https://smdsemiconductor.com/smd-linyang-partner-to-bring-sarawak-semiconductor-technologies-to-global-markets",
  },
  {
    date: "2026-08-13",
    projectName: "Sarawak Bioindustrial Park",
    description: {
      en: "Construction of the Sarawak Bioindustrial Park Central Hub officially commenced after the foundation-laying ceremony, and BioVerde exchanged eight industry collaboration agreements and MoUs. The 24-month construction period targets completion in August 2028. Anchor and research partner selection remains open where partners are still exploring facilities.",
      ms: "Pembinaan Hab Pusat Taman Bioindustri Sarawak dimulakan secara rasmi selepas majlis peletakan asas, dan BioVerde menukar lapan perjanjian kerjasama serta MoU industri. Tempoh pembinaan 24 bulan menyasarkan penyiapan pada Ogos 2028. Pemilihan rakan peneraju dan penyelidikan kekal terbuka di mana rakan masih meneroka kemudahan.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-bioindustrial-parks-central-hub-to-start-construction-target-completion-in-24-months/",
  },
  {
    date: "2026-08-10",
    projectName: "Sarawak Infectious Disease Centre",
    description: {
      en: "The Premier said the Sarawak government had invested more than RM300 million to establish the centre, which was nearing completion.",
      ms: "Premier berkata kerajaan Sarawak telah melabur lebih RM300 juta untuk menubuhkan pusat ini, yang kini hampir siap.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/08/10/premier-urges-regency-specialist-hospital-kuching-to-work-with-sidc-on-tropical-disease-research/",
  },
  {
    date: "2026-08-10",
    projectName: "Baleh Hydroelectric Project",
    description: {
      en: "POWERCHINA reported that first-bay concrete for the Baleh dam face slab was poured on 10 August 2026, marking the start of main face-slab construction. Reservoir impoundment from September 2027 and later generation milestones remain open.",
      ms: "POWERCHINA melaporkan konkrit petak pertama bagi panel muka empangan Baleh dituang pada 10 Ogos 2026, menandakan bermulanya pembinaan panel muka utama. Penakungan takungan dari September 2027 dan pencapaian penjanaan kemudian kekal terbuka.",
    },
    sourceUrl:
      "https://www.powerchina.cn/zxzx/jcdt/art/2026/art_506324589fd44ef9a916f1763a0d409b.html",
  },
  {
    date: "2026-08-03",
    projectName: "Lubok Punggor AgriHub and Mid Sadong 1 Irrigation Project",
    description: {
      en: "Premier Abang Johari formally launched AgriHub Gedong at COSAFS2026, alongside AgriHub Layar and AgriHub Marudi. AgriHub and irrigation works completion at Lubok Punggor stays open.",
      ms: "Premier Abang Johari melancarkan secara rasmi AgriHub Gedong di COSAFS2026, bersama AgriHub Layar dan AgriHub Marudi. Penyiapan kerja AgriHub dan pengairan di Lubok Punggor kekal terbuka.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-aims-to-become-regional-hub-for-sustainable-agriculture-agri-food-innovation/",
  },
  {
    date: "2026-08-01",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "The first two ART trains arrived in Kuching, moving the project from construction into system integration ahead of the fourth-quarter pilot.",
      ms: "Dua unit kereta api ART pertama tiba di Kuching, menandakan peralihan projek daripada pembinaan kepada integrasi sistem menjelang operasi rintis suku keempat.",
    },
    sourceUrl:
      "https://dayakdaily.com/kuchings-art-pilot-operations-move-closer-with-arrival-of-first-two-trains/",
  },
  {
    date: "2026-07-31",
    projectName: "Bau Gold Project",
    description: {
      en: "Gladioli Group formally accepted the conditional renewal offer for Mining Lease ML 05/2012/1D. Engagement with Sarawak authorities continues on the final renewal terms.",
      ms: "Gladioli Group menerima secara rasmi tawaran pembaharuan bersyarat bagi Pajakan Perlombongan ML 05/2012/1D. Libat urus dengan pihak berkuasa Sarawak diteruskan berhubung syarat pembaharuan muktamad.",
    },
    sourceUrl:
      "https://www.besra.com/update-on-ml-05-2012-1d-renewal-discussions/",
  },
  {
    date: "2026-07-30",
    projectName: "Sarawak Reef Ball Project",
    description: {
      en: "Eighty artificial reef balls were deployed at Kuala Nyalau-Samalaju, while SFC reported a long-term statewide target of 5,000 units through continuing marine-conservation partnerships.",
      ms: "Sebanyak 80 bebola terumbu tiruan ditempatkan di Kuala Nyalau-Samalaju, manakala SFC melaporkan sasaran jangka panjang 5,000 unit di seluruh negeri melalui kerjasama pemuliharaan marin yang berterusan.",
    },
    sourceUrl:
      "https://dayakdaily.com/80-reef-balls-deployed-to-safeguard-marine-biodiversity-in-kuala-nyalau-samalaju/",
  },
  {
    date: "2026-07-29",
    projectName: "Sarawak Science Centre (SSCiEX)",
    description: {
      en: "The five-storey Sarawak Science Centre officially launched with 22 thematic galleries and more than 400 hands-on exhibits, before opening to visitors on 30 July.",
      ms: "Pusat Sains Sarawak lima tingkat dilancarkan secara rasmi dengan 22 galeri bertema dan lebih 400 pameran interaktif, sebelum dibuka kepada pengunjung pada 30 Julai.",
    },
    sourceUrl: "https://ssciex.org.my/",
  },
  {
    date: "2026-07-27",
    projectName: "Sarawak Artificial Intelligence Centre (SAIC)",
    description: {
      en: "SAIC and the Sarawak Civil Service Digitalisation Unit kicked off the Sarawak AI Blueprint, beginning a plan for statewide AI adoption.",
      ms: "SAIC dan Unit Pendigitalan Perkhidmatan Awam Sarawak memulakan Pelan Induk AI Sarawak, menandakan permulaan pelan bagi penggunaan AI seluruh negeri.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/45255",
  },
  {
    date: "2026-07-24",
    projectName: "Kota Petra Green Technology Park",
    description: {
      en: "A RM328 million EPCC contract was awarded for the 100MWac agrivoltaic solar facility in Phase 1, marking the project's move from approvals and site preparation into execution.",
      ms: "Kontrak EPCC RM328 juta dianugerahkan bagi kemudahan solar agrovoltaik 100MWac dalam Fasa 1, menandakan peralihan projek daripada kelulusan dan penyediaan tapak kepada pelaksanaan.",
    },
    sourceUrl:
      "https://www.thestar.com.my/business/business-news/2026/07/24/zecon-unit-secures-contract-for-sarawak-solar-project",
  },
  {
    date: "2026-07-19",
    projectName: "One-Stop Early Intervention Centre (OSEIC) Miri",
    description: {
      en: "The minister said OSEIC Miri would begin operations in 2027 as Sarawak's third centre after Kuching and Dalat, superseding the earlier 2026 opening target.",
      ms: "Menteri berkata OSEIC Miri akan mula beroperasi pada 2027 sebagai pusat ketiga Sarawak selepas Kuching dan Dalat, menggantikan sasaran pembukaan 2026 yang lebih awal.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/07/19/oseic-helps-over-500-kids-progress-to-formal-education/",
  },
  {
    date: "2026-07-08",
    projectName: "Miri Port Kuala Baram Capital Dredging",
    description: {
      en: "Sarawak Rivers Board recorded 69 percent overall progress as of 30 June 2026, three percentage points ahead of schedule, while October 2026 completion remains the open target.",
      ms: "Lembaga Sungai-Sungai Sarawak merekodkan 69 peratus kemajuan keseluruhan setakat 30 Jun 2026, tiga peratus mendahului jadual, manakala penyiapan Oktober 2026 kekal sebagai sasaran terbuka.",
    },
    sourceUrl: "https://srb.sarawak.gov.my/web/subpage/news_view/896",
  },
  {
    date: "2026-07-07",
    projectName: "Sarawak Cancer Centre",
    description: {
      en: "The Sarawak Cancer Centre reached the design-and-build procurement stage. Construction remains targeted to begin in the first quarter of 2027.",
      ms: "Pusat Kanser Sarawak mencapai peringkat perolehan reka dan bina. Pembinaan kekal disasarkan bermula pada suku pertama 2027.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-cancer-centre-targets-2032-completion-as-design-and-build-tender-process-begins/",
  },
  {
    date: "2026-07-03",
    projectName: "Miri Combined Cycle Gas Turbine (CCGT) Power Plant",
    description: {
      en: "Mitsubishi Power Asia Pacific said its M701F gas turbine had been installed at the 500MW Miri Combined Cycle Gas Turbine Power Plant.",
      ms: "Mitsubishi Power Asia Pacific menyatakan turbin gas M701Fnya telah dipasang di Loji Janakuasa Turbin Gas Kitaran Gabungan Miri berkapasiti 500MW.",
    },
    sourceUrl:
      "https://www.linkedin.com/posts/mitsubishi-power-asia-pacific_miri-gas-turbine-on-base-ceremony-activity-7478688984571998209-_gf6",
  },
  {
    date: "2026-07-02",
    projectName: "Community Social Support Centre (CSSC) Network",
    description: {
      en: "JKR Sarawak called a one-month furniture-supply quotation for TTG and CSSC Bintulu. Full operations remain unconfirmed and undated.",
      ms: "JKR Sarawak memanggil sebutharga pembekalan perabot selama satu bulan bagi TTG dan CSSC Bintulu. Operasi penuh masih belum disahkan dan belum mempunyai tarikh.",
    },
    sourceUrl: "https://jkr.sarawak.gov.my/web/subpage/webpage_view/465",
  },
  {
    date: "2026-06-29",
    projectName: "Samalaju SME Cluster",
    description: {
      en: "The Samalaju SME Cluster was officially launched, with Phases 1 and 2 already completed at a cost of RM25.8 million and providing 21 industrial lots out of a planned 10 phases.",
      ms: "Projek Samalaju SME Cluster dilancarkan secara rasmi, dengan Fasa 1 dan Fasa 2 telah siap pada kos RM25.8 juta serta menyediakan 21 lot industri daripada 10 fasa yang dirancang.",
    },
    sourceUrl:
      "https://dayakdaily.com/samalaju-township-set-to-back-fast-growing-industrial-expansion/",
  },
  {
    date: "2026-06-21",
    projectName: "Bintulu Port — State Control Handover",
    description: {
      en: "The Tripartite and Completion Agreements were signed, and Bintulu Port was handed over to Sarawak under the RM1.8 billion MA63 devolution agreement.",
      ms: "Perjanjian Tiga Pihak dan Perjanjian Penyempurnaan ditandatangani, dan Pelabuhan Bintulu diserahkan kepada Sarawak di bawah perjanjian penurunan kuasa MA63 bernilai RM1.8 bilion.",
    },
    sourceUrl:
      "https://dayakdaily.com/bintulu-port-officially-handed-over-to-sarawak-in-rm1-8-bil-deal/",
  },
  {
    date: "2026-06-15",
    projectName: "Sarawak Bioindustrial Park",
    description: {
      en: "JKR Sarawak awarded the combined delivery-package tender for the Sarawak Bioindustrial Park and SBC Bioprocess Commercial Centre, moving the bundled project into implementation.",
      ms: "JKR Sarawak menganugerahkan tender pakej pelaksanaan gabungan bagi Taman Bioindustri Sarawak dan Pusat Komersial Bioproses SBC, sekali gus membawa projek gabungan itu ke peringkat pelaksanaan.",
    },
    sourceUrl: "https://jkr.sarawak.gov.my/web/subpage/webpage_view/403",
  },
  {
    date: "2026-06-11",
    projectName: "Sarawak-Sabah Link Road",
    description: {
      en: "JKR reported SSLR Phase 1 at 71.16 percent completion and Phase 2 at 11.39 percent physical progress as of 11 June 2026, with Phase 1 completion scheduled for 16 March 2027.",
      ms: "JKR melaporkan SSLR Fasa 1 pada 71.16 peratus siap dan Fasa 2 pada 11.39 peratus kemajuan fizikal setakat 11 Jun 2026, dengan penyiapan Fasa 1 dijadualkan pada 16 Mac 2027.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawaks-first-road-tunnel-at-bukit-pagon-lawas-advances-as-sslr-phase-2-hits-11-39-pct/",
  },
  {
    date: "2026-06-11",
    projectName: "FR21 Jalan Serian-Tebedu-Indonesia Border Upgrade",
    description: {
      en: "JKR closed a retender for FR21 civil and structural consultancy, including road-safety audit and traffic-impact assessment.",
      ms: "JKR menutup tender semula perundingan kejuruteraan awam dan struktur FR21, termasuk audit keselamatan jalan dan kajian impak trafik.",
    },
    sourceUrl:
      "https://jkr.sarawak.gov.my/web/attachment/show/?docid=dytyeG5qUE43OGJMU0poZUNXdTRudz09OjoHlqZszbIwzNRqkuObHR9F",
  },
  {
    date: "2026-06-09",
    projectName: "Green Hydrogen Economy — H2ornbill & H2biscus",
    description: {
      en: "The H2biscus and H2ornbill project scopes entered recalibration and were set to be scaled down because of immediate financial constraints.",
      ms: "Skop projek H2biscus dan H2ornbill memasuki penyelarasan semula dan akan dikecilkan berikutan kekangan kewangan segera.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/06/09/sarawak-recalibrates-h2biscus-and-h2ornbill-hydrogen-projects-amid-financial-constraints/",
  },
  {
    date: "2026-06-05",
    projectName: "Special Needs Community Centre",
    description: {
      en: "The RM30 million first phase was announced for Samarahan, combining early intervention, vocational training, therapy and trainee accommodation, with completion targeted for May 2028.",
      ms: "Fasa pertama bernilai RM30 juta diumumkan bagi Samarahan, menggabungkan intervensi awal, latihan vokasional, terapi dan penginapan pelatih, dengan penyiapan disasarkan pada Mei 2028.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/06/05/sarawaks-first-special-needs-community-centre-set-for-completion-by-2028/",
  },
  {
    date: "2026-05-20",
    projectName: "Kuching Low-Carbon Hub",
    description: {
      en: "The Premier said the detailed KLCH masterplan was still being finalised, with physical and infrastructure development expected to begin in 2027 through a public-private partnership.",
      ms: "Premier berkata pelan induk terperinci KLCH masih dimuktamadkan, dengan pembangunan fizikal dan infrastruktur dijangka bermula pada 2027 melalui perkongsian awam-swasta.",
    },
    sourceUrl:
      "https://dayakdaily.com/tanjung-embangs-kuching-low-carbon-hub-positioned-as-future-low-carbon-industrial-trade-and-logistic-hub/",
  },
  {
    date: "2026-05-20",
    projectName: "New Kuching International Airport",
    description: {
      en: "UKAS reported the Premier saying KLCH physical and infrastructure works, including the New Kuching International Airport, are expected to begin in 2027 through PPP. Federal Airport Development Request approval stays open.",
      ms: "UKAS melaporkan Premier berkata kerja fizikal dan infrastruktur KLCH, termasuk Lapangan Terbang Antarabangsa Kuching Baharu, dijangka bermula pada 2027 melalui PPP. Kelulusan Permohonan Pembangunan Lapangan Terbang persekutuan kekal terbuka.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/41089",
  },
  {
    date: "2026-05-20",
    projectName: "Tanjung Embang Deep-Sea Port",
    description: {
      en: "UKAS reported the Premier saying KLCH physical and infrastructure works, including the deep-sea port, are expected to begin in 2027 through PPP. Port and gas-terminal operations in 2032 stay open.",
      ms: "UKAS melaporkan Premier berkata kerja fizikal dan infrastruktur KLCH, termasuk pelabuhan laut dalam, dijangka bermula pada 2027 melalui PPP. Operasi pelabuhan dan terminal gas pada 2032 kekal terbuka.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/41089",
  },
  {
    date: "2026-05-19",
    projectName: "New Kuching International Airport",
    description: {
      en: "The site-verification and feasibility study was completed, confirming Tanjung Embang as operationally and technically feasible. The project is proceeding to a federal Airport Development Request.",
      ms: "Kajian pengesahan tapak dan kebolehlaksanaan selesai serta mengesahkan Tanjung Embang sesuai dari segi operasi dan teknikal. Projek kini diteruskan kepada Permohonan Pembangunan Lapangan Terbang persekutuan.",
    },
    sourceUrl: "https://mot.sarawak.gov.my/web/subpage/news_view/881",
  },
  {
    date: "2026-05-18",
    projectName: "Sarawak-Singapore Electricity Interconnection",
    description: {
      en: "Utility Minister Julaihi told the DUN that commercial discussions and technical development had commenced after National Security Council approval in December 2025 and Singapore Maritime and Port Authority approval in February 2026.",
      ms: "Menteri Utiliti Julaihi memberitahu DUN bahawa perbincangan komersial dan pembangunan teknikal telah dimulakan selepas kelulusan Majlis Keselamatan Negara pada Disember 2025 dan kelulusan Maritime and Port Authority Singapura pada Februari 2026.",
    },
    sourceUrl:
      "https://www.thestar.com.my/news/nation/2026/05/18/sarawak-in-talks-to-export-power-to-borneo-singapore",
  },
  {
    date: "2026-05-18",
    projectName: "KUTS — Kuching Urban Transportation System",
    description: {
      en: "KUTS Phase 1 reached 38.2 percent physical progress by 30 April 2026. Pilot operations are scheduled for the fourth quarter of 2026 before full commercial operations in 2027.",
      ms: "Fasa 1 KUTS mencapai kemajuan fizikal 38.2 peratus setakat 30 April 2026. Operasi rintis dijadualkan pada suku keempat 2026 sebelum operasi komersial penuh pada 2027.",
    },
    sourceUrl:
      "https://www.thestar.com.my/news/nation/2026/05/18/kuching-urban-transportation-system-to-start-pilot-run-in-q4",
  },
  {
    date: "2026-05-12",
    projectName: "Tanjung Embang Deep-Sea Port",
    description: {
      en: "The proposed deep-sea port and gas terminal were reported as a Sarawak Government and PETROS development, with operations scheduled to begin in 2032.",
      ms: "Cadangan pelabuhan laut dalam dan terminal gas dilaporkan sebagai pembangunan Kerajaan Sarawak dan PETROS, dengan operasi dijadualkan bermula pada 2032.",
    },
    sourceUrl:
      "https://dayakdaily.com/tanjung-embang-deep-sea-port-gas-terminal-set-for-2032-operations/",
  },
  {
    date: "2026-05-12",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "The Sarawak Legislative Assembly passed the Sarawak Padi and Rice Board Bill, 2026, creating the statutory basis for a state padi and rice board. Farmer clustering, land leasing, and the 2030 output target remain open.",
      ms: "Dewan Undangan Negeri meluluskan Rang Undang-Undang Lembaga Padi dan Beras Sarawak 2026, mewujudkan asas berkanun bagi lembaga padi dan beras negeri. Pengelompokan petani, pajakan tanah, dan sasaran pengeluaran 2030 kekal terbuka.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/05/12/dun-passes-bill-to-establish-sarawak-padi-and-rice-board/",
  },
  {
    date: "2026-05-12",
    projectName: "Bintulu-Samalaju Gas Pipeline",
    description: {
      en: "Bintulu Port Authority issued a notice for pipeline pre-commissioning activities. Progressive commercial operations are expected from 2027.",
      ms: "Lembaga Pelabuhan Bintulu mengeluarkan notis bagi aktiviti prapentauliahan saluran paip. Operasi komersial secara berperingkat dijangka bermula pada 2027.",
    },
    sourceUrl: "https://www.bpa.gov.my/web/home/notice_view/0/439/",
  },
  {
    date: "2026-04-30",
    projectName: "SMA Rural Telecommunication (SMART)",
    description: {
      en: "As of 30 April 2026, all 600 SMART telecommunications towers had been completed and were operational, including 29 in Baram.",
      ms: "Setakat 30 April 2026, kesemua 600 menara telekomunikasi SMART telah siap dan beroperasi, termasuk 29 di Baram.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/07/14/baram-tops-list-of-jendela-telecoms-towers-completed-in-sarawak-109-fully-operational/",
  },
  {
    date: "2026-04-30",
    projectName: "One-Stop Early Intervention Centre (OSEIC) Miri",
    description: {
      en: "The Sarawak Government reported RM5.743 million in development grants and assessed progress at the OSEIC Miri site in Tudan ahead of its planned opening.",
      ms: "Kerajaan Sarawak melaporkan geran pembangunan RM5.743 juta dan menilai kemajuan di tapak OSEIC Miri di Tudan menjelang pembukaan yang dirancang.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/39533",
  },
  {
    date: "2026-04-27",
    projectName:
      "Sarawak Delta Geopark - UNESCO Global Geopark Designation",
    description: {
      en: "The Sarawak Delta was recognised as a UNESCO Global Geopark, covering the Kuching, Santubong, and Bako region.",
      ms: "Delta Sarawak diiktiraf sebagai Geopark Global UNESCO, meliputi kawasan Kuching, Santubong dan Bako.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-delta-geopark-gets-unesco-approval/",
  },
  {
    date: "2026-04-25",
    projectName: "Miri Combined Cycle Gas Turbine (CCGT) Power Plant",
    description: {
      en: "The RM2 billion, 500MW Miri CCGT Power Plant reached 45 percent completion as of March 2026, with completion targeted for the end of 2027.",
      ms: "Loji Janakuasa CCGT Miri bernilai RM2 bilion dan berkapasiti 500MW mencapai 45 peratus siap setakat Mac 2026, dengan penyiapan disasarkan pada penghujung 2027.",
    },
    sourceUrl:
      "https://www.sarawaktribune.com/miri-combined-cycle-gas-turbine-project-reaches-45-completion/",
  },
  {
    date: "2026-04-25",
    projectName: "Miri Port Kuala Baram Capital Dredging",
    description: {
      en: "The Kuala Baram dredging project reached about 55 percent physical progress and remained ahead of schedule, with completion expected in October 2026.",
      ms: "Projek pengorekan Kuala Baram mencapai kira-kira 55 peratus kemajuan fizikal dan kekal mendahului jadual, dengan penyiapan dijangka pada Oktober 2026.",
    },
    sourceUrl:
      "https://dayakdaily.com/premier-miri-port-dredging-project-55-pct-complete-channel-extension-up-to-10km-under-study/",
  },
  {
    date: "2026-04-01",
    projectName: "SCORE — Sarawak Corridor of Renewable Energy",
    description: {
      en: "The Deputy Premier said approved investments in SCORE had reached RM151.5 billion across 655 projects, with the potential to generate more than 60,000 jobs.",
      ms: "Timbalan Premier berkata pelaburan yang diluluskan di SCORE telah mencecah RM151.5 bilion merentasi 655 projek, dengan potensi menjana lebih 60,000 peluang pekerjaan.",
    },
    sourceUrl:
      "https://www.sarawaktribune.com/recoda-drives-rm4-5-billion-infrastructure-push-strengthens-rural-connectivity/",
  },
  {
    date: "2026-04-01",
    projectName: "PETRONAS Kasawari Carbon Capture and Storage Project",
    description: {
      en: "PETRONAS said it was examining whether the Kasawari project's first carbon dioxide injection could be brought forward to 2027.",
      ms: "PETRONAS menyatakan bahawa ia sedang meneliti sama ada suntikan karbon dioksida pertama projek Kasawari boleh diawalkan ke 2027.",
    },
    sourceUrl:
      "https://www.thestar.com.my/business/business-news/2026/04/01/petronas-seeks-to-bring-forward-first-co2-injection-at-kasawari-to-2027",
  },
  {
    date: "2026-03-29",
    projectName: "Baram Agrovoltaic Project",
    description: {
      en: "The proposed RM6 billion Baram Agrovoltaic Project scope was announced for Temala near Long Lama, combining renewable energy, commercial agriculture, logistics and township components.",
      ms: "Skop cadangan Projek Agrovoltaik Baram bernilai RM6 bilion diumumkan bagi Temala berhampiran Long Lama, menggabungkan tenaga boleh baharu, pertanian komersial, logistik dan komponen perbandaran.",
    },
    sourceUrl:
      "https://ukas.sarawak.gov.my/web/subpage/news_view/37205",
  },
  {
    date: "2026-03-27",
    projectName: "Sago BioCNG Plant and Gas Distribution Network",
    description: {
      en: "Gas pipelines were installed to about 122 homes and public facilities in Kampung Teh and Kampung Tabo, with the pilot project targeted for completion by the end of 2026.",
      ms: "Paip gas dipasang ke kira-kira 122 kediaman dan kemudahan awam di Kampung Teh dan Kampung Tabo, dengan projek rintis disasarkan siap menjelang akhir 2026.",
    },
    sourceUrl:
      "https://www.tvsarawak.my/2026/03/27/krisis-tenaga-dunia-sisa-sagu-jadi-emas-hijau/",
  },
  {
    date: "2026-03-17",
    projectName: "Community Social Support Centre (CSSC) Network",
    description: {
      en: "The Kuching centre was operating after handling 653 social cases and 760 programmes, while the statewide network continued expanding beyond Kuching.",
      ms: "Pusat Kuching beroperasi selepas mengendalikan 653 kes sosial dan 760 program, manakala rangkaian seluruh negeri terus diperluas ke luar Kuching.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/36445",
  },
  {
    date: "2026-03-08",
    projectName: "Lubok Punggor AgriHub and Mid Sadong 1 Irrigation Project",
    description: {
      en: "Compensation totalling RM6.5 million was handed to 119 recipients for the Lubok Punggor AgriHub development, whose scope includes irrigation, drainage, a reservoir, warehouse and machinery workshop.",
      ms: "Pampasan berjumlah RM6.5 juta diserahkan kepada 119 penerima bagi pembangunan AgriHub Lubok Punggor yang merangkumi pengairan, perparitan, takungan air, gudang dan bengkel jentera.",
    },
    sourceUrl: "https://ukas.sarawak.gov.my/web/subpage/news_view/35719",
  },
  {
    date: "2026-02-10",
    projectName:
      "Environment (Reduction of Greenhouse Gases Emission) Ordinance 2023",
    description: {
      en: "NREB's Greenhouse Gas Management System Phase 1 commenced operations for carbon-emissions reporting and flaring and venting consent applications.",
      ms: "Sistem Pengurusan Gas Rumah Hijau Fasa 1 NREB mula beroperasi bagi pelaporan pelepasan karbon serta permohonan kebenaran pembakaran dan pelepasan gas.",
    },
    sourceUrl: "https://www.nreb.gov.my/web/subpage/announcement_view/196",
  },
  {
    date: "2026-01-31",
    projectName: "Yayasan Sarawak International Secondary Schools Expansion",
    description: {
      en: "The Premier said construction of the Miri and Bintulu campuses had commenced after their tenders were awarded, with a sixth school still in planning.",
      ms: "Premier berkata pembinaan kampus Miri dan Bintulu telah dimulakan selepas tender dianugerahkan, manakala sekolah keenam masih dalam perancangan.",
    },
    sourceUrl:
      "https://dayakdaily.com/yayasan-swak-intl-secondary-school-campuses-in-bintulu-miri-underway-sixth-school-planned/",
  },
  {
    date: "2026-01-30",
    projectName: "Piasau Nature Reserve Discovery Centre",
    description: {
      en: "RM30 million in development funding and the marine eco-tourism scope were confirmed for the Piasau discovery centre. Completion is scheduled for August 2027.",
      ms: "Pembiayaan pembangunan RM30 juta dan skop ekopelancongan marin disahkan untuk pusat penemuan Piasau. Penyiapan dijadualkan pada Ogos 2027.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2026/01/30/piasau-nature-reserve-discovery-centre-to-become-marine-eco-tourism-hub-with-rm30-mln-boost/",
  },
  {
    date: "2025-12-03",
    projectName: "Sarawak Climate Change Centre",
    description: {
      en: "The Premier said the Climate Change Centre will be placed under the new Climate and Energy Diplomacy Unit as its technical arm. The centre is not yet operating as a standalone institution.",
      ms: "Premier berkata Pusat Perubahan Iklim akan diletakkan di bawah Unit Diplomasi Iklim dan Tenaga baharu sebagai lengan teknikalnya. Pusat ini belum beroperasi sebagai institusi berasingan.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-climate-and-energy-diplomacy-unit-to-lead-all-regional-and-international-climate-energy-engagements/",
  },
  {
    date: "2025-12-02",
    projectName: "Sarawak Agrotechnology Park",
    description: {
      en: "DID Sarawak reported that land clearing for production plots at SARTECH Tarat and Semenggok had been fully completed, and that the Sarawak Land Development Board had been appointed as the managing agent.",
      ms: "JPS Sarawak melaporkan bahawa pembersihan tanah untuk lot pengeluaran di SARTECH Tarat dan Semenggok telah siap sepenuhnya, dan Lembaga Kemajuan Tanah Sarawak telah dilantik sebagai ejen pengurusan.",
    },
    sourceUrl: "https://did.sarawak.gov.my/web/subpage/news_view/897",
  },
  {
    date: "2025-12-01",
    projectName: "Sarawak Infectious Disease Centre",
    description: {
      en: "The Samarahan campus reached 40.19 percent physical progress in October 2025, while the SIDC research organisation continued operating ahead of the campus completion target.",
      ms: "Kampus Samarahan mencapai 40.19 peratus kemajuan fizikal pada Oktober 2025, manakala organisasi penyelidikan SIDC terus beroperasi sebelum sasaran penyiapan kampus.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-infectious-disease-centre-to-be-completed-by-oct-2026/",
  },
  {
    date: "2025-11-24",
    projectName: "Sarawak Agrotechnology Park",
    description: {
      en: "The Sarawak Budget 2026 allocated RM19.5 million to develop the Sarawak Agrotechnology Park sites at Semenggok and Tarat.",
      ms: "Belanjawan Sarawak 2026 memperuntukkan RM19.5 juta untuk membangunkan tapak Taman Agroteknologi Sarawak di Semenggok dan Tarat.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-budget-2026-nearly-rm300-mil-allocated-to-modernise-agriculture-boost-food-security/",
  },
  {
    date: "2025-11-24",
    projectName: "Lubok Punggor AgriHub and Mid Sadong 1 Irrigation Project",
    description: {
      en: "Budget 2026 allocated RM25.1 million for rehabilitation of the Mid Sadong 1 (Lubok Punggor) Scheme. The card's RM30 million initial project value is unchanged.",
      ms: "Belanjawan 2026 memperuntukkan RM25.1 juta untuk pemulihan Skim Mid Sadong 1 (Lubok Punggor). Nilai projek fasa awal RM30 juta pada kad kekal tidak berubah.",
    },
    sourceUrl:
      "https://dayakdaily.com/sarawak-budget-2026-nearly-rm300-mil-allocated-to-modernise-agriculture-boost-food-security/",
  },
  {
    date: "2025-11-13",
    projectName: "FR21 Jalan Serian-Tebedu-Indonesia Border Upgrade",
    description: {
      en: "Federal Works confirmed RM13 million under the 12MP Rolling Plan for FR21 preliminary works, expected to be completed by December 2026.",
      ms: "Kementerian Kerja Raya Persekutuan mengesahkan RM13 juta di bawah Pelan Bergulir RMK-12 bagi kerja awalan FR21, dijangka siap menjelang Disember 2026.",
    },
    sourceUrl:
      "https://dayakdaily.com/works-ministry-calls-on-sarawak-epu-to-submit-applications-for-rural-road-projects/",
  },
  {
    date: "2025-11-07",
    projectName: "Community Social Support Centre (CSSC) Network",
    description: {
      en: "CSSC Sibu was launched at Jalan Awang Ramli Amit and handed over to its community operator, establishing the network's second centre after Kuching.",
      ms: "CSSC Sibu dilancarkan di Jalan Awang Ramli Amit dan diserahkan kepada pengendali komunitinya, menjadikannya pusat kedua dalam rangkaian selepas Kuching.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2025/11/08/community-social-support-centre-launched-in-sibu/",
  },
  {
    date: "2025-11-05",
    projectName: "FR21 Jalan Serian-Tebedu-Indonesia Border Upgrade",
    description: {
      en: "Parliamentary reporting placed the project's preliminary estimate above RM500 million and potentially up to RM1 billion, pending finalisation after preliminary work expected by the end of 2026.",
      ms: "Laporan Parlimen meletakkan anggaran awal projek melebihi RM500 juta dan mungkin mencecah RM1 bilion, tertakluk kepada pemuktamadan selepas kerja awalan yang dijangka siap menjelang akhir 2026.",
    },
    sourceUrl: "https://www.nadma.gov.my/bm/media-2/berita/5439-dewan-rakyat-projek-naik-taraf-jalan-serian-tebedu-dijangka-cecah-rm1-bilion",
  },
  {
    date: "2025-11-01",
    projectName: "Environment (Reduction of Greenhouse Gases Emission) Ordinance 2023",
    description: {
      en: "NREB confirmed that the Flaring and Venting Rules 2025 came into force on 1 November 2025 and require prior consent for flaring and venting. Annual verified emissions reporting remains open.",
      ms: "NREB mengesahkan Peraturan Flaring dan Venting 2025 berkuat kuasa pada 1 November 2025 dan memerlukan kebenaran terlebih dahulu untuk flaring dan venting. Pelaporan pelepasan tahunan yang disahkan kekal terbuka.",
    },
    sourceUrl: "https://www.nreb.gov.my/web/subpage/news_view/895",
  },
  {
    date: "2025-09-22",
    projectName: "Bako National Park ASEAN Heritage Park",
    description: {
      en: "The ASEAN Centre for Biodiversity confirmed Bako National Park as the 65th ASEAN Heritage Park, recognising its outstanding biological and conservation significance.",
      ms: "Pusat Biodiversiti ASEAN mengesahkan Taman Negara Bako sebagai Taman Warisan ASEAN ke-65, mengiktiraf kepentingan biologi dan pemuliharaannya yang luar biasa.",
    },
    sourceUrl: "https://www.aseanbiodiversity.org/news-events-jobs/six-natural-wonders-in-malaysia-and-viet-nam-declared-as-asean-heritage-parks/",
  },
  {
    date: "2025-09-22",
    projectName: "Lambir Hills National Park ASEAN Heritage Park",
    description: {
      en: "The ASEAN Centre for Biodiversity confirmed Lambir Hills National Park as the 66th ASEAN Heritage Park, recognising its exceptional plant diversity and conservation importance.",
      ms: "Pusat Biodiversiti ASEAN mengesahkan Taman Negara Bukit Lambir sebagai Taman Warisan ASEAN ke-66, mengiktiraf kepelbagaian tumbuhan dan kepentingan pemuliharaannya yang luar biasa.",
    },
    sourceUrl: "https://www.aseanbiodiversity.org/news-events-jobs/six-natural-wonders-in-malaysia-and-viet-nam-declared-as-asean-heritage-parks/",
  },
  {
    date: "2025-09-14",
    projectName: "Sarawak Reef Ball Project",
    description: {
      en: "At the Phase II final deployment ceremony in Kabong, Sarawak Forestry Corporation said all 5,000 Phase II reef balls had been deployed along the Sarawak coastline. Phase II programme completion in 2027 remains open for monitoring and socio-economic studies. The later July 2026 Kuala Nyalau 80-unit drop is recorded separately as continuing activity.",
      ms: "Pada majlis penempatan akhir Fasa II di Kabong, Sarawak Forestry Corporation berkata semua 5,000 bebola terumbu Fasa II telah ditempatkan sepanjang pantai Sarawak. Penyiapan program Fasa II pada 2027 kekal terbuka untuk pemantauan dan kajian sosioekonomi. Penempatan 80 unit di Kuala Nyalau pada Julai 2026 direkodkan berasingan sebagai aktiviti berterusan.",
    },
    sourceUrl:
      "https://www.theborneopost.com/2025/09/15/sarawak-deploys-5000-reef-balls-to-anchor-long-term-marine-conservation-blue-economy/",
  },
  {
    date: "2025-09-10",
    projectName: "RM1 Billion Paddy Infrastructure Programme",
    description: {
      en: "The Sarawak Government reported a RM1 billion allocation for the Stumbin-Bijat paddy project, covering irrigation, drainage, farm roads, and related infrastructure.",
      ms: "Kerajaan Sarawak melaporkan peruntukan RM1 bilion bagi projek padi Stumbin-Bijat yang meliputi pengairan, saliran, jalan ladang dan infrastruktur berkaitan.",
    },
    sourceUrl:
      "https://premierdept.sarawak.gov.my/web/subpage/news_view/24582/UKAS",
  },
  {
    date: "2025-06-16",
    projectName: "Baleh Hydroelectric Project",
    description: {
      en: "Reservoir impoundment was scheduled to begin in 2027 and take about two years, with project completion and power generation expected by December 2029.",
      ms: "Penakungan takungan dijadualkan bermula pada 2027 dan mengambil masa kira-kira dua tahun, dengan penyiapan projek serta penjanaan kuasa dijangka menjelang Disember 2029.",
    },
    sourceUrl:
      "https://premierdept.sarawak.gov.my/web/subpage/news_view/19825/UKAS",
  },
  {
    date: "2025-03-20",
    projectName: "Mentarang Induk Hydroelectric Project",
    description: {
      en: "PT Kayan Hydropower Nusantara said access roads were completed and restated a 2030 commercial-operation target, with financial close still pending confirmation after the earlier Q1 2026 aim.",
      ms: "PT Kayan Hydropower Nusantara menyatakan jalan akses telah siap dan menegaskan semula sasaran operasi komersial 2030, dengan penutupan kewangan masih menunggu pengesahan selepas sasaran Q1 2026 yang lebih awal.",
    },
    sourceUrl:
      "https://www.petromindo.com/news/article/kayan-hydropower-targets-q1-2026-financial-close-for-major-hydropower-project",
  },
  {
    date: "2024-11-06",
    projectName: "Selangau Pig Farming Area",
    description: {
      en: "Construction of the RM300 million Selangau Pig Farming Area began with a groundbreaking ceremony at Sungai Selabi, on a 232.69-hectare site designed for 12,000 parent stock.",
      ms: "Pembinaan Kawasan Penternakan Babi Selangau bernilai RM300 juta bermula dengan majlis pecah tanah di Sungai Selabi, di tapak seluas 232.69 hektar yang direka untuk 12,000 ternakan induk.",
    },
    sourceUrl: "https://mficord.sarawak.gov.my/web/subpage/news_view/1458",
  },
  {
    date: "2024-09-16",
    projectName: "Bintulu Bio-Algae Initial Commercial Plant",
    description: {
      en: "Ongoing Bintulu studies by SEDC Energy and PETRONAS were publicly confirmed alongside a plan to scale microalgae cultivation to 10,000 acres and support a later bio-refinery.",
      ms: "Kajian berterusan di Bintulu oleh SEDC Energy dan PETRONAS disahkan secara terbuka bersama pelan meningkatkan penanaman mikroalga kepada 10,000 ekar serta menyokong bio-penapisan pada peringkat kemudian.",
    },
    sourceUrl: "https://dayakdaily.com/premier-swak-to-build-bio-refinery-in-bintulu-once-microalgae-cultivation-on-10000-acre-site-starts/",
  },
];

function resolveUpdate(definition, language) {
  const sectors = localizeSectors(SECTORS, language);

  for (const sector of sectors) {
    const project = sector.projects?.find(
      (candidate) => candidate.name === definition.projectName
    );

    if (!project) {
      continue;
    }

    const source = project.sources?.find(
      (candidate) => candidate.url === definition.sourceUrl
    );

    if (!source) {
      throw new Error(
        `Update source not found for ${definition.projectName}: ${definition.sourceUrl}`
      );
    }

    return {
      ...definition,
      description:
        definition.description[language] || definition.description.en,
      projectDisplayName: project.displayName || project.name,
      sectorId: sector.id,
      kind: ECONOMIC_SECTOR_IDS.has(sector.id) ? "sector" : "enabler",
      sectorName: sector.name,
      sectorColor: sector.color,
      source,
    };
  }

  throw new Error(`Update project not found: ${definition.projectName}`);
}

export function getUpdateHistory(language = "en") {
  return updateDefinitions.map((definition) =>
    resolveUpdate(definition, language)
  );
}
