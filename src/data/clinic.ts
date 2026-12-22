import type {
  AppointmentReasonId,
  FaqItemId,
  TreatmentCategoryKey,
  TreatmentId,
} from '../i18n/types';

export type AccentTone = 'blue' | 'green' | 'orange' | 'pink';

/**
 * Orijinal klinik logosu (kullanıcının paylaştığı gerçek görsel).
 */
export const CLINIC_LOGO_SRC =
  '/assets/aistudio/748307027_18338719750266045_3032263573708420454_n_fb77362f.jpg';

export const CLINIC_INFO = {
  name: 'Özel Karataş Ağız ve Diş Polikliniği',
  shortName: 'Özel Karataş',
  subtitle: 'Ağız ve Diş Polikliniği',
  city: 'Gaziantep',
  district: 'Şahinbey',
  address: 'Şahintepe, 133394. Cd., 27470 Şahinbey/Gaziantep',
  openingNote: 'Açılış: 09.00',
  openingDetail:
    'Kapanış saatleri ve haftalık çalışma günleri hakkında güncel bilgi için lütfen telefonla iletişime geçiniz.',
  phones: [
    {
      label: '0530 799 42 81',
      href: 'tel:+905307994281',
      type: 'Mobil & WhatsApp',
      typeKey: 'mobile' as const,
    },
    {
      label: '0342 999 42 81',
      href: 'tel:+903429994281',
      type: 'Sabit Hat',
      typeKey: 'landline' as const,
    },
  ],
  whatsappUrl: 'https://wa.me/905307994281',
  whatsappNumberRaw: '905307994281',
  instagramUrl: 'https://www.instagram.com/karatasdental/',
  instagramHandle: '@karatasdental',
  googleMapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x1531e12dc5f44d17:0x7244c8b596a8aca1',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=%C3%96zel%20Karata%C5%9F%20A%C4%9F%C4%B1z%20ve%20Di%C5%9F%20Poliklini%C4%9Fi%20%C5%9Eahintepe%20133394.%20Cd.%20%C5%9Eahinbey%20Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_dental_clinic_1797889488770.jpg',
  reception: '/src/assets/images/clinic_reception_1797889487290.jpg',
  implant: '/src/assets/images/treatment_implant_1797889490305.jpg',
  canal: '/src/assets/images/treatment_canal_1797890208599.jpg',
  whitening: '/src/assets/images/treatment_whitening_1797889489348.jpg',
  zirconia: '/src/assets/images/treatment_zirconia_1797889489689.jpg',
  filling: '/src/assets/images/treatment_filling_1797890207418.jpg',
  scaling: '/src/assets/images/treatment_scaling_1797890209034.jpg',
  orthodontics: '/src/assets/images/treatment_orthodontics_1797889488773.jpg',
  wisdom: '/src/assets/images/treatment_wisdom_1797890209372.jpg',
} as const;

export interface BeforeAfterCase {
  id: 'ba-1' | 'ba-2' | 'ba-3' | 'ba-4';
  label: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  note: string;
  accent: AccentTone;
}

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'ba-1',
    label: 'Örnek 01',
    title: 'Ön Bölge Estetik Restorasyon',
    imageSrc:
      '/assets/aistudio/Sa_l_kl__di_ler___mutlu_g_l__ler_____estetikdi_hekimli_i___smile__dentist__laminedi___prosthodon_ba71e97f.jpg',
    imageAlt:
      'Ön dişlerde aralık ve renk farklılığının işlem öncesi ve sonrası karşılaştırma fotoğrafı',
    note: 'Üst: işlem öncesi görünüm · Alt: uygulama sonrası görünüm',
    accent: 'blue',
  },
  {
    id: 'ba-2',
    label: 'Örnek 02',
    title: 'Eksik Diş ve Gülüş Planlaması',
    imageSrc:
      '/assets/aistudio/621830331_18071727461138248_8254991243418343728_n_7ffc191f.jpg',
    imageAlt:
      'Üst çene ön bölge eksik dişlerin işlem öncesi, sonrası ve yan açı görünümü',
    note: 'Üst sol: işlem öncesi · Üst sağ ve alt: uygulama sonrası',
    accent: 'green',
  },
  {
    id: 'ba-3',
    label: 'Örnek 03',
    title: 'Renk ve Form Uyumlaması',
    imageSrc:
      '/assets/aistudio/658078914_18331637800217206_995380110996308188_n_f0ae456c.jpg',
    imageAlt:
      'Ön dişlerde renklenme ve aşınmanın işlem öncesi ve sonrası karşılaştırma fotoğrafı',
    note: 'Üst: işlem öncesi görünüm · Alt: uygulama sonrası görünüm',
    accent: 'orange',
  },
  {
    id: 'ba-4',
    label: 'Örnek 04',
    title: 'Üst ve Alt Çene Protetik Yenileme',
    imageSrc:
      '/assets/aistudio/Sizinde_hayat_n_z__de_i_tirilelim._SOLA_KAYDIR..__estetikdi_hekimi_porselen_Ba_ar_l_di_hekimi_g__13b69266.jpg',
    imageAlt:
      'Yaygın diş eksikliği ve aşınmasının işlem öncesi ve sonrası karşılaştırma fotoğrafı',
    note: 'Üst: işlem öncesi görünüm · Alt: uygulama sonrası görünüm',
    accent: 'pink',
  },
];

