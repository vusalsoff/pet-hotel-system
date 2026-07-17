// --- MULTI-LANGUAGE (i18n) DICTIONARY ---
const translations = {
    az: {
        nav_home: "Ana Səhifə", nav_about: "Haqqımızda", nav_services: "Xidmətlər",
        nav_gallery: "Görülən İşlər", nav_pricing: "Qiymətlər", nav_booking: "Rezervasiya",
        nav_dashboard: "Canlı İzləmə", nav_faq: "Ətraflı", btn_reserve_nav: "Rezervasiya Et",
        hero_tag: "Ev Heyvanınız Üçün 5 Ulduzlu Tətil",
        hero_title: "Siz Tətildə Olarkən Dostunuz <span>Təhlükəsiz və Xoşbəxtdir</span>",
        hero_desc: "İt, pişik və bütün ev heyvanlarınız üçün lüks qonaqlama, qida, peşəkar baytar nəzarəti və canlı izləmə imkanı təqdim edən premium pet resort.",
        btn_reserve_now: "İndi Yer Ayır", btn_discover: "Xidmətləri Kəşf Et",
        float1_title: "150+ Aktiv Qonaq", float1_desc: "Hazırda hotelimizdə qalan dostlarımız",
        float2_title: "Canlı Yayım Aktivdir", float2_desc: "7/24 kəsintisiz HD izləmə",
        sec_about_sub: "Haqqımızda", sec_about_title: "Biz Kimik?", sec_about_desc: "Heyvanlara olan sevgimizi peşəkarlıqla birləşdirərək ölkənin ən yaxşı pet otelini yaratdıq.",
        about_h3: "Sevgi və Güvənin Ünvanı",
        about_p1: "Dostum olaraq missiyamız siz səyahətdə və ya işdə olarkən sevimli dostlarınızın özlərini evindəki kimi hiss etməsini təmin etməkdir.",
        about_p2: "Təcrübəli baxıcılarımız, sertifikatlı baytarlarımız və xüsusi hazırlanmış əyləncə sahələrimizlə heyvanlarınız üçün yalnız bir 'qonaqlama' deyil, əsl 'tətil' təcrübəsi təqdim edirik.",
        about_f1: "10+ İllik Təcrübə", about_f2: "24/7 Baytar Nəzarəti", about_f3: "Ekoloji Təmiz Mühit",
        sec_serv_sub: "Üstünlüklərimiz", sec_serv_title: "Niyə Dostum?", sec_serv_desc: "Dostunuzun hotelimizdə keçirdiyi hər anın komfortlu, sağlam və əyləncəli keçməsi üçün hər bir detalı düşündük.",
        serv1_title: "Lüks Qonaqlama", serv1_desc: "Hər ev heyvanına özəl isitməli/kondisionerli otaqlar, antibakterial yataqlar və gigiyenik yaşam sahələri.",
        serv2_title: "Premium Qidalanma", serv2_desc: "Baytar təsdiqli özəl yeməklər, təzə su bulaqları və dostunuzun pəhrizinə uyğun xüsusi paylar.",
        serv3_title: "Oyun və Əyləncə", serv3_desc: "Geniş çəmənlik bağçamızda fərdi və ya qrup halında mütəxəssis təlimçi yoldaşlığında oyun saatları.",
        serv4_title: "Baytar Nəzarəti", serv4_desc: "7/24 sağlamlıq izləmə, rutin yoxlamalar, təcili vəziyyət dəstəyi və fərdi dərman təqibi.",
        sec_gal_sub: "Görülən İşlər", sec_gal_title: "Xoşbəxt Dostlarımız", sec_gal_desc: "Bizimlə tətil edən bəzi sevimli qonaqlarımızın ən gözəl anları.",
        sec_price_sub: "Qiymətlər", sec_price_title: "Qonaqlama Paketləri", sec_price_desc: "Büdcənizə və dostunuzun ehtiyaclarına ən uyğun olan paketi seçin.",
        pkg1_title: "Standart Otaq", per_day: " / gün", pkg1_f1: "Rahat Fərdi Bölmə", pkg1_f2: "Standart Premium Yemək", pkg1_f3: "Gündə 2 Dəfə Bağça Gəzintisi", pkg1_f4: "Canlı Kamera Yoxdur", btn_choose: "Bunu Seç",
        badge_popular: "Ən Çox Seçilən", pkg2_title: "Deluxe Otaq", pkg2_f1: "Geniş Özəl Otaq", pkg2_f2: "Premium Quru və Yaş Yem", pkg2_f3: "Gündə 4 Dəfə Oyun Saatı", pkg2_f4: "Gündəlik Şəkil Göndərimi",
        badge_royal: "Kraliyyət", pkg3_title: "VIP Royal Otaq", pkg3_f1: "Kameralı Nəhəng Otaq", pkg3_f2: "Özəl Pəhriz Proqramı", pkg3_f3: "7/24 Fərdi Diqqət və Oyun", pkg3_f4: "Pulsuz Spa və Qulluq", badge_eco: "Ekonomik",
        sec_book_sub: "Rezervasiya", sec_book_title: "Yerinizi İndi Ayırın",
        step1: "Dostumuz", step2: "Tarixlər", step3: "Xidmətlər", step4: "Özət",
        s1_title: "Sevimli Dostumuzu Tanıyalım", s1_desc: "Ona ən uyğun otağı və baxımı təqdim edə bilməyimiz üçün əsas məlumatları daxil edin.",
        lbl_pet_type: "Heyvan Növü", pet_dog: "İt", pet_cat: "Pişik", pet_bird: "Quş", pet_other: "Digər",
        lbl_pet_name: "Onun Adı nədir?", lbl_pet_breed: "Cinsi / Növü", lbl_pet_age: "Yaşı (İl)", lbl_owner_phone: "Telefon Nömrəniz",
        s2_title: "Qonaqlama Tarixləri", s2_desc: "Giriş və çıxış tarixlərini təyin edin, varsa xüsusi ehtiyacları qeyd edin.",
        lbl_checkin: "Giriş Tarixi (Check-in)", lbl_checkout: "Çıxış Tarixi (Check-out)", lbl_notes: "Qidalanma, Sağlamlıq və Xüsusi Qeydlər",
        s3_title: "Konsept və Əlavə Xidmətlər", s3_desc: "Dostunuz üçün ən uyğun paketi və əlavə konfort xidmətlərini seçin.",
        lbl_pkg_select: "Qonaqlama Paketi Seçin", lbl_addons: "Əlavə Üstünlüklər",
        addon1_title: "7/24 Canlı HD Kamera Çıxışı", addon1_desc: "Tətbiq üzərindən canlı izləyin.", addon1_price: "+10 ₼ / Gün",
        addon2_title: "Pet Spa və Qulluq", addon2_desc: "Dırnaq kəsimi, yuyulma və daranma.", addon2_price: "+30 ₼ (Tək Səfər)",
        addon3_title: "Baytar Müayinəsi və Check-up", addon3_desc: "Giriş və çıxışda ümumi yoxlama.", addon3_price: "+40 ₼ (Tək Səfər)",
        s4_title: "Rezervasiya Özəti", s4_desc: "Məlumatları yoxlayın və rezervasiyanı təsdiqləyin.",
        sum_title: "Məlumatlar", sum_pet: "Ev Heyvanı:", sum_dates: "Tarixlər:", sum_room: "Seçilən Otaq:", sum_addons: "Əlavə Xidmətlər:",
        sum_total_title: "Hesablanan Yekun Məbləğ", sum_info: "Ödəniş hotelə girişdə nəğd və ya kart ilə ediləcəkdir.",
        btn_prev: "Geri", btn_next: "İrəli",
        dash_sub: "Canlı İzləmə Sistemi", dash_desc: "Aşağıdakı paneldən dostunuzu canlı izləyə, vəziyyətini yoxlaya və baxıcılara tapşırıq verə bilərsiniz.",
        dash_cam_title: "Otaq Canlı Yayımı", badge_live: "CANLI", dash_status_title: "Anlıq Keyfiyyət Göstəriciləri",
        status_food: "Toxluq", status_happy: "Xoşbəxtlik", status_energy: "Enerji",
        dash_action_title: "Baxıcı ilə Əlaqə", btn_treat: "Ödül Yeməyi Ver", btn_play: "Oyun Sahəsinə Çıxar", btn_rest: "Dincəlt",
        dash_timeline_title: "Günlük Fəaliyyət Jurnalı",
        sec_faq_sub: "Ətraflı Məlumat", sec_faq_title: "Maraqlandıran Məsələlər",
        faq1_q: "Heyvanımı gətirərkən nələr lazımdır?", faq1_a: "Peyvənd pasportu mütləqdir. Öyrəşdiyi yemi, ən sevdiyi oyuncağı gətirə bilərsiniz. Bu, adaptasiyanı asanlaşdırır.",
        faq2_q: "Kameraya necə qoşulacağam?", faq2_a: "Rezervasiya təsdiqləndikdən sonra sizə SMS/E-poçt ilə canlı izləmə linki göndəriləcək. Həmçinin saytdakı Canlı İzləmə panelindən də baxa bilərsiniz.",
        faq3_q: "Təcili hallarda nə edirsiniz?", faq3_a: "7/24 baytarımız mövcuddur. Hər hansı bir problemdə ilk müdaxilə edilir və dərhal sizinlə əlaqə saxlanılır.",
        footer_copy: "&copy; 2026 Bütün Hüquqlar Qorunur.",
        msg_err_empty: "Zəhmət olmasa, dostumuzun bütün məlumatlarını doldurun.",
        msg_err_dates: "Zəhmət olmasa, giriş və çıxış tarixlərini seçin.",
        msg_err_date_logic: "Çıxış tarixi giriş tarixindən əvvəl ola bilməz.",
        msg_loading: "Məlumatlar yoxlanılır...",
        msg_confirm: "Təsdiqlə və Canlı İzlə",
        msg_success: "Rezervasiya Uğurla Tamamlandı!",
        sim_treat_msg: "Ödül yeməyi istəyiniz qəbul edildi! Ləzzətli biskvitini yedi. 🍖",
        sim_play_msg: "Oyun saatı istəyiniz qəbul edildi! Həyətə çıxarıldı. 🎾",
        sim_rest_msg: "Dincəlmək üçün otağına alındı. İşıqlar zəiflədildi. 😴"
    },
    tr: {
        nav_home: "Ana Sayfa", nav_about: "Hakkımızda", nav_services: "Hizmetler",
        nav_gallery: "Galeri", nav_pricing: "Fiyatlar", nav_booking: "Rezervasyon",
        nav_dashboard: "Canlı Takip", nav_faq: "Detaylar", btn_reserve_nav: "Rezervasyon Yap",
        hero_tag: "Evcil Hayvanınız İçin 5 Yıldızlı Tatil",
        hero_title: "Siz Tatildeyken Dostunuz <span>Güvende ve Mutlu</span>",
        hero_desc: "Kedi, köpek ve tüm evcil hayvanlarınız için lüks konaklama, gurme beslenme, profesyonel veteriner kontrolü sunan premium pet resort.",
        btn_reserve_now: "Hemen Yer Ayırt", btn_discover: "Hizmetleri Keşfet",
        float1_title: "150+ Aktif Konuk", float1_desc: "Şu an otelimizde kalan dostlarımız",
        float2_title: "Canlı Yayın Aktif", float2_desc: "7/24 kesintisiz HD izleme",
        sec_about_sub: "Hakkımızda", sec_about_title: "Biz Kimiz?", sec_about_desc: "Hayvanlara olan sevgimizi profesyonellikle birleştirerek ülkenin en iyi pet otelini yarattık.",
        about_h3: "Sevgi ve Güvenin Adresi",
        about_p1: "Dostum olarak misyonumuz, siz seyahatteyken sevimli dostlarınızın kendilerini evlerinde gibi hissetmelerini sağlamaktır.",
        about_p2: "Deneyimli bakıcılarımız ve veterinerlerimizle hayvanlarınız için sadece bir 'konaklama' değil, gerçek bir 'tatil' deneyimi sunuyoruz.",
        about_f1: "10+ Yıllık Deneyim", about_f2: "24/7 Veteriner Kontrolü", about_f3: "Ekolojik Temiz Ortam",
        sec_serv_sub: "Ayrıcalıklarımız", sec_serv_title: "Neden Dostum?", sec_serv_desc: "Dostunuzun otelimizde geçirdiği her anın konforlu, sağlıklı ve eğlenceli geçmesi için her ayrıntıyı düşündük.",
        serv1_title: "Lüks Konaklama", serv1_desc: "Her evcil hayvana özel ısıtmalı/klimalı odalar, antibakteriyel yataklar ve hijyenik yaşam alanları.",
        serv2_title: "Gurme Beslenme", serv2_desc: "Veteriner onaylı özel mamalar, taze su pınarları ve dostunuzun diyetine özel öğünler.",
        serv3_title: "Oyun & Aktivite", serv3_desc: "Geniş çim bahçemizde bireysel veya grup halinde uzman eğitmen eşliğinde oyun saatleri.",
        serv4_title: "Veteriner Kontrolü", serv4_desc: "7/24 sağlık izleme, rutin kontroller, acil durum desteği ve kişisel ilaç takibi.",
        sec_gal_sub: "Galeri", sec_gal_title: "Mutlu Dostlarımız", sec_gal_desc: "Bizimle tatil yapan bazı sevimli misafirlerimizin en güzel anları.",
        sec_price_sub: "Fiyatlar", sec_price_title: "Konaklama Paketleri", sec_price_desc: "Bütçenize ve dostunuzun ihtiyaçlarına en uygun paketi seçin.",
        pkg1_title: "Standart Suite", per_day: " / gün", pkg1_f1: "Rahat Kişisel Bölme", pkg1_f2: "Standart Premium Mama", pkg1_f3: "Günde 2 Kez Bahçe Gezisi", pkg1_f4: "Canlı Kamera Yok", btn_choose: "Bunu Seç",
        badge_popular: "En Popüler", pkg2_title: "Deluxe Oda", pkg2_f1: "Geniş Özel Suite", pkg2_f2: "Premium Kuru ve Yaş Mama", pkg2_f3: "Günde 4 Kez Oyun Saati", pkg2_f4: "Günlük Fotoğraf Gönderimi",
        badge_royal: "Kraliyet", pkg3_title: "VIP Royal Suite", pkg3_f1: "Kameralı Dev Suite", pkg3_f2: "Özel Diyet Programı", pkg3_f3: "7/24 Bireysel İlgi & Oyun", pkg3_f4: "Ücretsiz Spa & Grooming", badge_eco: "Ekonomik",
        sec_book_sub: "Rezervasyon", sec_book_title: "Yerinizi Hemen Ayırtın",
        step1: "Dostumuz", step2: "Tarihler", step3: "Hizmetler", step4: "Özet",
        s1_title: "Sevimli Dostumuzu Tanıyalım", s1_desc: "Ona en uygun odayı ve bakımı sunabilmemiz için temel bilgileri girin.",
        lbl_pet_type: "Evcil Hayvan Türü", pet_dog: "Köpek", pet_cat: "Kedi", pet_bird: "Kuş", pet_other: "Diğer",
        lbl_pet_name: "Onun Adı nedir?", lbl_pet_breed: "Irkı / Cinsi", lbl_pet_age: "Yaşı (Yıl)", lbl_owner_phone: "Telefon Numaranız",
        s2_title: "Konaklama Tarihleri", s2_desc: "Giriş ve çıkış tarihlerini belirleyin, varsa özel gereksinimleri not edin.",
        lbl_checkin: "Giriş Tarihi (Check-in)", lbl_checkout: "Çıkış Tarihi (Check-out)", lbl_notes: "Beslenme, Sağlık ve Özel Notlar",
        s3_title: "Konsept ve Ekstra Hizmetler", s3_desc: "Dostunuz için en uygun paketi ve ekstra hizmetleri seçin.",
        lbl_pkg_select: "Konaklama Paketi Seçin", lbl_addons: "Ekstra Ayrıcalıklar",
        addon1_title: "7/24 Canlı HD Kamera Erişimi", addon1_desc: "Uygulama üzerinden canlı izleyin.", addon1_price: "+10 ₺ / Gün",
        addon2_title: "Pet Spa & Grooming (Kuaför)", addon2_desc: "Tırnak kesimi, yıkama ve tarama.", addon2_price: "+30 ₺ (Tek Sefer)",
        addon3_title: "Veteriner Muayenesi & Check-up", addon3_desc: "Girişte ve çıkışta genel kontrol.", addon3_price: "+40 ₺ (Tek Sefer)",
        s4_title: "Rezervasyon Özeti", s4_desc: "Bilgileri kontrol edin ve rezervasyonu onaylayın.",
        sum_title: "Bilgiler", sum_pet: "Evcil Hayvan:", sum_dates: "Tarihler:", sum_room: "Seçilen Oda:", sum_addons: "Ekstra Hizmetler:",
        sum_total_title: "Hesaplanan Toplam Tutar", sum_info: "Ödeme otel girişinde nakit veya kart ile yapılacaktır.",
        btn_prev: "Geri", btn_next: "İleri",
        dash_sub: "Canlı Takip Sistemi", dash_desc: "Aşağıdaki panelden dostunuzu canlı izleyebilir, durumunu takip edebilir ve bakıcılara istek gönderebilirsiniz.",
        dash_cam_title: "Suite Canlı Yayını", badge_live: "CANLI", dash_status_title: "Anlık Durum Göstergeleri",
        status_food: "Tokluk", status_happy: "Mutluluk", status_energy: "Enerji",
        dash_action_title: "Bakıcı ile Etkileşim", btn_treat: "Ödül Maması Ver", btn_play: "Oyun Alanına Çıkar", btn_rest: "Dinlendir",
        dash_timeline_title: "Günlük Aktivite Günlüğü",
        sec_faq_sub: "Detaylı Bilgi", sec_faq_title: "Merak Edilenler",
        faq1_q: "Hayvanımı bırakırken neler getirmeliyim?", faq1_a: "Aşı karnesi zorunludur. Alıştığı mamayı ve sevdiği oyuncağını getirebilirsiniz.",
        faq2_q: "Kameraya nasıl bağlanacağım?", faq2_a: "Rezervasyon onaylandıktan sonra size özel izleme linki gönderilecektir.",
        faq3_q: "Acil durumlarda prosedür nedir?", faq3_a: "7/24 anlaşmalı hekimimiz bulunmaktadır. Anında müdahale edilir ve size haber verilir.",
        footer_copy: "&copy; 2026 Tüm Hakları Saklıdır.",
        msg_err_empty: "Lütfen dostumuzun tüm bilgilerini eksiksiz doldurun.",
        msg_err_dates: "Lütfen giriş ve çıkış tarihlerini seçin.",
        msg_err_date_logic: "Çıkış tarihi giriş tarihinden önce olamaz.",
        msg_loading: "Bilgiler kontrol ediliyor...",
        msg_confirm: "Onayla & Canlı Takip Et",
        msg_success: "Rezervasyon Başarıyla Tamamlandı!",
        sim_treat_msg: "Ödül maması talebiniz alındı! Lezzetli bisküvisini yedi. 🍖",
        sim_play_msg: "Oyun saati talebiniz alındı! Bahçeye çıkarıldı. 🎾",
        sim_rest_msg: "Dinlenmek üzere odasına alındı. Işıklar kısıldı. 😴"
    },
    en: {
        nav_home: "Home", nav_about: "About Us", nav_services: "Services",
        nav_gallery: "Gallery", nav_pricing: "Pricing", nav_booking: "Booking",
        nav_dashboard: "Live Dashboard", nav_faq: "Details", btn_reserve_nav: "Book Now",
        hero_tag: "5-Star Holiday For Your Pet",
        hero_title: "Your Friend is <span>Safe and Happy</span> While You Travel",
        hero_desc: "Premium pet resort offering luxury accommodation, gourmet food, professional vet care, and live streaming for your dogs and cats.",
        btn_reserve_now: "Book Your Spot", btn_discover: "Discover Services",
        float1_title: "150+ Active Guests", float1_desc: "Friends currently staying with us",
        float2_title: "Live Stream Active", float2_desc: "24/7 seamless HD monitoring",
        sec_about_sub: "About Us", sec_about_title: "Who Are We?", sec_about_desc: "We combined our love for animals with professionalism to create the best pet hotel in the country.",
        about_h3: "Address of Love and Trust",
        about_p1: "As Dostum, our mission is to make your lovely friends feel at home while you are traveling or working.",
        about_p2: "With our experienced caretakers and certified vets, we offer not just an 'accommodation' but a real 'holiday' experience.",
        about_f1: "10+ Years Experience", about_f2: "24/7 Vet Care", about_f3: "Eco-Friendly Environment",
        sec_serv_sub: "Our Privileges", sec_serv_title: "Why Dostum?", sec_serv_desc: "We thought of every detail to make every moment your friend spends in our hotel comfortable, healthy, and fun.",
        serv1_title: "Luxury Accommodation", serv1_desc: "Heated/air-conditioned rooms, antibacterial beds, and hygienic living areas.",
        serv2_title: "Gourmet Nutrition", serv2_desc: "Vet-approved special foods, fresh water fountains, and custom diet meals.",
        serv3_title: "Play & Activity", serv3_desc: "Playtime accompanied by expert trainers in our large grass garden.",
        serv4_title: "Vet Control", serv4_desc: "24/7 health monitoring, routine checks, and emergency support.",
        sec_gal_sub: "Gallery", sec_gal_title: "Our Happy Friends", sec_gal_desc: "The most beautiful moments of some of our lovely guests.",
        sec_price_sub: "Pricing", sec_price_title: "Accommodation Packages", sec_price_desc: "Choose the most suitable package for your budget and your friend's needs.",
        pkg1_title: "Standard Suite", per_day: " / day", pkg1_f1: "Comfortable Personal Section", pkg1_f2: "Standard Premium Food", pkg1_f3: "Garden Walk Twice a Day", pkg1_f4: "No Live Camera", btn_choose: "Choose This",
        badge_popular: "Most Popular", pkg2_title: "Deluxe Room", pkg2_f1: "Spacious Private Suite", pkg2_f2: "Premium Dry & Wet Food", pkg2_f3: "Playtime 4 Times a Day", pkg2_f4: "Daily Photo Delivery",
        badge_royal: "Royal", pkg3_title: "VIP Royal Suite", pkg3_f1: "Giant Suite with Camera", pkg3_f2: "Custom Diet Program", pkg3_f3: "24/7 Individual Attention & Play", pkg3_f4: "Free Spa & Grooming", badge_eco: "Economic",
        sec_book_sub: "Booking", sec_book_title: "Reserve Your Spot Now",
        step1: "Our Friend", step2: "Dates", step3: "Services", step4: "Summary",
        s1_title: "Let's Get to Know Our Lovely Friend", s1_desc: "Enter basic information so we can provide the most suitable room and care.",
        lbl_pet_type: "Pet Type", pet_dog: "Dog", pet_cat: "Cat", pet_bird: "Bird", pet_other: "Other",
        lbl_pet_name: "What's their name?", lbl_pet_breed: "Breed / Type", lbl_pet_age: "Age (Years)", lbl_owner_phone: "Your Phone Number",
        s2_title: "Accommodation Dates", s2_desc: "Set the check-in and check-out dates, and note any special needs.",
        lbl_checkin: "Check-in Date", lbl_checkout: "Check-out Date", lbl_notes: "Nutrition, Health, and Special Notes",
        s3_title: "Concept and Extra Services", s3_desc: "Select the most suitable package and extra comfort services for your friend.",
        lbl_pkg_select: "Select Accommodation Package", lbl_addons: "Extra Privileges",
        addon1_title: "24/7 Live HD Camera Access", addon1_desc: "Watch live via the app.", addon1_price: "+10 $ / Day",
        addon2_title: "Pet Spa & Grooming", addon2_desc: "Nail clipping, washing, and combing.", addon2_price: "+30 $ (One Time)",
        addon3_title: "Vet Exam & Check-up", addon3_desc: "General check at check-in and check-out.", addon3_price: "+40 $ (One Time)",
        s4_title: "Booking Summary", s4_desc: "Check the details and confirm your reservation.",
        sum_title: "Details", sum_pet: "Pet:", sum_dates: "Dates:", sum_room: "Selected Room:", sum_addons: "Extra Services:",
        sum_total_title: "Calculated Total Amount", sum_info: "Payment will be made in cash or card at hotel check-in.",
        btn_prev: "Back", btn_next: "Next",
        dash_sub: "Live Tracking System", dash_desc: "You can watch your friend live from the panel below, check their status, and send requests to caretakers.",
        dash_cam_title: "Suite Live Stream", badge_live: "LIVE", dash_status_title: "Instant Quality Indicators",
        status_food: "Fullness", status_happy: "Happiness", status_energy: "Energy",
        dash_action_title: "Contact Caretaker", btn_treat: "Give Treat", btn_play: "Take to Play Area", btn_rest: "Rest",
        dash_timeline_title: "Daily Activity Log",
        sec_faq_sub: "Detailed Information", sec_faq_title: "Matters of Interest",
        faq1_q: "What should I bring when bringing my pet?", faq1_a: "Vaccination passport is mandatory. You can bring their usual food and favorite toy.",
        faq2_q: "How will I connect to the camera?", faq2_a: "A live tracking link will be sent to you via SMS/Email after the reservation is confirmed.",
        faq3_q: "What do you do in emergencies?", faq3_a: "We have a 24/7 vet available. First aid is given immediately, and you are contacted right away.",
        footer_copy: "&copy; 2026 All Rights Reserved.",
        msg_err_empty: "Please fill in all the details of our friend.",
        msg_err_dates: "Please select check-in and check-out dates.",
        msg_err_date_logic: "Check-out date cannot be earlier than check-in date.",
        msg_loading: "Checking details...",
        msg_confirm: "Confirm & Track Live",
        msg_success: "Reservation Completed Successfully!",
        sim_treat_msg: "Treat request received! They ate their delicious biscuit. 🍖",
        sim_play_msg: "Playtime request received! Taken to the yard. 🎾",
        sim_rest_msg: "Taken to their room to rest. Lights dimmed. 😴"
    },
    ru: {
        nav_home: "Главная", nav_about: "О нас", nav_services: "Услуги",
        nav_gallery: "Галерея", nav_pricing: "Цены", nav_booking: "Бронирование",
        nav_dashboard: "Live Трекинг", nav_faq: "Подробно", btn_reserve_nav: "Забронировать",
        hero_tag: "5-звездочный Отдых Для Вашего Питомца",
        hero_title: "Ваш Друг в <span>Безопасности и Счастлив</span> Пока Вы в Отъезде",
        hero_desc: "Премиальный зоокурорт, предлагающий роскошное размещение, питание, профессиональный ветеринарный контроль и видеотрансляцию.",
        btn_reserve_now: "Забронировать Место", btn_discover: "Изучить Услуги",
        float1_title: "150+ Активных Гостей", float1_desc: "Друзья, которые сейчас у нас",
        float2_title: "Live Трансляция Активна", float2_desc: "Круглосуточное HD наблюдение",
        sec_about_sub: "О нас", sec_about_title: "Кто мы?", sec_about_desc: "Мы объединили любовь к животным с профессионализмом, чтобы создать лучший отель для питомцев.",
        about_h3: "Адрес Любви и Доверия",
        about_p1: "Миссия Dostum — сделать так, чтобы ваши любимые друзья чувствовали себя как дома, пока вы в путешествии.",
        about_p2: "С нашими опытными смотрителями и ветеринарами мы предлагаем не просто 'размещение', а настоящий 'отдых'.",
        about_f1: "10+ Лет Опыта", about_f2: "Круглосуточный Вет. Контроль", about_f3: "Экологически Чистая Среда",
        sec_serv_sub: "Наши Привилегии", sec_serv_title: "Почему Dostum?", sec_serv_desc: "Мы продумали каждую деталь, чтобы каждый момент вашего друга был комфортным и веселым.",
        serv1_title: "Роскошное Размещение", serv1_desc: "Номера с подогревом/кондиционером, антибактериальные кровати и гигиеничные зоны.",
        serv2_title: "Гурмэ Питание", serv2_desc: "Специальные корма, одобренные ветеринаром, и индивидуальное меню.",
        serv3_title: "Игры и Активность", serv3_desc: "Время игр в сопровождении тренеров в нашем большом саду.",
        serv4_title: "Ветеринарный Контроль", serv4_desc: "Круглосуточный мониторинг здоровья и неотложная помощь.",
        sec_gal_sub: "Галерея", sec_gal_title: "Наши Счастливые Друзья", sec_gal_desc: "Самые прекрасные моменты наших милых гостей.",
        sec_price_sub: "Цены", sec_price_title: "Пакеты Проживания", sec_price_desc: "Выберите наиболее подходящий пакет для вашего бюджета.",
        pkg1_title: "Стандартный Люкс", per_day: " / день", pkg1_f1: "Уютная Индивидуальная Зона", pkg1_f2: "Стандартный Премиум Корм", pkg1_f3: "Прогулка в Саду 2 Раза в День", pkg1_f4: "Без Live Камеры", btn_choose: "Выбрать",
        badge_popular: "Популярное", pkg2_title: "Номер Делюкс", pkg2_f1: "Просторный Частный Люкс", pkg2_f2: "Премиум Сухой и Влажный Корм", pkg2_f3: "Время Игр 4 Раза в День", pkg2_f4: "Ежедневная Отправка Фото",
        badge_royal: "Королевский", pkg3_title: "VIP Роял Люкс", pkg3_f1: "Огромный Люкс с Камерой", pkg3_f2: "Индивидуальная Диета", pkg3_f3: "24/7 Внимание и Игры", pkg3_f4: "Бесплатный Спа и Груминг", badge_eco: "Эконом",
        sec_book_sub: "Бронирование", sec_book_title: "Забронируйте Место Сейчас",
        step1: "Наш Друг", step2: "Даты", step3: "Услуги", step4: "Итог",
        s1_title: "Давайте Познакомимся", s1_desc: "Введите основную информацию, чтобы мы могли предоставить лучшую комнату.",
        lbl_pet_type: "Тип Животного", pet_dog: "Собака", pet_cat: "Кошка", pet_bird: "Птица", pet_other: "Другое",
        lbl_pet_name: "Как его зовут?", lbl_pet_breed: "Порода / Вид", lbl_pet_age: "Возраст (Лет)", lbl_owner_phone: "Ваш Номер Телефона",
        s2_title: "Даты Проживания", s2_desc: "Укажите даты заезда и выезда, а также особые потребности.",
        lbl_checkin: "Дата Заезда", lbl_checkout: "Дата Выезда", lbl_notes: "Питание, Здоровье и Особые Заметки",
        s3_title: "Концепция и Доп. Услуги", s3_desc: "Выберите подходящий пакет и дополнительные услуги.",
        lbl_pkg_select: "Выберите Пакет Проживания", lbl_addons: "Дополнительные Привилегии",
        addon1_title: "24/7 Доступ к HD Камере", addon1_desc: "Смотрите в прямом эфире через приложение.", addon1_price: "+10 ₽ / День",
        addon2_title: "Зооспа и Груминг", addon2_desc: "Стрижка когтей, мытье и расчесывание.", addon2_price: "+30 ₽ (Единоразово)",
        addon3_title: "Вет. Осмотр", addon3_desc: "Общая проверка при заезде и выезде.", addon3_price: "+40 ₽ (Единоразово)",
        s4_title: "Итог Бронирования", s4_desc: "Проверьте данные и подтвердите бронирование.",
        sum_title: "Детали", sum_pet: "Питомец:", sum_dates: "Даты:", sum_room: "Выбранный Номер:", sum_addons: "Доп. Услуги:",
        sum_total_title: "Рассчитанная Общая Сумма", sum_info: "Оплата производится наличными или картой при заезде в отель.",
        btn_prev: "Назад", btn_next: "Далее",
        dash_sub: "Система Live Трекинга", dash_desc: "Вы можете наблюдать за вашим другом в прямом эфире, проверять его статус и отправлять запросы.",
        dash_cam_title: "Прямая Трансляция из Люкса", badge_live: "LIVE", dash_status_title: "Показатели в Реальном Времени",
        status_food: "Сытость", status_happy: "Счастье", status_energy: "Энергия",
        dash_action_title: "Связь со Смотрителем", btn_treat: "Дать Лакомство", btn_play: "В Игровую Зону", btn_rest: "Отдых",
        dash_timeline_title: "Ежедневный Журнал Активности",
        sec_faq_sub: "Подробная Информация", sec_faq_title: "Интересующие Вопросы",
        faq1_q: "Что мне нужно принести?", faq1_a: "Паспорт прививок обязателен. Вы можете принести привычную еду и любимую игрушку.",
        faq2_q: "Как я подключусь к камере?", faq2_a: "Ссылка на трансляцию будет отправлена вам по SMS/E-mail после подтверждения.",
        faq3_q: "Что вы делаете в экстренных случаях?", faq3_a: "У нас круглосуточно есть ветеринар. Немедленно оказывается помощь и мы связываемся с вами.",
        footer_copy: "&copy; 2026 Все Права Защищены.",
        msg_err_empty: "Пожалуйста, заполните все данные нашего друга.",
        msg_err_dates: "Пожалуйста, выберите даты заезда и выезда.",
        msg_err_date_logic: "Дата выезда не может быть раньше даты заезда.",
        msg_loading: "Проверка данных...",
        msg_confirm: "Подтвердить и Смотреть Live",
        msg_success: "Бронирование Успешно Завершено!",
        sim_treat_msg: "Запрос на лакомство получен! Он съел свое вкусное печенье. 🍖",
        sim_play_msg: "Запрос на игру получен! Выведен во двор. 🎾",
        sim_rest_msg: "Отправлен в комнату для отдыха. Свет приглушен. 😴"
    }
};