export interface ClinicVideo {
  id: 'vid-1' | 'vid-2' | 'vid-3';
  label: string;
  title: string;
  description: string;
  src: string;
  accent: AccentTone;
}

export const CLINIC_VIDEOS: ClinicVideo[] = [
  {
    id: 'vid-1',
    label: 'Video 01',
    title: 'Diş Eti ve Restorasyon Hazırlığı',
    description: 'Diş eti sınırı ve restorasyon öncesi hassas hazırlık aşaması.',
    src: '/assets/aistudio/1222_fc2b9747.mp4',
    accent: 'blue',
  },
  {
    id: 'vid-2',
    label: 'Video 02',
    title: 'Klinik Muayene ve Değerlendirme',
    description: 'Diş eti kenarındaki yapısal durumun yakın klinik incelemesi.',
    src: '/assets/aistudio/1222__1__c3c8c293.mp4',
    accent: 'green',
  },
  {
    id: 'vid-3',
    label: 'Video 03',
    title: 'İmplant ve Ölçü Aşaması',
    description: 'Üst çene implant üstü ölçü alma sürecinden klinik kesit.',
    src: '/assets/aistudio/1222_1__9ae2ca0b.mp4',
    accent: 'blue',
  },
];

export interface TrustPillar {
  id: 'patient-focus' | 'hygiene' | 'communication' | 'warm-service';
  title: string;
  description: string;
  accent: AccentTone;
  icon: 'heart' | 'shield' | 'message' | 'smile';
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'patient-focus',
    title: 'Hasta Odaklı Yaklaşım',
    description:
      'Her bireyin ağız ve diş yapısı farklıdır. Beklentilerinizi dinleyerek ihtiyaçlarınıza uygun bir değerlendirme süreci yürütürüz.',
    accent: 'blue',
    icon: 'heart',
  },
  {
    id: 'hygiene',
    title: 'Hijyen ve Özen',
    description:
      'Muayene ve tedavi ortamımızda temizlik, düzen ve özenli çalışma ilkelerini her hastamız için aynı titizlikle uygularız.',
    accent: 'green',
    icon: 'shield',
  },
  {
    id: 'communication',
    title: 'Bilgilendirici İletişim',
    description:
      'Uygulama öncesinde ve sürecin her aşamasında merak ettiğiniz soruları açık, anlaşılır ve sade bir dille yanıtlarız.',
    accent: 'orange',
    icon: 'message',
  },
  {
    id: 'warm-service',
    title: 'Güler Yüzlü Hizmet',
    description:
      'Diş hekimi ziyaretinin rahat ve huzurlu geçmesi için samimi, saygılı ve sakin bir karşılama ortamı sunarız.',
    accent: 'pink',
    icon: 'smile',
  },
];

export type TreatmentCategory = TreatmentCategoryKey;

export interface TreatmentItem {
  id: TreatmentId;
  title: string;
  shortDescription: string;
  detailDescription: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  accent: AccentTone;
  imageSrc: string;
  imageAlt: string;
}

export const TREATMENT_CATEGORIES: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'estetik-koruyucu', label: 'Estetik ve Koruyucu' },
  { id: 'restoratif-ortodonti', label: 'Restoratif ve Ortodonti' },
  { id: 'implant-cerrahi', label: 'İmplant ve Cerrahi' },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implant',
    title: 'İmplant Tedavisi',
    shortDescription:
      'Eksik dişlerin yerine çene kemiğiyle uyumlu destek sağlayan sabit diş uygulamaları hakkında genel bilgilendirme.',
    detailDescription:
      'Diş eksikliği durumlarında çene kemiğinin yapısı ve genel ağız sağlığı değerlendirilerek planlanan modern tedavi seçeneklerinden biridir. Uygunluk, hekim muayenesi sonrası belirlenir.',
    category: 'implant-cerrahi',
    categoryLabel: 'İmplant ve Cerrahi',
    accent: 'blue',
    imageSrc: CLINIC_IMAGES.implant,
    imageAlt: 'Diş implantı ve porselen kron maketi, sade klinik natürmort',
  },
  {
    id: 'canal',
    title: 'Kanal Tedavisi',
    shortDescription:
      'Derin çürük veya hassasiyet nedeniyle etkilenen dişin kök kanallarının temizlenip korunmasını amaçlayan uygulama.',
    detailDescription:
      'Dişin doğal yapısını korumayı hedefleyen kanal tedavisi, kök içerisindeki dokuların özenle temizlenmesi ve uygun dolgu materyali ile kapatılması aşamalarını kapsar.',
    category: 'restoratif-ortodonti',
    categoryLabel: 'Restoratif ve Ortodonti',
    accent: 'orange',
    imageSrc: CLINIC_IMAGES.canal,
    imageAlt: 'Cam diş modeli ve hassas endodontik kanal tedavisi aletleri',
  },
  {
    id: 'whitening',
    title: 'Diş Beyazlatma',
    shortDescription:
      'Zamanla oluşan renklenmelerin hekim kontrolünde açılmasına yönelik estetik ağız bakım uygulaması.',
    detailDescription:
      'Mine yapısı ve diş eti sağlığı incelendikten sonra planlanan beyazlatma işlemleri, kişinin doğal diş tonu göz önünde bulundurularak uygulanır.',
    category: 'estetik-koruyucu',
    categoryLabel: 'Estetik ve Koruyucu',
    accent: 'pink',
    imageSrc: CLINIC_IMAGES.whitening,
    imageAlt: 'Diş renk skalası ve doğal gün ışığında temiz klinik yüzeyi',
  },
  {
    id: 'zirconia',
    title: 'Zirkonyum Kaplama',
    shortDescription:
      'Dayanıklılığı ve doğal ışık geçirgenliğiyle bilinen metal desteksiz seramik restorasyon seçeneği.',
    detailDescription:
      'Diş formu ve rengi açısından doğal görünümü destekleyen zirkonyum kaplamalar, çiğneme fonksiyonu ve estetik uyum birlikte değerlendirilerek planlanır.',
    category: 'estetik-koruyucu',
    categoryLabel: 'Estetik ve Koruyucu',
    accent: 'blue',
    imageSrc: CLINIC_IMAGES.zirconia,
    imageAlt: 'Doğal ışıklı stüdyo ortamında zirkonyum seramik diş kronları',
  },
  {
    id: 'filling',
    title: 'Diş Dolgusu',
    shortDescription:
      'Çürük veya kırık sonucu oluşan madde kaybının diş rengiyle uyumlu materyallerle onarılması.',
    detailDescription:
      'Erken dönemde fark edilen çürüklerde diş dokusunu korumak ve çiğneme konforunu geri kazandırmak amacıyla uygulanan temel restoratif işlemdir.',
    category: 'restoratif-ortodonti',
    categoryLabel: 'Restoratif ve Ortodonti',
    accent: 'green',
    imageSrc: CLINIC_IMAGES.filling,
    imageAlt: 'Estetik kompozit ve seramik dolgu bloğu ile diş aynası',
  },
  {
    id: 'scaling',
    title: 'Diş Taşı Temizliği',
    shortDescription:
      'Diş yüzeyinde ve diş eti hattında biriken tartarların nazikçe uzaklaştırılmasına yönelik koruyucu bakım.',
    detailDescription:
      'Düzenli ağız bakımını destekleyen diş taşı temizliği, diş eti sağlığının korunmasına ve ağız hijyeninin sürdürülebilir olmasına yardımcı olur.',
    category: 'estetik-koruyucu',
    categoryLabel: 'Estetik ve Koruyucu',
    accent: 'green',
    imageSrc: CLINIC_IMAGES.scaling,
    imageAlt: 'Diş taşı temizliği için hijyenik ayna ve el aleti, doğal gün ışığı',
  },
  {
    id: 'orthodontics',
    title: 'Ortodonti / Diş Teli',
    shortDescription:
      'Diş çapraşıklıkları ve çene kapanış ilişkilerinin düzenli hale getirilmesini hedefleyen tedavi yaklaşımı.',
    detailDescription:
      'Sabit braket sistemleri veya şeffaf plak seçenekleri, kişinin yaşı ve ağız yapısına göre yapılan ortodontik değerlendirme sonrasında şekillenir.',
    category: 'restoratif-ortodonti',
    categoryLabel: 'Restoratif ve Ortodonti',
    accent: 'blue',
    imageSrc: CLINIC_IMAGES.orthodontics,
    imageAlt: 'Açık renk seramik tepsi üzerinde şeffaf ortodontik plak',
  },
  {
    id: 'wisdom',
    title: "20'lik Diş Çekimi",
    shortDescription:
      'Gömülü, yarı gömülü veya çevre dişlere baskı yapan yirmilik dişlerin hekim değerlendirmesiyle çekimi.',
    detailDescription:
      'Ağrı, sıkışma veya konum bozukluğu oluşturan yirmilik dişlerde, röntgen ve klinik muayene bulguları eşliğinde güvenli çekim planlaması yapılır.',
    category: 'implant-cerrahi',
    categoryLabel: 'İmplant ve Cerrahi',
    accent: 'pink',
    imageSrc: CLINIC_IMAGES.wisdom,
    imageAlt: 'Panoramik diş röntgeni ve çene modeli üzerinde 20lik diş değerlendirmesi',
  },
];