let currentLanguage = 'az';

// Uygulama Durumu (State)
const state = {
    currentStep: 1,
    petType: 'dog',
    packageName: 'Standart Suite',
    packageKey: 'standard',
    packagePrice: 40,
    addons: { webcam: false, grooming: false, vet: false },
    prices: { webcam: 10, grooming: 30, vet: 40 },
    petInfo: { name: '', breed: '', age: '', phone: '', notes: '' },
    dates: { checkIn: '', checkOut: '', days: 1 },
    simStatus: { hunger: 80, happiness: 85, energy: 70 }
};

document.addEventListener('DOMContentLoaded', () => {
    // Tarih Ayarları
    const today = new Date().toISOString().split('T')[0];
    const checkInEl = document.getElementById('check-in');
    const checkOutEl = document.getElementById('check-out');
    if(checkInEl) checkInEl.min = today;
    if(checkOutEl) checkOutEl.min = today;

    setInterval(updateWebcamTime, 1000);

    // Theme Logic
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('dostum_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        let current = document.documentElement.getAttribute('data-theme');
        let nextTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('dostum_theme', nextTheme);
        updateThemeIcon(nextTheme);
    });

    // Language Dropdown Logic
    const langBtn = document.getElementById('lang-btn');
    const langMenu = document.getElementById('lang-menu');
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });
    document.addEventListener('click', () => langMenu.classList.remove('show'));

    // Init Language
    changeLang('az');

    // Mobil Menyu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            document.getElementById('nav-links').classList.toggle('show');
        });
    }

    // Scroll Spy for active nav link
    window.addEventListener('scroll', scrollSpy);
});

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if(theme === 'dark') {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
}

function changeLang(langCode) {
    const flags = { az: 'fi-az', tr: 'fi-tr', en: 'fi-gb', ru: 'fi-ru' };
    currentLanguage = langCode;
    document.getElementById('current-flag').className = `fi ${flags[langCode]}`;
    document.getElementById('current-lang').innerText = langCode.toUpperCase();
    
    // Apply translations
    const dict = translations[langCode];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.innerHTML = dict[key]; // innerHTML so span colors remain
        }
    });

    // Update state package names
    if(state.packageKey === 'standard') state.packageName = dict.pkg1_title;
    if(state.packageKey === 'deluxe') state.packageName = dict.pkg2_title;
    if(state.packageKey === 'royal') state.packageName = dict.pkg3_title;
    if(state.currentStep === 4) generateSummary();
}

function smoothScroll(e, targetId) {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if(target) {
        // If it's a hidden section (like dashboard initially), show it
        if(target.style.display === 'none') {
            target.style.display = 'block';
        }
        window.scrollTo({
            top: target.offsetTop,
            behavior: 'smooth'
        });
        document.getElementById('nav-links').classList.remove('show');
    }
}

function scrollSpy() {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === current) {
            link.classList.add('active');
        }
    });
}

function showToast(message, type = 'danger') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    let icon = 'fa-circle-exclamation';
    if(type === 'success') icon = 'fa-circle-check';
    if(type === 'warning') icon = 'fa-triangle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 4000);
}