export interface DoctorProfile {
  id: 'oguzhan-bozbas' | 'ayse-bozbas';
  name: string;
  title: string;
  initials: string;
  accent: AccentTone;
  photoUrl?: string;
  photoAlt: string;
  note: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'oguzhan-bozbas',
    name: 'Dt. Oğuzhan Bozbaş',
    title: 'Diş Hekimi',
    initials: 'OB',
    accent: 'blue',
    photoUrl:
      '/assets/aistudio/Gemini_Generated_Image_30276e9d14dd05fb_e3e93689.jpeg',
    photoAlt: 'Dt. Oğuzhan Bozbaş portresi',
    note: 'Ağız ve diş sağlığı değerlendirmelerinde hastayı sürece dahil eden, açık ve bilgilendirici bir iletişim yaklaşımı benimsemektedir.',
  },
  {
    id: 'ayse-bozbas',
    name: 'Dt. Ayşe Bozbaş',
    title: 'Diş Hekimi',
    initials: 'AB',
    accent: 'green',
    photoUrl:
      '/assets/aistudio/Gemini_Generated_Image_0bcadb6c630d4a93_b168e28f.jpeg',
    photoAlt: 'Dt. Ayşe Bozbaş portresi',
    note: 'Tedavi sürecinin her adımında hasta konforu, hijyen ve sakin bir klinik deneyimi ön planda tutmaktadır.',
  },
];

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: '4,6',
  scale: '5',
  totalCount: 228,
  note: 'Aşağıda Google yorumları arasından seçilen 5 yıldızlı yorumlar paylaşılmıştır. Google platformunda yorumlar "doğrulanmamıştır" olarak belirtilmektedir.',
} as const;

export interface ReviewItem {
  id: string;
  author: string;
  rating: 5;
  relativeDate: string;
  sourceLabel: string;
  quote: string;
  accent: AccentTone;
}