function showLoader(text, duration, callback) {
    const loader = document.getElementById('loader-overlay');
    document.getElementById('loader-text').innerText = text;
    loader.classList.remove('hidden');
    setTimeout(() => { loader.classList.add('hidden'); if(callback) callback(); }, duration);
}

function setPreselectedPackage(pkg) {
    const prices = { standard: 40, deluxe: 75, royal: 120 };
    const element = document.getElementById(`pkg-${pkg}`);
    if(element) selectPackage(pkg, prices[pkg], element);
}

function selectPetType(type, element) {
    state.petType = type;
    document.querySelectorAll('.pet-type-card').forEach(card => card.classList.remove('selected'));
    element.classList.add('selected');
}

function selectPackage(packageKey, price, element) {
    state.packageKey = packageKey;
    state.packagePrice = price;
    
    const dict = translations[currentLanguage];
    if (packageKey === 'standard') state.packageName = dict.pkg1_title;
    else if (packageKey === 'deluxe') state.packageName = dict.pkg2_title;
    else if (packageKey === 'royal') state.packageName = dict.pkg3_title;

    document.querySelectorAll('.package-card').forEach(card => card.classList.remove('selected'));
    element.classList.add('selected');
}

function toggleAddon(addonKey, price, element) {
    state.addons[addonKey] = !state.addons[addonKey];
    if (state.addons[addonKey]) element.classList.add('selected');
    else element.classList.remove('selected');
}