export const PATIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Yusuf Mustafa Gürakın',
    rating: 5,
    relativeDate: '5 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'İmplant süreci başta beni endişelendiriyordu ancak kliniğin hijyeni ve ekibin detaylı bilgilendirmesi sayesinde içim çok rahat etti. Hem tedavi sürecinde çok …',
    accent: 'blue',
  },
  {
    id: 'r2',
    author: 'Zeynep Dağ',
    rating: 5,
    relativeDate: '1 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Ben dişçiden o kadar korkarımki Oğuzhan hocam benimle çok ilgilendi dişime inpilant ve kanal tedavisi yapti sıfır agzi.cok memnun kaldım iyiki böyle güzel doktorlarımız var herkese tavsiye ederim',
    accent: 'pink',
  },
  {
    id: 'r3',
    author: 'Emre Ercan',
    rating: 5,
    relativeDate: '2 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'İmplant yaptırdım gayet memnunum hekime çok teşekkür ediyorum iyileşme sürecinde de ilgileri ve her telefonuma cevap vermeleri ile çok memnun kaldım',
    accent: 'blue',
  },
  {
    id: 'r4',
    author: 'Ahmet Savcılı',
    rating: 5,
    relativeDate: '2 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Diş teli tedavisi görüyorum ve tedavim daha tam olarak bitmeden gözle görülür bir düzelme oldu ilgileri ve hizmetleri için teşekkür ederizz',
    accent: 'orange',
  },
  {
    id: 'r5',
    author: 'Rıdvan yavuz',
    rating: 5,
    relativeDate: '3 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Dün akşam İstanbul dan Gaziantep e geldim. Çok kötü bir diş ağrısı sebebi ile kapanma saatine yakın aradım hemen gelin bakalım dediler. 1 kanal tedavisi …',
    accent: 'green',
  },
  {
    id: 'r6',
    author: 'elif akkurt',
    rating: 5,
    relativeDate: '3 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      "Ziya hoca ve Asistani Şevval Hnm'a çok çok teşekkür ederim. Tercih edilebilecek en iyi Hekim,En Îyî Asistan.Diş hassasiyetimi büyük oranda giderdi. Ve korkumu, tedirginliğimi anlayışla karşıladı. Hocamızın eli hafif ve hızlıydı ağrısız sızısız atlattık.",
    accent: 'orange',
  },
  {
    id: 'r7',
    author: 'Tunahan Albayram',
    rating: 5,
    relativeDate: '5 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Merhabalar burada 2-3 defa kanal tedavisi oldum ,birçok hekimin çekilmesi gerekiyor dediği dişlerimi tedavi ettiler, yıllardır ağrısız şekilde kullanıyorum …',
    accent: 'green',
  },
  {
    id: 'r8',
    author: 'Yağmur Aydin',
    rating: 5,
    relativeDate: '3 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Akşam şiddetli bir diş ağrısıyla gittim ziya hoca ve asistanı şevval hanım çok ilgiliydiler sağolsunlar ertesi gün tekrar arayıp ağrı durumumu sordular kendilerine çok teşekkür ederim işini hakkıyla yapan sayılı kişilerdenler',
    accent: 'pink',
  },
  {
    id: 'r9',
    author: 'Mustafa Özdemir',
    rating: 5,
    relativeDate: '5 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Diş hekimi korkumu yenmeme yardımcı oldular ,ağrisiz bir tedavi süreci geçirdim doktorların ilgisi çok iyiydi',
    accent: 'blue',
  },
  {
    id: 'r10',
    author: 'fatih altın',
    rating: 5,
    relativeDate: '2 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      '20 lik diş çekimimde itina ile çalışan Gülben hocama ve Oğuzhan hocaya teşekkürler',
    accent: 'green',
  },
  {
    id: 'r11',
    author: 'Elanur Yılmaz',
    rating: 5,
    relativeDate: '2 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Gülben hocaya teşekkür ediyoruz, eli çok hafif, işinde çok başarılı ve gayet nazik ve ilgiliydi.',
    accent: 'pink',
  },
  {
    id: 'r12',
    author: 'Yıldız kurt',
    rating: 5,
    relativeDate: '9 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      '20lik diş çekimi için başvurdum , Oğuzhan bey benimle ilgilendi sanki normal diş çekimi gibi atlattım , sonradan da öğrendim ki cerrahi 20 liklerde çok deneyimliymiş zaten . basarilarinin devamini dilerim',
    accent: 'orange',
  },
  {
    id: 'r13',
    author: 'Oguzhan Gunes',
    rating: 5,
    relativeDate: '7 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Başta Oğuzhan hoca olmak üzere diğer doktor Ayşe hoca ve Gülben Hoca yave çalışma arkadaşları ilgili idi …',
    accent: 'blue',
  },
  {
    id: 'r14',
    author: 'Barış Evren',
    rating: 5,
    relativeDate: '2 ay önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Gülben hocaya ilgisi ve emeği için teşekkür ederim. Gönül rahatlığıyla gidebilirsiniz.',
    accent: 'green',
  },
  {
    id: 'r15',
    author: 'Hasene Köse',
    rating: 5,
    relativeDate: '2 yıl önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Kanal tedavisi yaptırdım çok memnun kaldım ağrısız bi işlemdi, çalışanlar güler yüzlü aynı zaman da temiz steril bir ortamdı.',
    accent: 'pink',
  },
  {
    id: 'r16',
    author: 'Simay Kaynak',
    rating: 5,
    relativeDate: '2 yıl önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Geçtiğimiz günlerde kanal tedavisi ve dolgu işlemi yaptırmıştım korkum olmasına rağmen ne acı çektim ne de bir sorun yaşadım çok memnun kaldım verdiğim para helal olsun',
    accent: 'orange',
  },
  {
    id: 'r17',
    author: 'Esra Şimşek',
    rating: 5,
    relativeDate: '5 yıl önce',
    sourceLabel: 'Google Yorumları',
    quote:
      '20lik diş çektirmeye korkarak gittim. Ama Oğuzhan Hoca sayesinde hiç hissetmedim bile eli çok hafif ve işinde profesyonel. Klinik çalışanları da güleryüzlü ve ilgili herkese tavsiye ederim.',
    accent: 'blue',
  },
  {
    id: 'r18',
    author: 'Büşra Geysoğlu',
    rating: 5,
    relativeDate: '4 yıl önce',
    sourceLabel: 'Google Yorumları',
    quote:
      'Oğuzhan hocam sayesinde sıfır ağrıyla implant ve diğer tedavilerimi yaptırdım.Kendisiyle tanıştığımızdan beri diş ağrısını unuttuk,aile doktorumuz oldu.Kendisine ve ekinine teşekkür ederim.',
    accent: 'green',
  },
];

export const NAV_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#tedavilerimiz', label: 'Tedaviler' },
  { href: '#oncesi-sonrasi', label: 'Öncesi / Sonrası' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#doktorlarimiz', label: 'Doktorlar' },
  { href: '#iletisim', label: 'İletişim' },
] as const;

export const APPOINTMENT_REASON_IDS: AppointmentReasonId[] = [
  'general',
  'implant',
  'canal',
  'whitening',
  'zirconia',
  'filling',
  'scaling',
  'orthodontics',
  'wisdom',
  'other',
];

export const APPOINTMENT_REASONS = [
  'Genel Muayene / Kontrol',
  'İmplant Tedavisi',
  'Kanal Tedavisi',
  'Diş Beyazlatma',
  'Zirkonyum Kaplama',
  'Diş Dolgusu',
  'Diş Taşı Temizliği',
  'Ortodonti / Diş Teli',
  "20'lik Diş Çekimi",
  'Diğer / Bilmiyorum',
] as const;

export const APPOINTMENT_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
] as const;

export const ACCENT_STYLES: Record<
  AccentTone,
  {
    text: string;
    softBg: string;
    topLine: string;
    border: string;
    dot: string;
  }
> = {
  blue: {
    text: 'text-[#104E8B]',
    softBg: 'bg-[#EBF2F9]',
    topLine: 'bg-[#104E8B]',
    border: 'border-[#B5CAE2]',
    dot: 'bg-[#104E8B]',
  },
  green: {
    text: 'text-[#0B3B6B]',
    softBg: 'bg-[#F0F5FA]',
    topLine: 'bg-[#2C72B8]',
    border: 'border-[#C6D6E8]',
    dot: 'bg-[#2C72B8]',
  },
  orange: {
    text: 'text-[#104E8B]',
    softBg: 'bg-[#EBF2F9]',
    topLine: 'bg-[#1560A8]',
    border: 'border-[#B5CAE2]',
    dot: 'bg-[#1560A8]',
  },
  pink: {
    text: 'text-[#0B3B6B]',
    softBg: 'bg-[#F0F5FA]',
    topLine: 'bg-[#5B9AD6]',
    border: 'border-[#C6D6E8]',
    dot: 'bg-[#5B9AD6]',
  },
};

export const FAQ_ITEM_IDS: FaqItemId[] = [
  'first-visit',
  'pain',
  'implant-duration',
  'canal-sessions',
  'walk-in',
  'children',
  'treatments-offered',
  'location-access',
];