function updateStepUI() {
    document.querySelectorAll('.booking-step-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`step-${state.currentStep}-content`).classList.add('active');

    const fillPercent = ((state.currentStep - 1) / 3) * 100;
    document.getElementById('progress-fill').style.width = `${fillPercent}%`;

    document.querySelectorAll('.step-node').forEach(node => {
        const stepNum = parseInt(node.getAttribute('data-step'));
        node.classList.remove('active', 'completed');
        if (stepNum === state.currentStep) node.classList.add('active');
        else if (stepNum < state.currentStep) node.classList.add('completed');
    });

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const dict = translations[currentLanguage];

    btnPrev.style.visibility = (state.currentStep === 1) ? 'hidden' : 'visible';
    btnNext.innerText = (state.currentStep === 4) ? dict.msg_confirm : dict.btn_next;
}

function validateStep(step) {
    const dict = translations[currentLanguage];
    if (step === 1) {
        const name = document.getElementById('pet-name').value.trim();
        const breed = document.getElementById('pet-breed').value.trim();
        const age = document.getElementById('pet-age').value;
        const phone = document.getElementById('owner-phone').value.trim();
        if (!name || !breed || !age || !phone) { showToast(dict.msg_err_empty, 'danger'); return false; }
        state.petInfo = { name, breed, age, phone, notes: document.getElementById('special-notes').value };
    } 
    else if (step === 2) {
        const checkInVal = document.getElementById('check-in').value;
        const checkOutVal = document.getElementById('check-out').value;
        if (!checkInVal || !checkOutVal) { showToast(dict.msg_err_dates, 'danger'); return false; }
        const dateIn = new Date(checkInVal);
        const dateOut = new Date(checkOutVal);
        if (dateOut < dateIn) { showToast(dict.msg_err_date_logic, 'warning'); return false; }
        let days = Math.ceil((dateOut.getTime() - dateIn.getTime()) / (1000 * 3600 * 24));
        if (days <= 0) days = 1;
        state.dates = { checkIn: checkInVal, checkOut: checkOutVal, days: days };
    }
    return true;
}

function nextStep() {
    if (!validateStep(state.currentStep)) return;
    const dict = translations[currentLanguage];
    if (state.currentStep < 4) {
        showLoader(dict.msg_loading, 600, () => {
            state.currentStep++;
            if (state.currentStep === 4) generateSummary();
            updateStepUI();
        });
    } else {
        completeBooking();
    }
}

function prevStep() {
    if (state.currentStep > 1) { state.currentStep--; updateStepUI(); }
}

function generateSummary() {
    document.getElementById('sum-pet-name').innerText = `${state.petInfo.name} (${state.petInfo.breed}, ${state.petInfo.age})`;
    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()}`;
    };
    const dict = translations[currentLanguage];
    
    let dayText = "Gün";
    if(currentLanguage === 'en') dayText = "Days";
    if(currentLanguage === 'ru') dayText = "Дней";

    document.getElementById('sum-dates').innerText = `${formatDate(state.dates.checkIn)} - ${formatDate(state.dates.checkOut)} (${state.dates.days} ${dayText})`;
    
    let currency = "₼";
    if(currentLanguage === 'tr') currency = "₺";
    if(currentLanguage === 'en') currency = "$";
    if(currentLanguage === 'ru') currency = "₽";

    document.getElementById('sum-package').innerText = `${state.packageName} (${state.packagePrice} ${currency})`;
    
    let addonsText = [];
    let addonsTotal = 0;
    if (state.addons.webcam) { addonsText.push(`Cam (+${state.prices.webcam}${currency})`); addonsTotal += state.prices.webcam * state.dates.days; }
    if (state.addons.grooming) { addonsText.push(`Spa (+${state.prices.grooming}${currency})`); addonsTotal += state.prices.grooming; }
    if (state.addons.vet) { addonsText.push(`Vet (+${state.prices.vet}${currency})`); addonsTotal += state.prices.vet; }

    let noneText = "Yoxdur";
    if(currentLanguage === 'tr') noneText = "Yok";
    if(currentLanguage === 'en') noneText = "None";
    if(currentLanguage === 'ru') noneText = "Нет";

    document.getElementById('sum-addons').innerText = addonsText.length > 0 ? addonsText.join(', ') : noneText;
    const finalTotal = (state.packagePrice * state.dates.days) + addonsTotal;
    document.getElementById('sum-total-price').innerText = `${finalTotal} ${currency}`;
}

function completeBooking() {
    const dict = translations[currentLanguage];
    showLoader('...', 1500, () => {
        const dash = document.getElementById('dashboard');
        dash.style.display = 'block';
        document.getElementById('link-dashboard').style.display = 'block';
        
        // Scroll to Dashboard
        window.scrollTo({ top: dash.offsetTop, behavior: 'smooth' });
        
        document.getElementById('dash-title').innerText = `${state.petInfo.name} Live Dashboard`;
        document.getElementById('webcam-room-label').innerText = `Suite ${Math.floor(Math.random() * 100) + 101}`;
        document.getElementById('event-start').innerText = `System online.`;

        showToast(dict.msg_success, 'success');
        startLiveSimulation();
    });
}

let simInterval = null;
let eventInterval = null;

function startLiveSimulation() {
    if (simInterval) clearInterval(simInterval);
    if (eventInterval) clearInterval(eventInterval);

    simInterval = setInterval(() => {
        state.simStatus.hunger = Math.max(10, state.simStatus.hunger - Math.floor(Math.random() * 3) - 1);
        state.simStatus.happiness = Math.max(15, state.simStatus.happiness - Math.floor(Math.random() * 2) - 1);
        state.simStatus.energy = Math.max(10, state.simStatus.energy - Math.floor(Math.random() * 3) - 1);
        updateStatusBars();
        checkPetWarnings();
    }, 8000);
    eventInterval = setInterval(() => generateRandomEvent(), 15000);
    updateStatusBars();
}

function updateStatusBars() {
    document.getElementById('bar-hunger').style.width = `${state.simStatus.hunger}%`;
    document.getElementById('bar-happiness').style.width = `${state.simStatus.happiness}%`;
    document.getElementById('bar-energy').style.width = `${state.simStatus.energy}%`;
}

function checkPetWarnings() {
    if (state.simStatus.hunger < 30) {
        addTimelineEvent("Warning", `${state.petInfo.name} hungry. 🥣`);
    }
}

function updateWebcamTime() {
    const timeElem = document.getElementById('webcam-time');
    const dateElem = document.getElementById('webcam-date');
    if (!timeElem || !dateElem) return;
    const now = new Date();
    const format = (val) => val.toString().padStart(2, '0');
    timeElem.innerText = `${format(now.getHours())}:${format(now.getMinutes())}:${format(now.getSeconds())}`;
    dateElem.innerText = `${format(now.getDate())}/${format(now.getMonth()+1)}/${now.getFullYear()}`;
}

function addTimelineEvent(timeStr, desc) {
    const timelineList = document.getElementById('timeline-events');
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `<div class="timeline-node"></div><div class="timeline-time">${timeStr}</div><div class="timeline-desc">${desc}</div>`;
    timelineList.insertBefore(item, timelineList.firstChild);
}

function generateRandomEvent() {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    addTimelineEvent(timeStr, "Activity recorded.");
}

function simulateInteract(action) {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const dict = translations[currentLanguage];
    
    if (action === 'treat') {
        const btn = document.getElementById('btn-treat');
        btn.disabled = true; 
        showLoader('...', 1000, () => {
            state.simStatus.hunger = Math.min(100, state.simStatus.hunger + 20);
            updateStatusBars();
            addTimelineEvent(timeStr, dict.sim_treat_msg);
            showToast('Success', 'success');
            btn.disabled = false;
        });
    } 
    else if (action === 'play') {
        const btn = document.getElementById('btn-play');
        btn.disabled = true; 
        showLoader('...', 1500, () => {
            state.simStatus.happiness = Math.min(100, state.simStatus.happiness + 20);
            state.simStatus.energy = Math.max(10, state.simStatus.energy - 15);
            updateStatusBars();
            addTimelineEvent(timeStr, dict.sim_play_msg);
            showToast('Success', 'success');
            btn.disabled = false;
        });
    }
    else if (action === 'rest') {
        const btn = document.getElementById('btn-rest');
        btn.disabled = true; 
        showLoader('...', 1000, () => {
            state.simStatus.energy = Math.min(100, state.simStatus.energy + 25);
            updateStatusBars();
            addTimelineEvent(timeStr, dict.sim_rest_msg);
            showToast('Success', 'success');
            btn.disabled = false; 
        });
    }
}

function toggleFaq(element) {
    const isActive = element.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
    if (!isActive) element.classList.add('active');
}
