# drAW2D yol haritası

Taşıma tamamlandıktan sonra düşünülen geliştirmeler. Uygulananlar maddelerinde
"Uygulandı" olarak işaretlidir. Hangisinin ne zaman yapılacağına kullanıcı karar
verir.

## Play Console önerileri (2026-12-29, üretim sürüm kontrol panelinden; öneri, kodlanmadı)

Kullanıcı: "diğer uygulamalarda da buna benzer öneriler varsa dikkate alalım gerekli olanları". Yayını
engellemiyorlar; kullanıcı istemeden uygulanmaz. Kilitlenme ve ANR yok.
- **Kenardan kenara ekran (Android 15, SDK 35+):** Play `EdgeToEdge.enable()` çağırmayan her uygulamaya bu uyarıyı
  veriyor. Uygulama Capacitor 8 (hedef SDK 36); Capacitor'ın SystemBars'ı içeriği sistem çubuklarının dışında
  tutuyor, telefonda çubuk altında kalan içerik görülmedi. Değerlendirme: şimdilik gerekli değil; Android 15+ bir
  cihazda (çentikli, gezinme çubuklu) bir kez bakılmalı.
- **R8 (minify) kapalı:** isteğe bağlı; paketin çoğu web dosyası olduğundan kazanç küçük, Capacitor eklentileri için
  keep kuralları ve cihazda deneme gerekir. Değerlendirme: gerekli değil.

## Debian paketi ve lintian (2026-12-28, kullanıcı isteği: drAW'daki düzeltmeler drAW2D, drAW3D, awPDF, awDOC ve awCELL'e de)

drAW'da yapılanın aynısı (Pardus Yazılım Merkezi başvurusu hazırlığı; bkz. drAW `docs/yol-haritasi.md`).
- `lintian` (Debian trixie, Docker'da) resmî 0.1.11 deb'inde: E boş kısa açıklama, telif dosyası yok, libc6 bağımlılığı
  yok, çalıştırılabilir `.so` dosyaları, soyulmamış `libvulkan.so.1`; ayrıca Electron'dan gelen `dir-or-file-in-opt` ve
  `embedded-library`.
- Düzeltmeler (`package.json` `build`): `deb.fpm` ile Türkçe kısa ve uzun açıklama (Play'de ve web'de yayında olduğu
  yazılı); `build/linux/copyright` (DEP-5; MIT, Electron/Chromium lisanslarının yeri; iletişim Adem VAROL
  <ademvarol@madematik.com>) → `/usr/share/doc/draw2d/copyright`; `deb.depends`'e `libc6`;
  `scripts/after-pack-linux.cjs` (afterPack, yalnız Linux; drAW, drAW2D, drAW3D, awPDF, awDOC, awCELL'de aynı dosya):
  uygulama klasöründen grup/herkes yazma iznini kaldırır, `.so` dosyalarını 0644 yapıp soyar; `files`'a
  `!node_modules/@capacitor/**` (Capacitor yalnız Android'de, `dist/`'e zaten gömülü).
- Sonra: yalnız Electron'un iki hatası kalır (`/opt`'a kurulum, gömülü Chromium kitaplıkları). Kullanıcı kararı
  (2026-12-28): olduğu gibi kalır; Pardus deposundaki ~32 Electron uygulaması da böyle. Paketlenmiş uygulama
  denetlendi (açılış, temel işlevler).
- Bir sonraki sürümle GitHub paketlerine girer.

## Paket bilgisindeki e-posta (2026-11-06, kullanıcı bildirdi)

Pardus ETAP tahtada Paket Kurucu'nun Detaylar sekmesinde drAW ailesinde olmayan `madematik@madematik.com` görünüyordu,
awPDF'te `ademvarol@madematik.com`. Kaynak 2026-11-03'te düzeltilmişti ama o tarihten sonra sürüm çıkmamıştı;
yeni sürüm bu adresi taşır. **Yapıldı (2026-11-06).**

## Planlanan sıra (2026-10-23)

Kullanıcıyla kararlaştırılan uygulama sırası; her adımdan sonra durulur.

1. Küçük açık işler. Kod bölme **tamamlandı (2026-10-25)**; kalanlar "Açık küçük işler"
   bölümünde.
2. Tanım tabanlı belge modeli ve parametreler (İ3). **Tamamlandı (2026-10-23).**
3. Gruplu araç çubuğu (İ4). **Tamamlandı (2026-10-23).**
4. Karttan yeniden tanımlama (öneri 5'in ilk yarısı). **Tamamlandı (2026-10-23).**
5. Komut kaydı ve şablonlar (İ2). **Tamamlandı (2026-10-23).**
6. Fonksiyon analizi (öneri 2). **Tamamlandı (2026-10-23).**
7. Yeni çizim araçları (öneri 4). **Tamamlandı (2026-10-23).**
8. Matematik klavyesi (İ1). **Tamamlandı (2026-10-23).**
9. Nesne görünüm ayarları ve bütün nesneyi sürükleme (öneri 5'in ikinci yarısı), kart
   düzeni (İ5, seçenek 1 ve 2). **Tamamlandı (2026-10-23).**
10. Kapalı, parametrik ve kutupsal eğriler, eşitsizlik bölgeleri. **Tamamlandı (2026-10-25).**
11. Kaydetme, açma, otomatik kayıt ve dışa aktarma (öneri 1). **Tamamlandı (2026-10-25).**
12. Android/iOS paketleme. **Android uygulandı (2026-10-25)**, drAW3D'deki gibi; imza
    secret'ları ve telefonda deneme bekleniyor. iOS beklemede. Bkz. "Android paketi".

## Kullanıcı istekleri

Kullanıcının bildirdiği istekler, bildirildiği tarihle. Uygulananlar maddelerinde
"Uygulandı" olarak işaretlidir; sonraya bırakılan kısımlar ayrıca belirtilir.

### İ1. Matematik klavyesi (2026-10-23)

Matematiksel ifadeleri kolay yazmak için sanal bir klavye: kök, üs, kesir, π, e,
trigonometrik fonksiyonlar ve komut düğmeleri. Özellikle dokunmatik ekranlarda
sistem klavyesinin yerine veya yanında kullanılır.

**Uygulandı (2026-10-23):** komut girişindeki klavye düğmesi `src/ui/math-keyboard.ts`
klavyesini panelin altında açar (telefonda alt panelin dibinde). Sekmeler: "123"
(rakamlar, işlemler, x, y, n, π, e, √, üs), "f(x)" (trigonometrik, ters
trigonometrik, log, ln, exp, |x|, n. kök, taban/tavan, karşılaştırmalar), "abc"
(Türkçe Q harfleri) ve "Komutlar" (dil tablosundaki her şablon). Fonksiyon tuşları
imleci parantezin içine koyar; komut tuşu şablonu ekleyip ilk yer tutucuyu seçer.
⌫, ←/→, ⇥ (sonraki alan) ve ⏎ girişin kendi tuş işleyicilerinden geçer; yer tutucu,
öneri ve eksik alan uyarısı fiziksel klavyedeki gibi çalışır. Açıkken giriş
`inputmode="none"` alır, dokunmatik ekranda sistem klavyesi açılmaz; dokunmatik
ekranlarda ilk dokunuşta kendiliğinden açılır.

### İ2. Komut şablonları ve otomatik tamamlama (2026-10-23)

Giriş alanına yazılırken eşleşen komutlar girişin altında önerilir. Örneğin
`Diz` yazınca `Dizi(Fonksiyon, Başlangıç, Bitiş)` çıkar. Öneri onaylanınca girişe
bir şablon yerleşir; kullanıcı yalnızca gerekli kısımları doldurur (yer tutucular
arasında Tab ile geçiş gibi).

Not: Girişte bugün yardım penceresindeki örneklerden (`Dizi(1/n,1,7)` gibi)
öneri listesi çıkıyor; ancak bu, doldurulacak yer tutucuları olan bir şablon
değil, hazır bir örnek.

**Uygulandı (2026-10-23):** `src/commands/language.ts` giriş dilinin tek tablosudur:
komut adları ve eş adları (ayrıştırıcı buradan okur), şablonlar
(`Dizi(<Fonksiyon (n)>, <Başlangıç>, <Bitiş>)`), yardım konuları ve örnekleri.
Yardım penceresi artık `index.html` içinde elle yazılmıyor, bu tablodan üretiliyor;
yeni "Parametre" konusu eklendi. Girişte bir komut adının en az iki harfi
yazılınca eşleşen şablonlar önerilir (aksan ve büyük/küçük harf duyarsız, Türkçe ve
İngilizce adlar). Ok tuşları gezer, Enter veya Tab kabul eder, Esc kapatır. Kabul
edilen şablonun ilk yer tutucusu seçilir; yazmak onu değiştirir, Tab sonrakine
geçer, seçili yer tutucuya `(` yazmak onu `()` yapar. Doldurulmamış yer tutucuyla
gönderilen komut uyarı verir ve o alanı seçer. Eski örnek tabanlı öneriler kaldırıldı.

### İ3. Ayrı kaydırıcılar (2026-10-23)

Bağımsız bir kaydırıcı nesnesi. Öneri 3 (parametre kaydırıcıları) ile aynı konudur.

**Karar (2026-10-23):** Kaydırıcılar tek bir kavramda birleşir: kaydırıcı =
parametre. Bugünkü otomatik kaydırıcılar bu sisteme taşınır, ayrı bir yapı olarak
kalmaz.

- Parametre nesnesi `a=2` girişiyle veya kaydırıcı aracıyla oluşur. Kartında
  kaydırıcı ve ayarları bulunur: en küçük, en büyük, adım, tam sayı modu,
  oynat/döngü (animasyon). İstenirse tuvalde de gösterilir. Aralığı görünüme bağlı
  değildir.
- Parametre her ifadede kullanılabilir: `a·x^2+1`, `Çember((0,0),a)`, `(a,2)`,
  `Teğet(f,a)`, `Dizi(1/n,1,a)`. Değişince ona bağlı her şey yeniden hesaplanır.
- Nokta ve doğru kaydırıcıları kalkar; bunlar tuvalde sürüklenerek veya karttaki
  tanım düzenlenerek değiştirilir (öneri 5).
- Öğretim amaçlı komutlar (`Teğet`, `TeğetH/X`, `Limit`) yaklaşım değeri için
  kendiliğinden bir parametre oluşturur. Örneğin `Teğet(x^2,1)` girişi `x₀=1`
  parametresini oluşturur ve teğeti ona bağlar.
- Gereken altyapı: nesneler değer yerine tanım saklar (`r = a`), değer tanımdan
  hesaplanır. Aynı değişiklik karttan yeniden tanımlamanın (öneri 5) ve kaydetme
  biçiminin (öneri 1) de temelidir.

**Uygulandı (2026-10-23):**

- `a=2` kaydırıcı, `b=a+1` başka parametrelere bağlı (kaydırıcısız) bir sayı
  oluşturur; var olan bir parametreye `a=3` yazmak onu değiştirir. Kendine veya
  döngüsel başvuru reddedilir.
- Parametreler nokta koordinatlarında, yarıçapta, `x=a` dik doğrusunda, fonksiyon
  ifadelerinde, `Dizi` sınırlarında ve öğretim komutlarının yaklaşım değerinde
  kullanılabilir. Parametre kullanan bir fonksiyonun doğru mu eğri mi olduğu
  parametre değerinden bağımsız belirlenir (`a·x+1` doğrudur, `x^a` eğridir).
- Tanımı olan nesneler parametre değişince bağımlılık sırasıyla yeniden hesaplanır;
  başka bir fonksiyonu kullanan tanımlar (`f(x+1)`) da artık canlıdır. Kimlik, ad,
  renk ve başvurular korunur. Değerlendirilemeyen tanım (örneğin negatif yarıçap)
  son değerini korur, çizilmez ve kartında `∅` görünür.
- `Teğet` ve `TeğetH/X` sabit bir yaklaşım değeri için kaydırıcı oluşturur
  (`TeğetH` ayrıca `h`, `TeğetX` ikinci x değeri için). `Limit` yaklaşım
  kılavuzlarının uzaklığı için `δ` kaydırıcısını oluşturur. Teğet doğrusu ve limit
  kılavuzları artık nesne seçili olmasa da çizilir.
- Kartlardaki nokta, doğru, dik doğru, çember, limit ve teğet kaydırıcıları
  kaldırıldı. Parametre kartının kaydırıcısı her zaman görünür; kart seçiliyken en
  küçük, en büyük, adım ve oynat/durdur düğmesi açılır. Animasyon değeri gidip
  getirir; durdurmak tek bir geri alma adımı kaydeder.
- Parametreye bağlı noktalar sürüklenmez. Bir parametreyi silmek ona dayanan bütün
  tanımları da siler.
- Henüz yok: parametrenin tuvalde gösterilmesi, parçalı fonksiyon aralık
  sınırlarında parametre, nokta ve doğruları karttan kesin değerle düzenleme
  (adım 3). **Uygulandı (2026-10-25):** parametre kartının ayarlarındaki "Tuvalde
  göster" kaydırıcıyı tuvalin sol üstüne koyar; düğmesi değeri değiştirir, başlığı
  sürüklenince kaydırıcı taşınır (ikisi de tek geri alma adımı), kartın gizle düğmesi
  onu da gizler. Parçalı fonksiyonun aralık sınırları (`x<a`) ve analiz komutlarının
  arama aralığı (`Kök(f,-b,b)`) parametre olabilir.

### İ4. Gruplu araç çubuğu (2026-10-23)

Radyal araç çubuğu en fazla 11 araç alıyor; planlanan araçlar sığmıyor.

**Karar (2026-10-23):**

- Radyal araç çubuğu kalkar. Yerine GeoGebra Classic tarzı, gruplu bir araç
  çubuğu gelir: her grup tek düğmedir, düğme grubun son seçilen aracını gösterir,
  basınca grubun araçları adları ve kısa açıklamalarıyla açılır.
- Gruplar: Taşı; Nokta (Nokta, Kesişim, Orta Nokta); Doğru (Doğru, Doğru Parçası,
  Işın, Vektör); Özel doğrular (Dik, Paralel, Kenar Orta Dikmesi, Açıortay, Çembere
  Teğet); Çokgen; Çember (Merkez ve Nokta, Üç Nokta, Merkez ve Yarıçap, Yay); Ölçüm
  (Açı, Uzaklık, Yay Ölçüsü, Alan, Eğim); Dönüşüm (Noktaya ve Doğruya Göre Yansıt,
  Döndür, Ötele); Fonksiyon (Fonksiyon Üzerinde Nokta, Kök, Ekstremum, İntegral);
  Kaydırıcı. Henüz olmayan araçların grupları, araçlar eklendikçe görünür.
- Geri al, yinele, standart görünüm, yardım ve panel düğmesi çubuğun sağ ucuna
  taşınır; tuvalin sağındaki yüzen düğme sütunu kalkar.
- Dar ekranlarda araçlar alttan açılan panelde ayrı bir "Araçlar" sekmesinde,
  gruplu bir ızgarada durur ("Cebir | Araçlar").
- Araçların adı, simgesi, grubu ve açıklaması tek bir araç kaydından gelir.

**Uygulandı (2026-10-23):** Radyal çubuk ve tuvalin sağındaki düğme sütunu
(akordeon dahil) kaldırıldı. `src/ui/tool-registry.ts` grupları ve araçları tutar;
`src/ui/main-toolbar.ts` çubuğu, grup menülerini, dar ekranda etkin aracın düğmesini
ve paneldeki "Araçlar" sekmesini bu kayıttan üretir. Grup düğmesi son kullanılan
aracı seçer ve grubun menüsünü açar; dışarı tıklamak veya Esc menüyü kapatır. Bir
araç eklemek kayda bir satır ve araç durum makinesine bir tanım eklemektir. Şu an
görünen gruplar: Taşı, Nokta, Doğru, Özel Doğrular, Çember, Ölçüm, Dönüşüm.

### İ6. Klavyede büyük/küçük harf tuşu (2026-10-25)

Matematik klavyesinin harf sekmesinde büyük harf yazılamıyordu; drAW3D'de de.

**Uygulandı (2026-10-25):** harf sekmesinin son satırının başında ⇧ tuşu: bir kez
basınca sonraki harf büyük, iki kez basınca kilitli (altı çizili), üçüncüde kapalı.
Harf tuşları Türkçe büyük harflerini gösterir ve yazar (i → İ, ı → I). Aynı değişiklik
drAW3D'nin klavyesine de yapıldı.

### İ5. Kart düzeni (2026-10-23)

Kartların her zaman iki satır olması hoş görünmüyor. Önerilen seçenekler: (1) boş
değer satırı kalksın; (2) üst satırda ad ve değer, tanım yalnız farklıysa ve kart
seçiliyken altta küçük gri satırda; (3) bir görüntüleme kipi ayarı (değer / tanım /
komut); (4) değerlerin KaTeX ile matematik yazımıyla gösterilmesi. Kullanıcı 1 ve 2'yi
9. adımla birlikte istedi; 3 ve 4 sonraya kaldı.

Ek istek (2026-10-23): çizgi stili seçeneklerinin yanında çizginin görünüşü de
olsun (ör. `Noktalı · · · ·`).

**Uygulandı (2026-10-23):**
- Değeri olmayan kart (serbest nokta, çember, fonksiyon, parametre) tek satırdır.
- Değeri tanımından farklı olan kartlarda (parametreye bağlı nesneler, kesişim,
  yansıma, analiz noktaları, özel doğrular, ölçümler, teğet, bileşke, çokgen,
  integral) üst satır adıyla değerdir (`f: y = 2x+1`, `A=(2,1)`, `b = 3`); tanım
  (`f: y = a*x+1`) yalnız kart seçiliyken altta gri görünür. Kalem tanım metnini açar.
  Değer satırları bunun için adı içerir (`y = 2x+1` yerine `f: y = 2x+1`; parametre
  yarıçaplı çember `b: Çember(A,2)`).
- Türev ve TeğetH/X kartında iki satır da kendi başına bilgi olduğundan iki satır
  kalır; değeri tanımsız (`∅`, `∞`) kartta tanım önde kalır.
- Seçili kartın tamamı vurgulanır.
- Sonraya kalan: görüntüleme kipi ayarı (3) ve KaTeX gösterimi (4).
- **3 ve 4 uygulandı (2026-11-10, kullanıcı isteği; bkz. "Ortak araç çubuğu stili" bölümündeki 2026-11-10 notu).**

### İ7. Birim çember aracı (2026-10-26)

**Durum:** Uygulandı (2026-10-26, kullanıcı onayıyla); ayrıntılar maddenin sonunda.

**İstek:** Birim çember üzerinde bir açının sinüs, kosinüs, tanjant ve kotanjant
değerlerini animasyon tarzında gösteren bir araç. Örnek görsel kullanıcının masaüstünde:
`Unit_Circle_Definitions_of_Six_Trigonometric_Functions.png`. Görselde O merkezli birim
çember, çember üzerinde A noktası ve θ açısı var. sin θ ve cos θ, A'nın eksenlere
uzaklıklarıdır; tan θ x = 1 doğrusunda (B), cot θ y = 1 doğrusunda (C), sec θ x
ekseninde (E), csc θ y ekseninde (D) gösterilir. Her biri ayrı renkte bir doğru parçasıdır.
- Araç seçilip tuvale tıklanınca bu şekle benzer bir çizim yapılır. sin, cos, tan ve cot
  farklı renklerle gösterilir.
- Nesnenin kartında birim çemberin denklemi yazar (`x² + y² = 1`).
- Kartın altında sin, cos, tan, cot kutucukları bulunur. Kutucuk işaretliyse o değer
  gösterilir, değilse gösterilmez.
- Açı kartta bir kaydırıcıyla değiştirilir.

**Öneriler (2026-10-26):**
1. Açı, uygulamadaki olağan bir parametre olur (ör. `θ = 40`). `Teğet`'in x₀
   kaydırıcısını kendisi oluşturması gibi araç da açıyı kendisi oluşturur. Böylece
   Oynat düğmesiyle sürekli döner (animasyon), kaydırıcı tuvalde de gösterilebilir,
   açı başka ifadelerde kullanılabilir (`sin(θ)` grafiği, `(cos(θ), sin(θ))` noktası).
   Kaydırıcı birim çember kartında da görünür.
2. A noktası çember üzerinde sürüklenebilir; açı ve bütün değerler canlı değişir.
   Tahtada kaydırıcıdan daha doğal olur.
3. Değerler kartta sayıyla da yazar (`sin θ = 0,64`, `tan θ = 0,84`). Tanımsızken
   (tan 90°, cot 0°) "tanımsız" yazar, o parça çizilmez.
4. İşaretler görünür olur: II., III. ve IV. bölgede parçalar eksenin öbür yanına düşer,
   değer eksiyle yazılır. Hangi bölgede hangisinin pozitif olduğu kendiliğinden görülür.
5. sec ve csc de seçenek olur (görselde mor ve turuncu). sin, cos, tan, cot varsayılan
   açık; sec ve csc varsayılan kapalı.
6. Renkler görseldekine yakın: sin camgöbeği, cos yeşil, tan mavi, cot koyu yeşil, sec
   mor, csc turuncu. Etiketler parçanın yanında aynı renkte (`sin θ`, `cos θ`).
7. Yardımcılar yalnız gerektiğinde çizilir: x = 1 ve y = 1 kesikli doğruları yalnız tan
   ya da cot açıkken; A'dan eksenlere dikmeler kesikli; θ yayı ve derecesi her zaman.
8. Kartta derece / radyan seçimi; radyanda `π/6` gibi yazım ve kaydırıcıda π'nin katları.
9. Özel açılarda (30°, 45°, 60° …) tam değer (`√3/2`, `1/2`) yazılabilir; kaydırıcı bu
   açılara hafifçe yapışabilir (isteğe bağlı).
10. Aracın komut karşılığı (`BirimÇember()`, `BirimÇember(30)`); kart düzenleme,
    kaydetme/açma, geri alma ve SVG/PNG dışa aktarma diğer nesneler gibi çalışır.
11. Araç çubuğunda "Fonksiyon" grubunda ya da ileride başka trigonometri araçları
    gelecekse yeni bir "Trigonometri" grubunda.

**Kullanıcı kararları (2026-10-26):** Kodlama yine kullanıcının onayını bekliyor.
- **Yer:** Birim çember her zaman orijindedir; tuvalin neresine tıklanırsa tıklansın merkez
  O(0,0) olur, kart `x² + y² = 1` yazar. Çember sürüklenemez.
- **Açı:** Ayrı bir parametre (`θ`); araç onu kendisi oluşturur (öneri 1). Kaydırıcı
  çember kartında da görünür (2026-10-26'da değişti, aşağıya bkz.).
- **Değerler:** Altısı sunulur; sin, cos, tan, cot varsayılan açık, sec ve csc kutucukları
  var ama başta kapalı (öneri 5).
- **İlk sürümde olacaklar:** A noktası sürüklenebilir (öneri 2), derece/radyan seçimi
  (öneri 8), özel açılarda tam değer ve kaydırıcının bu açılara yapışması (öneri 9).
- **Araç çubuğunda yeri:** Çember grubu (öneri 11'in yerine).
- Öneri 3, 4, 6, 7 ve 10 (değerlerin kartta sayıyla yazılması, işaretler, renkler,
  yardımcı çizgiler, `BirimÇember()` komutu) için ayrı bir itiraz yok; plan bunlarla
  birlikte.

**Kullanıcı ayrıntıları (2026-10-26, yalnız not; kodlama onay bekliyor):**
- **Başlangıç:** Araçla oluşturulunca tuvalde yalnız birim çember görünür. θ açısı yine
  baştan bir kaydırıcıya (θ parametresi) bağlıdır.
- **OA ışını:** Karttaki kaydırıcı değiştirildikçe ya da A noktası sürüklendikçe görseldeki
  OA ışını çizilir.
- **Değerlerin kutucukları:** Kartın altındaki her kutucuk kendi değerini çizer ve tuvalde
  gösterir: sin seçilince sin, cos seçilince cos çizilir; diğerleri de öyle. Kutucuklar
  birbirinden bağımsızdır: istenirse yalnız tan, istenirse altısı birden gösterilir. Bu
  yüzden başlangıçta hiçbir kutucuk işaretli değildir (yukarıdaki "sin, cos, tan, cot
  varsayılan açık" kararının yerine).
- **Yardımcı doğrular:** tan seçiliyse x = 1, cot seçiliyse y = 1 doğrusu da görünür.
- **Kaydırıcı aralığı:** θ 0°–720° arasındadır.
- **Çember sabit:** Birim çember her zaman merkezdedir (O), sürüklenemez.
- **A için kutucuk:** "Başlangıçta yalnız çember" ile "A sürüklenebilir" arasındaki soru bir
  kutucukla çözülür (kullanıcı önerisi). Kartta değer kutucuklarının yanında bir de A
  kutucuğu olur; işaretliyken A noktası görünür ve sürüklenebilir, değilse görünmez.
  Başlangıçta işaretli değildir.
- **A kutucuğunun gösterdikleri (kullanıcı onayı, 2026-10-26):** A kutucuğu A noktasıyla
  birlikte OA ışınını ve θ yayını da gösterir. Kapalıyken açı kaydırıcıdan yine değişir.
- **Değer seçilince A da seçilir (kullanıcı kararı, 2026-10-26):** sin, cos, tan, cot, sec ya
  da csc kutucuklarından biri seçilince A kutucuğu kendiliğinden işaretlenir; A noktası, OA
  ışını ve θ yayı da çizilir. Değerler A'ya göre çizildiği için ışın olmadan anlamları
  kaybolur.
- **A kilitli (kullanıcı kararı, 2026-10-26):** Bir değer kutucuğu seçiliyken A kutucuğu
  işaretli ve pasif (soluk, tıklanamaz) kalır; iptal edilemez. Bütün değer kutucukları
  kaldırılınca A yeniden tıklanabilir olur ama işaretli kalır; kullanıcı isterse kaldırır
  (kullanıcı onayı, 2026-10-26).

**Uygulandı (2026-10-26):** Çember grubunda "Birim Çember" aracı ve `BirimÇember()` /
`BirimÇember(45)` komutu. Yukarıdaki kararların hepsi uygulandı; ayrıca:
- Yeni nesne türü `unitCircle` (`geometry/unit-circle.ts` hesaplar, `rendering/unit-circle-painter.ts`
  çizer). Açı θ parametresidir (ikinci çemberde θ2 …), başlangıç değeri 30°, aralığı
  0°–720°, adımı 1°; komutta açı ifade olarak verilirse (`BirimÇember(a)`) kaydırıcı
  oluşturulmaz. θ silinince çember de silinir.
- Değerler kartta sayıyla yazılır: 30°, 45°, 60° … katlarında tam değer (`1/2`, `√3/3`,
  `-√2`), diğer açılarda iki ondalık, tanımsızken "tanımsız" (o parça çizilmez). Çeyrek
  turlar tam hesaplanır, böylece tan 90° gerçekten tanımsızdır.
- Renkler: sin camgöbeği, cos yeşil, tan mavi, cot koyu yeşil, sec mor, csc turuncu;
  kutucuk adları kartta aynı renkte. tan ve cot seçiliyken x = 1, y = 1 ve O'dan geçen OA
  doğrusu, sec ve csc seçiliyken A'daki teğet kesikli çizilir; B, C, D, E görseldeki gibi.
- Yapışma: sürüklenen A, 30° ve 45° katlarına 2° yakınlıkta yapışır ve tam turlarla
  sürekli kalır (350°'den 10°'ye geçince 370° olur). θ kaydırıcısı 1° adımlı olduğu için
  özel açılara zaten tam iner.
- Radyanda açı `π/6`, `3π/2` biçiminde, 15°'nin katı olmayan açılar ondalık olarak yazılır.
- Kutucuklar ve birim seçimi birer geri alma adımıdır; ayarlar kaydetme/açma, otomatik
  kayıt ve karttan yeniden tanımlamada korunur.
- Testler: `tests/unit-circle.spec.ts`, `tests/unit-circle-integration.spec.ts`.

**Kullanıcı istekleri (2026-10-26, uygulandı):**
- Kartta sin, cos, tan, cot bir satırda; A, sec, csc ve Derece/Radyan seçimi ikinci satırda.
- Kaydırıcı birim çember kartında görünmez; açı yalnız ayrı üretilen θ parametresinin
  kartındaki (ya da tuvaldeki) kaydırıcıdan ve A sürüklenerek değişir.
- θ silinince birim çember de silinir (θ çemberin tanımında kullanıldığı için); geri alma
  ikisini birlikte getirir.

## Mobilde yatay kullanım (2026-10-28)

**Kullanıcı isteği (2026-10-28, yalnız not):** mobilde yatay kullanıma izin vermesek nasıl olur?
Değerlendirme (öneri): Android'de yön `MainActivity` / manifestte `screenOrientation` ile
kilitlenebilir; ama kilit yalnız **telefonlara** uygulanmalı (en küçük ekran genişliği < 600 dp).
Tabletler ve Android'li akıllı tahtalar yatay ekranlıdır, dikeye kilitlemek onları bozar. Web'de
yön ancak tam ekranda kilitlenebilir (`screen.orientation.lock`); kilitsiz yatayda bir "telefonu
dik tutun" uyarısı alternatif. Açık sorular: yalnız telefonda mı, yalnız Android paketinde mi,
web'de de mi? Kullanıcı kararı bekliyor.
**Kullanıcı kararı (2026-11-10):** telefonda yatay kullanım kapatılmasın; yön kilidi yok.

## Önerilen geliştirmeler

Önem sırasıyla (2026-10-23).

### 1. Kaydetme, açma ve otomatik kayıt

Şu an kalıcılık yok; sayfayı yenilemek veya uygulamayı kapatmak çizimi siler.

**Dosya uzantısı (2026-10-24):** drAW2D belgeleri `.drw2` uzantısıyla kaydedilecek.
Ailenin kuralı: drAW `.drw`, drAW2D `.drw2`, drAW3D `.drw3` (drAW3D'de uygulandı).

**Zamanlama (2026-10-23):** Sonlara doğru uygulanacak; belge modelinde daha
değişiklikler (tanım tabanlı nesneler, parametreler) olacağından dosya biçimi
ondan sonra belirlenir.

**Uygulandı (2026-10-25):** araç çubuğunun sağındaki Dosya menüsü: Yeni (geri
alınabilir), Aç (Ctrl+O), Kaydet (Ctrl+S), Farklı Kaydet (Ctrl+Shift+S), görüntüyü PNG
veya SVG olarak kaydet. Biçim `document/file-format.ts`:
`{ app: 'drAW2D', format: 1, objects, view }` JSON'u; başka nesnelerin paylaştığı
nesneler (bir doğru parçasının uç noktaları) `{ "$ref": kimlik }` olarak bir kez yazılır.
Açarken türler, kimlikler ve başvurular denetlenir; tanımlar yeniden hesaplanamazsa
belge değişmez. Açmak tek geçmiş adımıdır, görünüm de geri gelir. Masaüstünde dosyalar
yerel diyaloglarla açılıp kaydedilir (`window.drAW2DDesktop.files`, `file:*` IPC; ana
süreç yalnızca diyalogda seçilen yollara yazar); Chromium tabanlı tarayıcılarda File
System Access API ile aynı dosyaya kaydedilir, diğerlerinde indirme ve dosya seçici
kullanılır (`app/files.ts`, drAW3D ile aynı). Belge her değişiklikten bir saniye sonra
ve sayfa kapanırken tarayıcıya kaydedilir; açılışta son çalışma geri yüklenir ve geçmiş
oradan başlar (`GeometryDocument.reset`). PNG tuvalin kendisidir; SVG, çizicilerin
Canvas çağrılarının SVG'ye kaydedilmesiyle (`rendering/svg-context.ts`) vektör olarak
üretilir.

- Web: tarayıcıda otomatik kayıt; dosya olarak indirme ve yükleme.
- Masaüstü: Dosya > Aç/Kaydet, mevcut preload/IPC katmanı üzerinden.
- Belge kopyalanabilir bir nesne grafiği olduğundan JSON'a dönüştürmek kolaydır.
- PNG/SVG olarak dışa aktarma (ders notu, sınav kâğıdı).

### 2. Fonksiyon analizi

- `Kesiştir(f,g)`: iki fonksiyonun ve fonksiyon ile doğrunun kesişimi. Şu an
  yalnızca doğru ve çemberler kesiştirilebiliyor.
- `Kök(f)`, `Ekstremum(f)`, `Dönüm(f)`, `İntegral(f,a,b)` (alanı taralı),
  `Asimptot(f)`.
- Fonksiyon üzerine bağlı, eğri boyunca sürüklenebilen nokta.
- Yeni fonksiyon çizicisindeki sınır ve sıçrama bulma altyapısı sayısal kök
  bulmaya temel olabilir.

**Uygulandı (2026-10-23):** `src/geometry/analysis.ts` her nesneyi ortak bir eğriye
(grafik, dik doğru, çember) çevirir; kökler 512 aralıkta işaret değişimiyle bulunup
ikiye bölmeyle inceltilir, kutuplar ve sıçramalar kök sayılmaz, çift kökler ayrıca
yakalanır. `Kök(f)`, `Ekstremum(f)` (türevin işaret değiştirdiği yerler), `Dönüm(f)`
ve fonksiyonları içeren `Kesiştir(f,g)` (fonksiyon, doğru, dik doğru, çember) bütün
çözümleri x sırasıyla nokta olarak oluşturur; isteğe bağlı aralık `Kök(f,a,b)`,
verilmezse oluşturma anındaki görünür x aralığı. Noktalar kaynaklarına bağlıdır;
parametre veya sürükleme kaynağı değiştirince yeniden hesaplanır, çözüm yoksa `∅`.
`İntegral(f,a,b)` eğri ile x ekseni arasını tarar, değeri kartta görünür; sınırlar
parametre olabilir. Nokta aracı eğriye tıklanınca noktayı eğriye bağlar, nokta
eğri boyunca sürüklenir. Araç çubuğunda "Fonksiyon" grubu (Kök, Ekstremum, Dönüm
Noktası) açıldı; Kesiştir aracı eğrilerle de çalışır.

Sınırlar: nokta sayısı oluşturma anında belirlenir (en fazla 20); sonradan
ortaya çıkan ek çözümler gösterilmez. Analiz komutları fonksiyon adı alır
(`Kök(x^2-4)` gibi doğrudan ifade henüz yok); arama aralığı parametre olamaz;
parçalı fonksiyonlarda ekstremum ve dönüm noktası yok.

**Uygulandı (2026-10-25):** çözüm sayısı artınca kümeye yeni adlı noktalar eklenir
(`document/point-sets.ts`, aynı geçmiş adımında; en fazla 50), azalınca fazlası `∅`
olur. `Kök`, `Ekstremum`, `Dönüm`, `Kesiştir`, `İntegral` ve `Asimptot` fonksiyon adı
yerine ifade de alır; ifade önce olağan bir fonksiyon olarak çizilir. Arama aralığı
parametre olabilir. Ekstremum ve dönüm noktası parçalı fonksiyonlarda parça parça
türevle bulunur; türevin işaret değiştirdiği yerde fonksiyon sürekliyse köşe de
sayılır (`|x|`), kutup sayılmaz (`1/x²`). `Asimptot(f)` görünür aralıktaki kutupları
ve ıraksayan tanım uçlarını düşey, ±∞'daki doğruları yatay/eğik asimptot olarak
kesikli çizer ve kartında listeler; fonksiyon değişince yeniden hesaplanır.

### 3. Parametre kaydırıcıları

Kullanıcı isteği İ3 ile aynı konu; karar ve ayrıntılar orada.

- `a=2` girişi bir kaydırıcı oluşturur; `f(x)=a·x^2+1` gibi ifadeler ona bağlanır
  ve kaydırıcıyla grafik canlı değişir.
- İfadelerdeki ad çözümlemesi (`f(x+1)`) sayısal adlara genişletilir.

### 4. Yeni çizim araçları

- Orta nokta, dik doğru, paralel doğru, açıortay, kenar orta dikmesi.
- Çokgen (alanıyla), ışın.
- Dönüşümler: öteleme, döndürme, doğruya göre yansıtma.
- Her araç mevcut düzene oturur: araç durum makinesi, komut, model, çizici, kart.

**Uygulandı (2026-10-23):** komutlar ve araçlar: `OrtaNokta(A,B)`, `Işın(A,B)`,
`DikDoğru(P,d)`, `ParalelDoğru(P,d)`, `OrtaDikme(A,B)`, `Açıortay(A,B,C)`,
`Çokgen(A,B,C,...)` (kartında alan), `Yansıt(P,d)` (doğruya göre), `Döndür(P,açı,M)`
(açı, `Teğet` gibi kendiliğinden kaydırıcı olur) ve `Ötele(P,A,B)`. Özel doğrular
olağan iki noktalı doğrulardır; ikinci noktaları (kenar orta dikmesinde ikisi)
gizli, adsız yardımcı noktalardır ve doğruyla birlikte silinir, böylece kesişim,
doğruya bağlı nokta ve çizim altyapısı aynen çalışır. Araç çubuğunda Çokgen grubu
açıldı; Nokta, Doğru, Özel Doğrular ve Dönüşüm gruplarına araçlar eklendi; her
aracın imleci izleyen önizlemesi var. Çokgen aracı ilk köşeye tıklanınca kapanır.

Sınırlar: dönüşümler yalnız noktalara uygulanır (doğru, çember veya çokgen
dönüşümü yok); vektör nesnesi, düzgün çokgen, merkez ve yarıçap aracı, yay, alan
ve eğim ölçümü henüz yok.

**Uygulandı (2026-10-25):** `Yansıt`, `Döndür` ve `Ötele` doğru, doğru parçası, ışın,
vektör, denklemli doğru, çember, yay ve çokgeni de dönüştürür. Görüntü aynı türden bir
nesnedir (`a'`); noktaları kaynağın noktalarının görüntüsü olan gizli, adsız
yardımcılardır (noktası olmayan doğru ve yarıçaplı çember için gizli çapa noktaları),
kartı dönüşümü gösterir (`a': Döndür(a,b,M)`) ve döndürme açısı kaydırıcıdır.
Dönüşüm araçlarında ilk tıklama bir nesneyi de seçebilir. `Vektör(A,B)` ok olarak
çizilir, kartında bileşenleri vardır; `Ötele(nesne, vektör)` ve öteleme aracı vektör
kabul eder. `DüzgünÇokgen(A,B,n)` diğer köşeleri adlı noktalar olarak kurar (n
oluşturulurken sabitlenir, 3–30). Yeni araçlar: Vektör, Düzgün Çokgen ve Merkez ve
Yarıçap ile Çember (köşe sayısını ya da yarıçapı küçük bir pencerede sorar), Merkez ve
İki Noktadan Yay (`Yay(M,A,B)`, kartında uzunluk), Alan (`Alan(çokgen | çember)`) ve
Eğim (`Eğim(doğru)`, eğim üçgeniyle). Sınır: yaya ve vektöre nokta bağlanmaz,
yaylar kesiştirilmez.

### 5. Nesne özellikleri ve düzenleme

- Kart girişinden nesneyi yeniden tanımlama, ad değiştirme. **Uygulandı
  (2026-10-23):** kalem düğmesi, çift tıklama, Enter veya F2 kartı düzenlemeye
  açar; metin `ad: tanım` biçimindedir (`f: Doğru(A,B)`, `A = (1,2)`,
  `f: Teğet(x^2,a)`). Enter uygular, Esc ve alandan çıkmak vazgeçer, hatada metin
  düzeltilmek üzere kalır. Ad değişince o ada başvuran tanımlar da güncellenir. Yeni
  tanım nesneye yerinde uygulanır; kimlik, renk ve başvurular korunur, işlem tek
  geri alma adımıdır. Bağlı yapıları olan nesnenin türü yalnız uyumlu türe değişir
  (doğru→doğru, çember→çember, fonksiyon→fonksiyon); kendine veya ona bağlı nesneye
  başvuran tanım reddedilir. Nesneye bağlı noktaya yazılan koordinat noktayı o
  nesne üzerinde taşır. Kesişim ve teğet yeniden tanımlanınca yardımcı noktalar
  sırayla eşlenir ve kimliklerini korur; düzenlenen `Limit` ve `TeğetH/X`
  kaydırıcılarını korur.
- Renk, çizgi kalınlığı ve stili; etiketi gizleme; iz bırakma. **Uygulandı
  (2026-10-23):** seçili kartın palet düğmesi görünüm ayarlarını açar: renk, kalınlık
  (noktada boyut), çizgi (düz, kesikli, noktalı; seçeneklerin yanında örneğiyle),
  etiket ve noktalarda "İz bırak". Yalnız nesneye uyan ayarlar görünür; parametrede
  ayar yoktur. Her değişiklik tek geri alma adımıdır (renk ve kalınlık sürüklenirken
  tek adım); ayarlar yeniden hesaplamada ve yeniden tanımlamada korunur. Gizli
  etiketli ölçümler (açı, uzaklık, yay) yalnız değerini yazar. İz, noktanın geçtiği
  konumları düzlem koordinatında tutar (kaydırma ve yakınlaştırmada yerinde kalır),
  belgeye ve geçmişe girmez; iz kapatılınca veya nokta silinince silinir.
- Doğru ve çemberlerin bütün olarak sürüklenmesi. **Uygulandı (2026-10-23):** doğru,
  doğru parçası, ışın, uzaklık, çember, açı ve çokgen, tanımlayan noktalarının hepsi
  serbestse sürüklenince bütün olarak ötelenir; yapı doğruları (dik, paralel, orta
  dikme, açıortay) kaynak noktalarıyla taşınır. Denklemle verilmiş doğru (`2x+1`,
  `x=3`) denklemi değişerek sürüklenir. Hesaplanan, nesneye bağlı veya parametreye
  bağlı noktası olan nesne yerinde kalır; sürüklenebilen nesnenin üstünde imleç el
  olur. Sürükleme tek geri alma adımıdır, Esc veya ikinci parmak geri alır.
- Sınırlar: iz yalnız noktalarda (doğru ve fonksiyon izi yok); fonksiyon grafikleri
  sürüklenerek ötelenmez. **Uygulandı (2026-10-25):** doğrular, vektörler, çemberler,
  yaylar, çokgenler, fonksiyon grafikleri, teğetler, parçalı fonksiyonlar, eğriler ve
  kapalı eğriler de iz bırakır (`app/traces.ts`); her değişen hali düzlem
  koordinatlarında saklanır (grafikler çizildikleri çoklu çizgi olarak), nesne başına
  150 000 köşeyle sınırlıdır. Parametreye veya başka fonksiyona dayanmayan bir
  fonksiyon grafiği sürüklenince `f(x − a) + b` olur; öteleme bir piksele yuvarlanır,
  ikinci sürükleme ilk ötelemeye eklenir, başlangıca dönünce ilk denklem geri gelir.

### Daha büyük işler

- Kapalı eğriler (`x^2+y^2=4`); ayrı bir çizim algoritması gerekir.
- Parametrik eğriler (`Eğri(cos t, sin t, t, 0, 2π)`), kutupsal grafikler,
  eşitsizlik bölgeleri.

**Uygulandı (2026-10-25):** x ve y içeren, `y = f(x)` ya da `x = c` olmayan her denklem
kapalı eğridir; görünür alan 6 piksellik ızgarada marching squares ile örneklenir, kenar
kesişimleri eğrinin üstüne iyileştirilir, kutup üstündeki işaret değişimi atlanır
(`geometry/implicit.ts`). Hücreden küçük ayrıntılar ve işaret değiştirmeyen eğriler
(`(x²+y²−1)² = 0`) görünmeyebilir. `Eğri(x(t), y(t), t, a, b)` ve
`Kutupsal(r(θ), a, b)` (ya da `r = 2sin(3θ)`) yarım piksel doğrulukla uyarlamalı
örneklenir. Eşitsizlik (`y<x^2`, `x^2+y^2<=4`, `x>1`, `≤`, `≥`) bölgeyi saydam tarar;
sınır kesin eşitsizlikte kesiklidir. Tek başına y (ya da x) içeren eşitsizlikler piksel
sütunlarıyla tam taranır, diğerleri ızgarayla. Bölge yalnız sınırından seçilir, böylece
üstünde düzlem kaydırılabilir. Hepsi parametre kullanabilir ve kartta yazıldığı gibi
görünür; π girişte de yazılabilir. Sınır: bu eğrilere nokta bağlanmaz, kesiştirilmez.

## Açık küçük işler

Kart silme simgesinin Electron'da görünmeme şüphesi incelendi (2026-10-23): Vite
yolu derlemede `../img/clear.svg` olarak yeniden yazıyor, simge `file://` altında
yükleniyor. Electron kontrolü artık CSS arka plan görsellerini de denetliyor.

- Tuvalin sol altındaki mADEMatik bağlantısı (madematik.com) kaldırıldı
  (2026-10-23); ileride uygun bir yere (örneğin yardım penceresi veya bir "Hakkında"
  bölümü) geri eklenecek. Eski işaretleme ve stil Git geçmişindedir.
  **Uygulandı (2026-11-10):** Hakkında penceresine (aşağıdaki "Hakkında penceresi" bölümü).
- ~~Derlemede math.js kaynaklı "500 kB'tan büyük parça" uyarısı; kod bölme ilk
  açılışı hızlandırabilir.~~ **Uygulandı (2026-10-25):** math.js `create(all)` yerine
  yalnız giriş dilinin fonksiyonları, ayrıştırıcı, derleyici ve türevle kurulur; ayrı
  `mathjs` parçasıdır (386 kB, gzip 107 kB; önce bütün uygulama tek parçada 807 kB'tı,
  aynı kodla bölününce 554 kB). Uyarı kalktı; uygulama kodu değişince math.js parçası
  tarayıcı önbelleğinde kalır.
- Aralarında tanımsız noktalar olan çok seyrek tanımlı fonksiyonlarda (`x^x`,
  negatif taraf) çizgi tanımsız bölgenin üstünden geçebilir; düzeltmek her
  grafiğin maliyetini ikiye katlar.
- ~~Android/iOS paketleme: platform ve dağıtım yolu (mağaza, APK, PWA) kararı
  bekliyor.~~ Android uygulandı (2026-10-25), bkz. "Android paketi"; iOS beklemede.
- ~~**Matematik klavyesinin yüksekliği sabit olmalı (2026-10-25, kullanıcı notu,
  drAW3D'nin telefon denemesinden):** Sekmeler ("123", "f(x)", "abc", "Komutlar")
  arasında geçince klavyenin yüksekliği değişiyor; uzun sekmede giriş alanının üstü
  kapanıyor. Yükseklik sabit olsun, giriş alanı açık kalsın.~~ **Uygulandı
  (2026-10-25, drAW3D ile birlikte):** Bütün sekmeler beş satır yüksekliğinde; az satırlı
  sekmelerin tuşları uzar, komutlar sayfanın içinde kayar. Dar ekranda klavye açıkken
  alt panel uzar (`clamp(42%, 440px, 80%)`), giriş alanı klavyenin üstünde kalır. Test:
  `tests/math-keyboard.spec.ts` (dokunmatik ekran).
- **Logo/simge (2026-10-25, kullanıcı notu):** Şu anki simge y = x² grafiği gibi.
  Grafik yerine drAW2D'nin "W" harfi eksenler üzerinde çizilmiş gibi tasarlanabilir.
  Karar verilmedi; drAW3D'nin simgesi için de benzer bir not var (küpün içinde "AW").
  **Uygulandı (2026-10-25, kullanıcının "drAW3D aşamasına getirelim" isteğiyle):**
  drAW3D'de seçilen E taslağının ailesinden A taslağı — noktalar ve doğru parçalarıyla
  çizilmiş mavi A ve kırmızı W, oklu eksenler ve hafif ızgaralı bir koordinat düzleminde.
  Taslaklar kullanıcının masaüstünde (`drAW2D-logo-A/B/C`): B, ortada kesişen kırmızı
  eksenler üzerinde tek W; C, A'nın mavi kâğıtlı, harfleri x ekseninde duran biçimi.
  Kaynak `public/img/app-icon.svg`; web, masaüstü paketleri ve Android simgeleri
  `scripts/icons.sh` ile ondan üretilir. **Karar (2026-10-25, kullanıcı):** A kalır.

## Akıllı tahta bulguları (2026-10-28)

Yol 1: tahta dizüstünün ikinci ekranı (HDMI, 1920×1080), güncel kod `npm run dev` ile; tahtanın
dokunmatiği bu düzende çalışmadı (drAW `docs/tahta-test-notlari.md`). Kodlama kullanıcı onayı
bekliyor.

- **Kullanıcı bulgusu — tam ekranda ekran klavyesi açılmıyor.** drAW'da Linux tahta profilinde
  metin düzenlerken ETA Klavye / Onboard'u D-Bus ile açan köprü var
  (`src/platform/ScreenKeyboardBridge.ts`, `electron/screen-keyboard.ts`); drAW2D'de yok.
  **Kullanıcı kararı (2026-10-28):** ETA Klavye köprüsü yerine drAW2D'nin kendi matematik
  klavyesi her yerde kullanılır (tam ekranda da görünür; Pardus, Windows, Android, web aynı).
  **Uygulandı (2026-10-28):** klavye odaklanan her yazı alanına yazar (komut kutusu, düzenlenen
  kart, soru penceresi, yardım araması); modal soru penceresine ve yardım penceresine taşınır,
  kapanınca panele döner; ⏎ pencerede Tamam'a basar. Dokunmatik ekranda alan odaklanınca açılır —
  fare gibi tanıtılan tahta dokunmatiği de (`any-pointer: coarse` ya da `maxTouchPoints > 0`);
  kullanıcının kapattığı alanda yeniden açılmaz. `tests/math-keyboard.spec.ts` "akıllı tahta".
- **Kullanıcı bulgusu — eksen yardımcı çizgileri (ızgara) tahtada görünmüyor.** Ekran
  görüntüsünde de çok soluk.
- **Kullanıcı değerlendirmesi:** eksen sayıları, nokta adları ve ölçü etiketleri okunuyor;
  çizgiler, kartlar ve araç simgeleri sınıfın arkasından seçiliyor. Masaüstü boyutları
  tahtada yetiyor; ayrı bir tahta görünümü şimdilik gerekmiyor.
- **Gözlem (Claude):** otomatik renklerden bazıları soluk (sinüs açık gri aldı); beyaz
  zeminde soluk renk seçilmemesi düşünülebilir.
- **Ölçüm (masaüstü sürüm, tahtada, 2026-10-28):** `src/rendering/coordinate-grid.ts` ara
  çizgiler `#e8edf2` 0,6 px → zemine göre 1,1 : 1; birim çizgiler `#c7d0da` 0,9 px → 1,3 : 1;
  eksenler `#d94b4b` 1,6 px → 3,3 : 1 (ince çizgi için önerilen en düşük 3 : 1).
- **Öneri (ızgara):** birim çizgileri yaklaşık `#8f9cab` 1,2 px (≈ 3 : 1), ara çizgileri
  `#cfd7df` 0,8 px; ya da Görünüm menüsüne "Izgara: açık / koyu" seçeneği. **Uygulandı
  (2026-10-28):** birim `#8f9cab` 1,2 px, ara `#cfd7df` 0,8 px (`coordinate-grid.ts`
  `MAJOR_LINE`/`MINOR_LINE`; ekran ve SVG dışa aktarımı aynı renkleri kullanır).
- **Ekran klavyesi bulgusu bu düzende denenemedi:** dizüstünde ETA Klavye / Onboard yok,
  GNOME ekran klavyesi kapalı ve yalnız dokunmatik girişte açılıyor; tahtanın kendi
  bilgisayarında denenecek.
- **Kullanıcı bulgusu — üç noktadan çember çizerken ilk iki nokta arasında doğru parçası
  önizlemesi çıkıyordu** (açı aracıyla ortak önizleme). **Uygulandı (2026-10-28):** yalnız çember
  önizlenir; açı aracı kollarını çizmeye devam eder (`tests/app-tools.spec.ts`).
- **Yan bulgu:** komut kutusunda `A=(1,2)` "Matematik ifadesi okunamadı" diyor; noktalar
  `(1,2)` ile adsız girilip kendiliğinden ad alıyor. drAW3D `A=(1,2,3)` kabul ediyor.
  **Öneri:** `A=(1,2)` biçimini de kabul etmek.
  **Durum (2026-11-10, kullanıcı istedi):** zaten destekleniyormuş — 2026-10-31'deki vektör işleriyle `A=(1,2)`
  adlı nokta olarak okunuyor (`namedCoordinates`). Komut kutusundan `A=(1,2)` ve `B = (1.5, -2)` için arayüz
  testi eklendi (`features-integration.spec.ts`).

## Paket yeniden derlemesi (2026-10-27)

Kullanıcı kararıyla v0.1.2'nin paketleri (Linux, Windows, Android) sürüm yükseltmeden `main`'in
`ed9a4ed` commit'inden yeniden derlenip yerine kondu (Actions → Sürüm paketleri → Run workflow).
Paketlerde birim çember aracı var; `v0.1.2` etiketi ise eski kodu (`3015973`) gösteriyor. Bir sonraki
sürüm (0.1.3) bu farkı kapatır.

## Android paketi

**İstek (2026-10-25, kullanıcı):** drAW2D de drAW3D'nin aşamasına getirilsin: Android
sürümü, logo, APK imza anahtarı.

**Uygulandı (2026-10-25):** drAW3D'deki Capacitor 8 projesi `android/` olarak alındı;
kararlar drAW3D yol haritasının A2 maddesindeki gibi (yalnız GitHub Releases, ileride
Play Store'a geçilebilecek biçimde; iOS beklemede).
- Kimlik `com.madematik.draw2d` (Electron'daki `AppUserModelId` ile aynı; Play Store'da
  yayımlanınca değişmez). Sürüm adı ve kodu `package.json`'dan (0.1.1 → 101), Android
  7.0+ (minSdk 24).
- Dosyalar Android'in belge seçicileriyle açılır ve kaydedilir (izin istemez, açılan
  dosyaya Kaydet aynı dosyaya yazar), PNG ve SVG aynı yolla. Kaydetmede önce yer
  sorulur, veri sonra yazılır; belge `application/octet-stream` türüyle kaydedilir, adı
  `.drw2` kalır (drAW3D'nin telefon denemesinde bulunan iki hata baştan yok). drAW2D'de
  yazdırma olmadığı için eklentide yazdırma yok.
- `.drw2` dosyasına dokununca drAW2D ile açılır (uygulama kapalıyken ve açıkken); açmak
  geri alınabilir.
- Geri tuşu önce açık olanı kapatır: aracın sorduğu değer penceresi, araç çubuğu ya da
  Dosya menüsü, yardım, matematik klavyesi, yarım çizim ya da araç, dar ekranda alt
  panel; sonra uygulamayı arka plana alır. Arka plana geçerken belge otomatik kaydedilir.
- Sürüm iş akışı ve `release-assets.mjs` drAW3D ile yine aynı dosya: Android işi APK'yı
  üretir, imzasını denetler, `drAW2D-android.apk` olarak yayımlar; sürüm notu ve
  `SHA256SUMS.txt` APK'yı içerir. İmza ortam değişkenleri iki projede ortak adlarla
  `ANDROID_KEYSTORE*` oldu (drAW3D eski `DRAW3D_*` adlarını da okur). drAW da aynı
  dosyayı kullanır.
- Yerelde test anahtarıyla imzalı APK derlendi ve denetlendi (`apksigner`, kimlik,
  sürüm, etiket, paketteki web dosyaları).

**İmza anahtarı (2026-10-25, kullanıcı kararı):** drAW3D ile aynı anahtar kullanılır;
ortak kullanıldığı için dosyanın adı `draw3d-release.jks` iken `draw-general-release.jks`
oldu (kullanıcının `~/Belgeler/drAW-anahtar/` klasöründe, yalnız sahibi okuyabilir). Ad imzayı ve
secret'ları etkilemez. Play Store'a geçişte bu anahtar iki uygulamanın da uygulama imza
anahtarı olur (Play buna izin verir); risk, kaybolursa ya da ele geçerse iki uygulamanın
birden etkilenmesidir. Anahtar dosyası drAW2D deposuna `ANDROID_KEYSTORE_BASE64` secret'ı
olarak yüklendi.

**Anahtarın yeni adı (2026-11-03, kullanıcı kararı):** dosya `~/Belgeler/YEDEKLER/madematik-release.jks`,
takma adı `madematik` oldu; `ANDROID_KEYSTORE_BASE64` ve `ANDROID_KEY_ALIAS` secret'ları dört depoda
yenilendi. Sertifika (`CN=mADEMatik`, SHA-256 `84f78df0…b856f1fa96`) aynı kaldı, imza değişmedi.

**Bekleyen:**
- Dört imza secret'ı drAW2D deposunda (2026-10-25). Kullanıcı aynı gün anahtarın takma
  adını (alias) değiştirdi; sertifika SHA-256 aynı kaldı, anahtar dosyası secret'ı iki
  depoda yenilendi, drAW3D'nin `ANDROID_KEY_ALIAS` secret'ı da güncellendi. Parolaların
  doğruluğu ilk Android derlemesinde (yayımlamadan çalıştırılabilir) görülecek.
- Sürüm yükseltme ve yayımlama drAW de aynı aşamaya gelince yapılacak (kullanıcı kararı,
  2026-10-25).
- Telefonda deneme yapıldı (aşağıda); bulunan 3 sorun karar bekliyor.
- drAW'ın iş akışı artık Android işi olan ortak kopya (2026-10-25); CLAUDE.md'deki
  "drAW'da Android işi yok" geçici istisna notu drAW gönderilince kaldırılabilir.

### Telefonda deneme (2026-10-25)

Xiaomi 2201116TG, Android 13, MIUI 14, sistem yazı ölçeği 1,5×; test anahtarıyla imzalı
APK, USB ile kuruldu (gerçek anahtarlı APK'dan önce kaldırılmalı).

**Çalışanlar:** açılış; matematik klavyesi (sistem klavyesi açılmıyor); `x^2` ve
`sin(x)` girişi, kart ve grafik; geri tuşu sırası (matematik klavyesi → alt panel →
arka plan); uygulama kapatılıp açılınca otomatik kayıttan geri yükleme; Kaydet (belge
seçicisi, `adsız.drw2` 282 bayt, geçerli içerik); Aç (seçiciden aynı dosya geri geldi,
geri alınabilir); PNG dışa aktarma (785×1646, doğru görüntü); iki parmakla yakınlaştırma
ve kaydırma; standart görünüm; `.drw2` dosyasını "görüntüle" isteğiyle açma (Android
"Şununla aç" seçicisinde drAW2D ilk sırada, yeni simgesiyle): uygulama açıkken ve
kapalıyken belge yüklendi.

**Bulunanlar (henüz düzeltilmedi):**
1. **Sistem yazı ölçeği bütün arayüz yazılarını büyütüyor.** Android WebView, yazı boyutu
   ayarını (bu telefonda 1,5×) sayfaya uyguluyor: 100 px'lik yazı 150 px oluyor (giriş
   alanı, kartlar, menüler, yardım). drAW'da düğme yazıları taştı ve metin düzenleyici
   tuvaldeki yazıdan büyük göründü; drAW'da `MainActivity.onCreate` içinde
   `getBridge().getWebView().getSettings().setTextZoom(100)` ile düzeltildi. drAW2D ve
   drAW3D için de aynı satır önerilir (drAW3D de aynı biçimde etkilenir).
   **Uygulandı (2026-11-10, kullanıcı isteği):** `MainActivity` aynı satırı çağırır. Telefonda denenmedi (telefon
   o sırada bağlı değildi); Android derlemesi geçti.
2. **Yatay ekranda üst çubuk üst üste biniyor** (839×343 CSS px, alt panel yanda sütun):
   araç grupları ile işlem düğmeleri (Dosya, Geri al, Yinele, Sil, Standart görünüm)
   aynı yere çiziliyor; Dosya çokgen grubunun, Geri al çember grubunun üstünde.
   Ekran görüntüsü kullanıcının masaüstünde: `drAW2D-yatay-ust-cubuk.png`. Dikeyde
   (392 px) yalnız etkin araç ve işlemler görünüyor, sorun yok. Bkz. "Üst çubuk önerisi".
3. **Dosya menüsü telefonda klavye kısayollarını gösteriyor** (Ctrl+O, Ctrl+S,
   Ctrl+Shift+S); dokunmatik telefonda anlamsız. Android'de (ya da klavyesiz dokunmatik
   cihazda) gizlenmeli.
   **Uygulandı (2026-11-10, kullanıcı isteği):** fareli olmayan dokunmatik cihazda (`hover: none` ve
   `pointer: coarse`: telefon, tablet, Android uygulaması) Dosya menüsü kısayolları gizlenir; bilgisayarda görünür.
4. Android'in belge seçicisi kaydedilen dosyaları "0 B" gösteriyor; dosyalar diskte dolu
   (drAW3D'ninkiler de). Android'in medya dizini boyutu geç güncelliyor; uygulama hatası
   değil, işlem gerekmiyor.

### Üst çubuk önerisi (2026-10-25, kullanıcı isteği: önce öneri, uygulanmayacak)

Kullanıcı üst çubuğun iki satır ya da başka biçimde tasarlanmasını sordu; drAW3D yol
haritasındaki Y11 notuyla aynı konu (iki uygulama `main-toolbar.ts`'yi paylaşır, birlikte
değiştirilmeli). Seçenekler: iki satır, "⋯" menüsü, alt panel düğmesini panelin
tutamacına taşımak. Kullanıcı "⋯" menüsünün denenmesini istedi.

**Denendi (2026-10-25, drAW2D'de; drAW3D'ye henüz taşınmadı):** Çubuk sığmadığında
az kullanılan işlemler (Yardım, Standart Görünüm, Temizle, bu sırayla), sonra sondaki
araç grupları "⋯" menüsüne geçer; Dosya, Geri Al, Yinele, panel düğmesi ve ilk grup
(Taşı) hep çubukta kalır. "⋯" yalnız bir şey sığmadığında görünür; menüde işlemler ve
grup başlıkları altında araçlar durur; etkin araç menüdeyse "⋯" vurgulanır. Esc, dışarı
dokunuş ve Android geri tuşu menüyü kapatır. Genişlik değişince (pencere, yan panel)
yeniden hesaplanır. Sonuç: 1600/1100 px'de değişiklik yok; 839×343'te (yatay telefon,
panel açık) üst üste binme yok, 4 grup ve 3 işlem menüde; 360 px'de Yardım ve Standart
Görünüm menüde. `tests/toolbar-overflow.spec.ts` (7 test) ve bütün testler (281) geçti;
telefonda yatayda menüyü açma, parmakla kaydırma, araç seçme ve geri tuşu denendi.
**Bekleyen:** kullanıcının değerlendirmesi; beğenilirse drAW3D'ye taşınması (aynı
`main-toolbar.ts`/`toolbar.css`, drAW3D kendi `overflowActions` listesini verir).



## Akıllı tahta testleri — yöntem (2026-10-26)

**Kullanıcı kararı:** Projelerde biraz daha ilerledikten sonra yapılacak; gerekirse üç yol sırayla
denenir:

1. **HDMI + dokunmatik USB ile tahta bilgisayara bağlı:** tahta büyük bir dokunmatik ekran olur;
   `npm run dev` ile anında deneme. Dokunma, iki parmak, araç çubuğu, kalınlık/renk görünürlüğü
   için. drAW2D'de ayrı bir tahta modu yok; dokunuş kayarsa ekran yansıtılır ya da
   dokunmatik HDMI çıkışına eşlenir. Çizimi bilgisayar yaptığı için tahtadaki gecikmeyi göstermez.
2. **Tahtanın kendi bilgisayarında, kurmadan:** `npm run dev -- --host`, tahtanın tarayıcısında
   `http://<bilgisayar-IP>:5173/`. Gerçek tahta donanımında web sürümü; gecikme için. Aynı
   ağ gerekir (okul ağı ayırıyorsa telefon paylaşımı). Electron'a özgü işleri sınamaz.
3. **Kurulu paketle (.deb / AppImage):** ETAP'a özgü maddeler (ETA Klavye, ekran alıntısı, klasör
   bağı, paket davranışı) ve sürüm öncesi son kontrol.


## Noktayı küçük karelere yapıştırma (istek ve uygulama, 2026-10-31)

**Kullanıcı isteği:** Nokta seçerken nokta, koordinat düzlemindeki küçük karelere yapışsın; tam sayıya değil.
Kullanıcı kararları: her zaman yapışır (yalnız yakınken değil); açılıp kapanır; anahtar açıksa sürüklerken de
yapışır; fare, kalem ve parmakta çalışır; varsayılan açıktır; düğmenin simgesi mıknatıstır.

**Uygulama:**
- Nokta, ekranda çizili ince çizgilerin en yakın kesişimine gelir. Adım ızgaranın kendi ara adımıdır (büyük
  aralık / 5; `coordinate-grid.ts` `snapToGrid`, çizimle aynı hesap): yakınlaştırınca incelir, x ve y ayrı
  hesaplanır, π birimli x ekseninde π'nin katlarıdır. Değerler kayan nokta gürültüsü taşımaz (1,4; 1,4000…1 değil).
- Yalnız serbest nokta yapışır. Var olan nokta seçilir; nesne üzerine konan nokta nesnede kalır. Köşede zaten bir
  nokta varsa (yakalama sınırının dışında olsa da) yenisi açılmaz, o kullanılır. Araçların aldığı noktalar ve
  önizlemeleri aynı yoldan geçer (`pointCandidate`, `ToolInput.grid`).
- Sürükleme: serbest nokta köşeye oturur; şekil sürüklenirken yakalanan yere en yakın tanım noktası oturur, şekil
  onunla kayar, boyu bozulmaz. Denklemli doğru ve grafik tam kare adımlarla kayar. Nesneye bağlı nokta ve birim
  çemberin A'sı değişmez (`ObjectDrag.anchor`).
- Seçerken titreyen el: kareye oturmamış eski bir nokta tıklanınca oynamasın diye basılan yerden 3 piksel (parmakta
  8) uzaklaşılana kadar sürükleme başlamaz. Başlangıca dönülünce nokta eski kesin değerine döner.
- Mıknatıs düğmesi (`#gridSnap`, "Karelere Yapıştır", `public/img/magnet.svg`) Yinele'nin yanındadır; açıkken mavi ve
  vurguludur, basınca kısa bir bildirim çıkar. Tercih cihaza aittir (`drAW2D.gridSnap`, localStorage), dosyaya
  yazılmaz. Dar çubukta en son "⋯" menüsüne geçer, orada işaretli görünür. Eski dosyalardaki noktalar kaymaz.

**Doğrulama:** `tests/grid-snap.spec.ts` (14 test: hesap, fare, kalem, köşedeki nokta, nesne üzerindeki nokta, araçlar,
sürükleme, titreme, anahtar, kalıcılık); parmak `touch-integration` ve `toolbar` testlerinde. Tam koordinat bekleyen 8
test yeni değerlere çekildi, keskin konuma bağlı 2 `rendering` testi anahtar kapalı çalışır. Bütün testler (319) geçti.
Masaüstü ve telefon boyutunda ekran görüntüleriyle bakıldı. Gerçek tahtada denenmedi.


## Vektör işlemleri (istek 2026-10-31; üç aşama da uygulandı)

**Kullanıcı isteği:** Vektörlerle işlem yapılabilsin. **Kararlar (kullanıcı, 2026-10-31, "önerilerin hepsi uygun"):**
üç aşama sırayla, her aşamadan sonra kullanıcı dener; sonuç vektörü ilk yazılan vektörün başlangıcından çıkar;
`u=(3,2)` orijinden vektör verir; `B=A+u` nokta verir; iç çarpım yalnız komutla yazılır (`u*v` hata olur); komut adları
`Uzunluk` (`Length`) ve `İçÇarpım` (`Dot`).

**1. aşama, uygulandı (2026-10-31):** Yazıyla doğrusal birleşim.
- `w=u+v`, `u-v`, `2u`, `-u`, `u/2`, `2*(u-v)+w`, `a*u-v` (a kaydırıcı). Ad verilmezse (`u+v`) sıradaki vektör adı alınır.
- `u=(3,2)`: küçük harfli ad orijinden vektör (orijindeki nokta ortak kullanılır, uç sürüklenir). `P=(3,2)`: büyük harfli
  ad adlı nokta. `R=P+2u` ya da `A+u-v`: nokta.
- Sonuç gerçek bir `vector` nesnesidir: başlangıcı ilk vektörün A noktasıdır (paylaşılır), ucu gizli yardımcı noktadır
  (`vectorSum` kısıtı, `geometry/constructions.ts`); katsayılar kısıtta durur, vektörler canlı okunur. Kaydırıcı değişince
  katsayılar `definitions.ts` `updateInPlace` ile yenilenir. Yazılan metin `vectorExpression` alanında durur, kartta
  `w: u+v` görünür; ad değişince metin izler. Sonuç sürüklenmez, Ötele'de ve başka işlemde kullanılır, `.drw2`'ye yazılır.
- Bağlı vektör silinince sonuç da silinir. `u-u` hata vermez: kartta `(0,0)`, çizilecek ok yoktur.
- `commands/vector-expressions.ts` ifadeyi çözümler; hatalar Türkçe ve vektör diliyle: iki vektörün çarpımı, vektörle sayı
  toplama, vektöre bölme, `sin(u)`, `2A+u`, `u-A`. Parser belgeyi görmediği için ayrım hazırlık aşamasında yapılır: yazım
  `function`/`parameter` olarak gelir, içinde vektör adı varsa vektör ifadesidir. `e` gibi ayrılmış adlı vektör sabit sayılır.
- Yardıma üç satır eklendi. `tests/vector-operations.spec.ts` (13 test); bütün testler geçti; ekranda bakıldı. Gerçek tahtada denenmedi.

**2. aşama, uygulandı (2026-10-31):** Ölçümler.
- `Uzunluk(u)` (`Length`), `İçÇarpım(u,v)` (`Dot`, `DotProduct`), `Açı(u,v)` (`Angle`). Ad verilebilir: `k=Uzunluk(u)`. Ad
  verilmezse uzunluk ve iç çarpım sıradaki harfi, açı `α`, `β`... alır. Üç noktalı `Açı(A,B,C)` eskisi gibi çalışır.
- Tek nesne türü: `vectorMeasure` (`measure`, `sourceIds`). Değer saklanmaz, Alan ve Eğim gibi gösterildiği yerde hesaplanır
  (`constructions.ts` `vectorMeasureValue`), bu yüzden uç sürüklenince ve kaydırıcıyla canlı değişir.
- Açı 0° ile 180° arasındadır, sıra sonucu değiştirmez (`Açı(u,v)` = `Açı(v,u)`). Sıfır vektöründe açı tanımsızdır (kartta
  boş), uzunluk ve iç çarpım 0'dır.
- Argüman ifade olabilir: `Uzunluk(u+v)`, `İçÇarpım(u+v,u-v)`. İfade önce vektör olarak çizilir (`Kök(x^2-4)` gibi); ölçümün
  kendi adı ara vektörden önce ayrılır. `Uzunluk(u')` gibi görüntü vektörleri de ölçülür.
- Düzlemde: uzunluk vektörün yanında, adının karşı tarafında; açı yay ve değerle, yalnız iki vektör aynı noktadan başlıyorsa;
  iç çarpım yalnız kartta (görünüm ayarı yoktur). Başlangıçları ayrı vektörlerde açı kartta kalır.
- Vektör silinince ölçümü de silinir, ad değişince kart izler, kart düzenlenir, `.drw2`'ye yazılır. `u*v` hatası artık
  `İçÇarpım(u,v)` yazımını önerir.
- Ölçüm sonucu başka ifadede sayı olarak kullanılamaz (`u/Uzunluk(u)` ile birim vektör, `2k` olmaz); Alan ve Eğim de öyledir.
- `tests/vector-operations.spec.ts`: 10 test daha (toplam 23); bütün testler geçti; ekranda bakıldı. Gerçek tahtada denenmedi.

**3. aşama, uygulandı (2026-10-31):** Tahtada gösterim.
- (2026-11-01'de değişti: araçlar ayrı Vektör grubuna taşındı, Sayıyla Çarp `k` kaydırıcısına bağlandı; aşağıdaki bölüme bakın.)
- Araç çubuğunda Doğru grubuna, `Vektör`ün altına üç araç: Vektör Topla, Vektör Çıkar (iki vektör seçilir, ikincisi birincisinden
  çıkarılır), Vektörü Sayıyla Çarp (vektör seçilir, katsayı sorulur: `2`, `-1/2`, `a`, `a+1`). Araçlar yazılmış ifadeyle aynı yoldan
  gider (`vectorExpression`), sonuç canlıdır, tek adımda geri alınır. Vektörün ucundaki nokta tıklanırsa da o vektör seçilir.
  Ayrı grup denendi; 1100 piksel genişlikte çubuğu taşırdığı için Doğru grubuna alındı.
- Kesikli yapım çizgileri (`constructions.ts` `vectorGuides`): aynı noktadan başlayan iki vektörde paralelkenar; öteki durumlarda
  terimler sonucun başlangıcından uç uca dizilir. Zaten çizili olan vektörle çakışan kenar çizilmez; katsayılı terim (`2u`) ve
  çıkarma (`-v`) kesikli görünür. Tek terimli sonuçta (`2u`) çizgi yoktur.
- Sonucun görünüm ayarında "Yapımı göster" kutusu (`guidesHidden`, varsayılan açık); dosyaya yazılır, geri alınır.
- Araçların ortaya çıkaracağı iki eksik de giderildi: `u'` gibi üslü adlar işlemde kullanılır (`u'+v`); vektör adları ayrılmış `e`
  harfini atlar (sekizinci vektör `e` olup işlemde sabit sayılıyordu).
- `tests/vector-operations.spec.ts`: toplam 31 test; ekranda bakıldı. Gerçek tahtada denenmedi.

## Vektör grubu ve k kaydırıcısı (istek ve uygulama, 2026-11-01)

- Vektör, Vektör Topla, Vektör Çıkar ve Vektörü Sayıyla Çarp, Doğru grubundan ayrı **Vektör** grubuna taşındı.
- Sayıyla Çarp artık katsayı sormaz: vektör seçilince `k=2` kaydırıcısı (-5 ile 5 arası, 0,1 adım) ve `k*u` çarpımı tek adımda oluşur.
  İkinci çarpım `k1`, sonraki `k2` kaydırıcısını alır. Vektör ya da kaydırıcı değişince çarpım güncellenir; `k` silinince çarpım da silinir, tek
  geri alma ikisini getirir. Çarpım katsayısı kartta elle değiştirilebilir (`w: 3*u`). İkonda x yerine k var.
- Yeni grup 1100 piksel genişlikte çubuğu taşırıyordu; 701-1180 piksel arasında düğmeler 36 piksele indi, hepsi sığıyor.
- Mıknatıs düğmesi açıkken de öteki düğmeler gibi koyu; açık olduğu arka planından anlaşılır.

## Vektörü bileşenlerine ayırma (istek ve uygulama, 2026-11-01)

- Vektör grubunda **Bileşenlere Ayır**: vektör seçilir; boş yere tıklanırsa eksenlere (`u_x`, `u_y`), doğruya ya da başka vektöre tıklanırsa ona paralel
  ve dik parçalara (`u_p`, `u_d`) ayırır. Komutla: `Bileşenler(u)`, `Bileşenler(u,d)`. Her bileşen vektörün başlangıcından başlar (kullanıcı kararı).
- Bileşenler canlıdır (`vectorComponent` kısıtı): vektör ya da doğru değişince güncellenir, silinince bileşen de silinir, tek adımda geri alınır, `.drw2`'ye yazılır.
- Vektörün ucundan bileşen uçlarına kesikli yapım çizgileri iner; kartın "Yapımı göster" ayarıyla kapatılır.
- `∥` ve `⊥` işaretleri ad olarak kullanılamadığı için paralel `u_p`, dik `u_d` adını alır (`p`: paralel, `d`: dik).
- Sonraya bırakıldı: dik olmayan iki doğrultuya ayırma (paralelkenar kuralı). **Uygulandı (2026-11-10):** bkz. aşağıdaki
  "Kullanıcı istekleri (2026-11-10)" notu.

## Ortak araç çubuğu stili (2026-11-10, kullanıcı isteği; awCELL, awPDF, drAW, drAW2D, drAW3D; kodlanmadı)

Kullanıcı: "Bu menü sistemini awPDF ve drAW kardeşlerde de uygulayabileceğimiz bir şey olmalı. Aynı stile çekebilmek
için." awCELL'de araç çubuğu 39 düğmeden 13 düğmeye indirilirken kararlaştırıldı.

**Ortak kurallar** (beş projenin yol haritasında aynı; birinde değişirse ötekiler de güncellenir; ayrıntılı not ve
gerekçeler `awCELL/docs/yol-haritasi.md`'de):

1. **Taşma menüsü ☰ / ✕:** Sığmayan düğmeler sondan başlayarak ☰ menüsüne geçer; açıkken düğme ✕ olur ("Menüyü Aç" /
   "Menüyü Kapat"). "⋯" ve kaydırma okları kullanılmaz; pencere boyutu değişince yeniden hesaplanır. Örnek: awPDF
   `src/ui/toolbar.ts` (`mountOverflowMenu`).
2. **Kapanma:** ✕, dışarıya dokunma, Esc, Android geri düğmesi, menüden bir iş seçme (art arda seçim yapılan gruplar
   hariç).
3. **Gruplar:** Çubukta grup başına tek düğme ve ▾; tıklayınca açılır, üstüne gelince değil; aynı anda tek pencere.
4. **Son kullanılan:** Grup düğmesi son seçilen aracı/işi gösterir (drAW2D'deki gibi).
5. **Durum gösterimi:** Grubun içindeki etkin seçim grup düğmesinden de anlaşılır.
6. **☰ menüsünün içi:** Grup başlıkları simge ve etiketle görünür, yerinde (akordeon gibi) açılır, aynı anda tek grup
   açık. Herkesin tanıdığı simgeler grup içinde yalnız simge olarak yan yana; yanlış anlaşılabilecekler simge ve
   etiketle. Tek düğmeler simge ve etiketle, doğrudan iş yapar. Gerekçe: dokunmatikte ipucu (`title`) çıkmaz.
7. Dokunma alanları çubukta ve menüde aynı büyüklükte kalır.

Ortak kod paketi yok; her proje kendi kopyasını yazar, davranış aynı tutulur. Önce awCELL'de uygulanacak; bu proje
sonra, kullanıcı onayıyla.

**drAW2D'ye uyarlama (öneri, açık sorular):**
- Gruplar ve son kullanılan aracı gösteren grup düğmesi zaten var; ortak stilin kaynağı bu.
- Değişecek: geniş düzendeki "⋯" taşma menüsü (`src/ui/main-toolbar.ts`, `createOverflow`) ☰ / ✕ olur; menünün içi
  6. kurala göre düzenlenir (grup başlıkları etiketli, yerinde açılır).
- Açık soru: dar düzendeki alt paneldeki Araçlar sekmesi kalsın mı, yoksa ☰ menüsüyle mi birleşsin?

**Kullanıcı kararları (2026-11-10):** "⋯" taşma menüsü ☰ / ✕ olsun; telefonda alt paneldeki Araçlar sekmesi kalsın;
çubuk üstte kalsın (drAW'daki gibi alta alınmasın).
**Uygulandı (2026-11-10):** taşma düğmesi kapalıyken ☰ "Diğer Araçlar", açıkken ✕ "Menüyü Kapat" (`menu.svg`,
`close.svg`; `more.svg` kaldırıldı). Yeri, içeriği ve davranışı (hangi düğmenin menüye geçtiği, Esc, dışarı dokunuş,
geri tuşu) değişmedi. `tests/toolbar-overflow.spec.ts` simge ve etiketleri de denetler. Menünün içinin 6. kurala
(grup başlıkları yerinde açılır) göre düzenlenmesi istenmedi, yapılmadı.

**Eşitleme (2026-12-13, kullanıcı isteği; sonraki sürümlerde yayınlanır):** Beş uygulamada (awCELL, drAW2D, drAW3D, awDOC,
awPDF) ☰ düğmesinin adı aynı: kapalıyken **"Menüyü Aç"**, açıkken **"Menüyü Kapat"** (ipucu ve ekran okuyucu; önce awCELL
"Menüyü aç/kapat", drAW2D, drAW3D ve awPDF "Diğer Araçlar" diyordu). Araç çubuğu ve menü düğmelerinin üstüne gelince
grileşmesi yalnız fareyle olur (`@media (hover: hover)`): dokunmatikte dokunulan düğme gri kalıyordu. drAW'da ☰ hâlâ
"Diğer Araçlar" (kullanıcı drAW'ı bu eşitlemenin dışında tuttu).

## Kullanıcı istekleri (2026-11-10): ☰ menüsünün içi, kart görünümü, matematik yazımı, paralelkenar kuralı

Kullanıcı önce örnekli bir tanıtım sayfasında dört öneriyi gördü, sonra: "☰ menüsünün içini ortak kurala göre düzenle. Mobilde
aynı cebir penceresinin yanındaki araçlar penceresinde kalsın ama. Diğer 2, 3, 4'ü de tamamla."

**Uygulandı (2026-11-10):**
1. **☰ menüsünün içi:** geniş düzende menüye geçen her araç grubu kapalı bir başlık (grubun son kullanılan aracının simgesi ve grubun
   adı, ▸); dokununca araçları yerinde açılır, aynı anda tek grup açık. Menü açılınca etkin aracın grubu açık gelir, başlığı
   işaretlidir. Araçlar adlarıyla kalır (birbirine benzeyen çok araç var). Dar düzende (dik telefon) hiçbir şey değişmedi: araçlar
   alt paneldeki Araçlar sekmesinde; ☰'ye orada araç grubu geçmez.
2. **Kart görünümü:** kartların üstünde "Değer / Tanım / Komut" seçimi (cihazda saklanır, dosyaya girmez). Değer bugünkü kartlar;
   Tanım ve Komut değerleri gizler. Tanım komutu sözle anlatır ("C: A ve B noktalarının orta noktası", "merkezi A noktası,
   yarıçapı 2 olan çember"); adlar ek almaz, ekler isimlere gelir ("A ve B noktalarının"). Anlatımı olmayan komutlar ve formüller
   olduğu gibi kalır. Komut nesneyi yeniden oluşturan komutu gösterir ("C = OrtaNokta(A,B)").
3. **Matematik yazımı:** kartlardaki formüller kitaptaki gibi (kesir çizgisi, üs, kök, |x|, log₂); √x düğmesiyle kapanır (cihazda
   saklanır). Öneride söylenen kütüphane (KaTeX, ~300 kB) yerine tarayıcının kendi matematik yazımı (MathML) kullanıldı: uygulama
   büyümez, internetsiz çalışır. Matematik fontu olan sistemlerde (Pardus: DejaVu Math TeX Gyre, Windows: Cambria Math) düzgün
   görünür; Android'de telefonda denenmedi. Noktalar, komutlar ve sözlü tanımlar düz yazı kalır. Çift tıklayınca düz yazıyla
   düzenlenir.
4. **Paralelkenar kuralı:** `Bileşenler(u, d, e)` ve Vektör grubunda "İki Doğrultuya Ayır" aracı (vektör, sonra iki doğru ya da
   vektör). u = u_d + u_e, parçalar d ve e doğrultusunda; kesikli yapım çizgileri paralelkenarı tamamlar; canlıdır; paralel
   doğrultular reddedilir.

Denendi: bütün otomatik testler; yeni testler `card-display.spec.ts`, `toolbar-overflow.spec.ts` (akordeon),
`vector-operations.spec.ts` (paralelkenar). Kartı seçen beş eski arayüz testi artık dizilmiş satıra tıklıyor. Telefonda ve
tahtada denenmedi.

## Alt paneli açan ok (2026-11-10, kullanıcı isteği)

Kullanıcı: "Alttaki pencereyi açan ok şu an yukarıda duruyor. Bu nedenle bu okun ne işe yaradığı pek anlaşılmıyor." Öneri
(tutamaçla açıp kapatma) seçildi: "oku üst çubuktan kaldırıp alt paneli kendi tutamacıyla açılıp kapanacak şekilde ayarla".
drAW3D'nin Y11 notundaki konu aynı; drAW3D'ye taşınması ayrıca karar.

**Uygulandı (2026-11-10, yalnız dar düzen / telefon):** Üst çubuktaki ok telefonda yok; açılan yere Temizle, Standart Görünüm ve
Yardım sığıyor. Kapalı panel altta 58 px'lik bir şerit bırakır: tutamaç ve Cebir / Araçlar sekmeleri. Açmak: tutamaca dokunmak,
tutamacı yukarı kaydırmak ya da bir sekmeye dokunmak (panel o sekmede açılır). Kapatmak: tutamaca dokunmak, tutamacı en küçük
boyutun çok altına sürüklemek ya da Android geri tuşu. Arada sürüklemek boyutlandırır; kapanıp açılınca önceki boyut korunur.
Klavyeyle de (Enter / Boşluk) açılıp kapanır. Bilgisayarda ve tahtada sağdaki panelin oku olduğu gibi kaldı (önerilen kenar
sekmesi yapılmadı). Test: `touch-integration.spec.ts` "alt panel tutamacıyla açılıp kapanır". Telefonda denenmedi.

## Hakkında penceresi (2026-11-10, kullanıcı kararı; uygulandı)

Kullanıcı: Yardım hem çubukta hem Dosya menüsünde kalsın; Hakkında Dosya menüsünün en altında, Yardım gibi ayrı pencerede
açılsın; "diğer kardeşlere de bunu not et (özellikle hakkında kısmı hepsinde olmalı)". Aile notu drAW, drAW3D, awPDF ve awCELL
yol haritalarında.

**Uygulandı (2026-11-10):** Dosya menüsünün sonunda çizgiyle ayrılmış "Yardım (F1)" ve "Hakkında". Hakkında, Yardım penceresiyle
aynı görünüşte küçük bir pencere: simge, drAW2D ve sürüm (`package.json`'dan), "2B geometri ve fonksiyon çizimi", mADEMatik
Solutions ve madematik.com bağlantısı, İndir (madematik.com'daki drAW2D sayfasının indirme bölümü, `projelerim/draw2d#indirmeler`; kullanıcı kararı 2026-11-10), Lisans MIT, "İletişim:
ademvarol@madematik.com" (seçilebilir yazı). Kapanma: ×, dışarıya dokunma, Esc, Android geri tuşu. Bağlantılar sistemin
tarayıcısında açılır (masaüstü uygulamasının pencere açma kuralıyla; Android'de uygulamanın içinde değil — telefonda
denenmedi). Yardım artık Esc ile ve F1'le de açılıp kapanıyor. Test: `tests/about.spec.ts`.

## Yayın 0.1.7 (2026-11-10, kullanıcı izniyle)

GitHub sürümü v0.1.7 (apk, deb, AppImage, exe; iş akışı elle başlatıldı, etiketi iş akışı açtı) ve madematik.com/drAW2D canlıda. İçinde: ☰ menüsü ve içindeki gruplar, kart görünümü (Değer / Tanım / Komut), matematik yazımı, paralelkenar kuralı, alt panel tutamacı, Yardım ve Hakkında, Android yazı ölçeği, telefonda gizlenen kısayollar, açık renk Dosya simgesi. Site indirme kayıtları için SQL: `~/Masaüstü/madematik_indirmeler_2026-11-11.sql`.

## Google Play yayını (2026-11-16, kullanıcı kararı: drAW, drAW2D, drAW3D ve awCELL şimdiden)

Kullanıcı, awPDF'in üretime geçmesini beklemeden dört uygulamayı da Play'e çıkarmaya karar verdi. Sürüm numarası sıfırlanmaz:
Play yalnız `versionCode`'un (a·10000 + b·100 + c) her yüklemede büyümesini ister; GitHub APK'sını kuranlar aynı imzayla
Play'den güncelleme alabilsin diye mevcut sürümden (0.1.7, kod 107) başlanır.

**Hazırlandı (2026-11-16):** `public/gizlilik.html` (madematik.com/drAW2D/gizlilik.html), `docs/play/magaza.md` (ad, kısa
ve tam açıklama, kategori, beyan önerileri, 0.1.7 sürüm notu; `node scripts/play/sinirlar.mjs` sınırları denetler),
`docs/play/` simge, öne çıkan görsel, telefon / 7" / 10" tablet ekran görüntüleri (`npm run play:gorseller`).
**Görsellerde bulunan hata (2026-11-16; düzeltildi 2026-11-17, kullanıcı isteği):** kartlarda matematik yazımı (√x)
açıkken dokunmatik ekranda MathML satırının ilk harfi renk düğmesinin altında kalıyordu ("f: y = x² − 2x − 3" kartında f
yarım). Neden: dizilmiş satır (`.card-math`) yazı satırının iç boşluklarını izlemiyordu; dokunmatikte düğmeler 28 px'e
büyüyüp yazı satırı 40 px içeriden başlarken o 25 px'te kalıyordu. Fareyle de seçili kartta satır sağdaki ayar düğmesinin
altına giriyordu (68 px yerine 48 px). İkisi `styles.css`'te yazı satırıyla eşitlendi; test `tests/card-display.spec.ts`
(fare ve dokunmatik). Mevcut Play görselleri matematik yazımı kapalı çekildi; betik artık kapatmıyor. Ayrıca iki adım uzaklaşınca x ekseni e'nin katlarını (−e, e) yazıyordu,
y ekseni 5, 10. **Düzeltildi (2026-11-17, kullanıcı isteği):** tekerlek her adımda iki eksenin birimini bir basamak
değiştirir, ama x'in listesinde y'ninkinde olmayan e ve π var (1, 2, e, π, 5…); eksenler kopuyordu. Tekerlek artık e ve
π'yi atlar, iki eksen hep aynı 1, 2, 5 basamağında kalır. e ve π birimleri x eksenini sürükleyerek seçilmeye devam eder
(trigonometri, üstel grafikler); oradan tekerlek bir sonraki düz basamağa geçer (`viewport-state.ts` `wheelTick`; test
`tests/app-view-cards.spec.ts`).
İmzalı AAB: v0.1.7 sürüm iş akışının `play-Android` artifact'ı. Dosyalar `~/Belgeler/Play/drAW2D/` (geçici; kullanıcı silecek).

**Play Console adımları** (awPDF'teki sırayla):
1. Uygulama oluştur: ad "drAW2D: Geometri ve Grafik", dil Türkçe, Uygulama, Ücretsiz.
2. Uygulama bütünlüğü → Uygulama imzalama → "Anahtarı değiştir" → "Bu geliştirici hesabındaki başka bir uygulamayla aynı
   anahtarı kullan" → awPDF (PEPK gerekmez). Doğrulama: SHA-256 `84:F7:8D:F0:…`.
3. Mağaza kaydı ve uygulama içeriği beyanları (`docs/play/magaza.md`).
4. Dahili test: AAB'yi yükle, telefonda Play'den kurup dene.
5. Kapalı test: en az 12 testçi, kesintisiz 14 gün (awPDF'in "awPDF" testçi listesi kullanılır; her uygulamanın 14 günü ayrı).
6. Üretim erişimi başvurusu ve yayın.

## Yayın 0.1.8 (2026-11-17, kullanıcı izniyle)

İçinde: kartlarda matematik satırı artık düğmelerin altında kalmaz (dokunmatikte ilk harf renk düğmesinin altındaydı,
seçili kartta satır sonu ayar düğmesinin altına giriyordu); tekerlek x ekseninde e ve π basamaklarını atlar (iki adım
uzaklaşınca −e, e yazıyordu). madematik.com/drAW2D canlıda; GitHub sürümü elle başlatılan iş akışıyla (etiketi iş akışı
açar). Play: 0.1.7 incelemeden geçti (2026-11-17); 0.1.8 (kod 108) aynı gün dahili teste yayınlandı, kapalı teste (Alpha) yüklenip incelemeye gönderildi; mağaza metnine 0.1.8 notu eklendi.

## Görüntüyü kopyala (2026-11-17, kullanıcı onayı awDOC üzerinden: "önerdiğin sırayla devam et")

awDOC'un 4. aşamasında görsel ekleme için önerilen "drAW2D / drAW3D'den görsel olarak kopyala" yapıldı. Dosya ▾ →
Dışa Aktar altında **"Görüntüyü kopyala"**: görüntü (PNG kaydetmedeki çizimin aynısı) panoya gider; awDOC'ta (ya
da başka bir yerde) Ctrl+V ile yapıştırılır. Panoya resim yazamayan yerlerde (bazı Android WebView'leri) madde
görünmez; yazma reddedilirse "PNG olarak kaydedin" denir. Playwright testi eklendi; uçtan uca (kopyala →
awDOC'a yapıştır) tarayıcıda denendi. Electron'da ve telefonda denenmedi. Kullanıcı 2026-11-18'de onayladı ("hepsini yap"): commit edildi ve gönderildi.

## Araçlar / cebir paneli açıkken sahne kıpırdamasın (2026-11-17, kullanıcı bildirdi; sonra denetlenip düzeltilecek)

Kullanıcı: "drAW3D de araçlar menüsünde düğmelere tıklarken veya gezinirken arka plandaki sahne de hareket ediyor.
araçlar veya cebir paneli açıkken sahne hareket etmemeli. drAW2D de aynı sorun var mı bilmiyorum. Her iki projeye de
bunu not et. kontrol edelim ve düzeltelim daha sonra." Kullanıcı drAW2D'de aynı sorun var mı bilmiyor; önce denetlenecek.
- Kullanıcının açıklaması: "araçlar/cebir panelinin arkasına dokunuşlar sızmamalı demek istiyorum yani."
- Beklenen: araçlar menüsünün ya da cebir panelinin üstündeki dokunuş, tıklama, sürükleme ve kaydırma (tekerlek,
  parmakla kaydırma) panelin arkasındaki sahneye (kamera / görünüm) sızmaz. Sahne yalnız panelin dışındaki
  dokunuşlarla hareket eder.
- **İlk denetim (2026-11-17):** Kullanıcı sızmayı **başka bir telefonda** hissetmiş. Kendi telefonunda (Xiaomi
  2201116TG) denedi, sızdıramadı. Claude'un denetimi:
  - **Gerçek telefon:** Aynı telefonda Play'deki drAW3D'de Araçlar sekmesinin araç satırları gerçek dokunuşla
    (`adb shell input swipe`) iki yöne kaydırıldı. Sahnenin ekran görüntüsü piksel piksel aynı kaldı.
  - **Öykünme:** Chromium'da (400×800, dokunmatik) şunlarda sahne (kamera) kıpırdamadı:
    - Araçlar panelinde dikey kaydırma.
    - Masaüstünde araçlar ve cebir panelinde tekerlek, sürükleme ve tıklama.
  - **Kod:** Kamera (OrbitControls) yalnız `#scene` tuvalini dinliyor. Panel (`#rightWrapper`) tuvalin
    içinde değil, yanında; kodda paneldeki dokunuşu sahneye taşıyan bir yol görünmüyor.
  - **Sonraki adım:** Sızmanın görüldüğü öbür telefon bağlanınca orada denenecek (kullanıcı takabileceğini
    söyledi). Olası nedenler: o telefonun eski WebView sürümü, farklı ekran boyutunda panelin sahneyle
    çakışması, iki parmakla yakınlaştırmanın panelin üstünden başlaması.
  - **Yan bulgu:** Tarayıcıdaki sürümde ekranın sol kenarına yakın başlayan yana kaydırma, tarayıcının
    "geri" hareketini tetikleyebiliyor (öykünmede sayfa boşa döndü). Android uygulamasında olmaz; web
    sürümü için `overscroll-behavior-x: none` düşünülebilir.
- Henüz kodlanmadı. Denetlerken: işaretçi olaylarının panelden sahneye taşması (`pointerdown` / `wheel` /
  `touchmove` yayılması ve varsayılan davranışı), panel kaydırmasının sahne yakınlaştırmasına dönüşmesi.

## Yayın 0.1.9 (2026-11-18, kullanıcı isteği)

Kullanıcı: "değişen uygulamaların hepsini github a gönder, yeni versiyon yayınla, play consola da yeni sürümle yükle." GitHub sürümü v0.1.9 (apk, deb, AppImage, exe; imza 84:F7:8D:F0… denetlendi). Play için imzalı AAB ve sürüm notu `~/Belgeler/Play/drAW2D/0.1.9/`; bu oturumda tarayıcı aracı olmadığı için Play Console'a yüklemeyi kullanıcı yapar. Site indirme kayıtları için SQL: `~/Masaüstü/madematik_indirmeler_2026-11-18.sql` (yerel veritabanında iki kez denendi). Web sürümü madematik.com'a bu yayınla yüklenmedi; kullanıcıya soruldu.


## Kalemle açıklama çizimi (2026-12-06, kullanıcı isteği; yalnız not — kullanıcı: "not edelim ama uygulamayalım henüz")

Kullanıcı: "drAW2D de bir çizim yaptım diyelim (mesela birim çember). Bir kalem aracı vb bir buton ile bu yaptığım
çizimin/şeklin üzerine kalemle çizim yaparak anlatabilmem lazım. Bunu nasıl yapabiliriz (undo-redo sistemi, çizimi
temizle vb)? kodlama yapma."

Öneri (Claude, 2026-12-06):

- **Ayrı kalem katmanı.** Kalem çizgileri geometri nesnesi olmaz: kartlarda görünmez, seçilmez, kesişim/teğet gibi
  araçlara karışmaz. Düzlem koordinatlarında saklanır; kaydırınca ve yakınlaştırınca şeklin üstünde kalır. Kalınlık ekran
  pikselinde sabittir. Şekil sonradan değişirse (nokta sürüklenirse) çizgi yerinde kalır: düzlemin üstündeki saydam
  asetat gibi.
- **Araçlar:** çubukta yeni "Kalem" grubu: Kalem, Fosforlu Kalem (yarı saydam), Silgi (dokunduğu çizgiyi bütün siler),
  Kalemi Temizle. Kalem seçiliyken renk ve kalınlık paleti (drAW'daki renkler; tahtada büyük kalınlıklar). Kalem
  seçiliyken tek parmak/fare/kalem çizer; iki parmak ve fare tekerleği yine yakınlaştırır/kaydırır. Esc ve Android geri
  tuşu kalemden Taşı'ya döner.
- **Geri al / yinele:** tek zaman çizelgesi. Her çizgi, her silme ve Kalemi Temizle ayrı birer adım; Geri Al en son ne
  yapıldıysa (şekil ya da kalem) onu geri alır. Kalem katmanının kendi işlem geçmişi olur, uygulama ikisinin sırasını
  tutar; geometri belgesinin anlık görüntülerine katılmaz (her çizgide bütün grafiği kopyalamak ve karşılaştırmak
  gerekmez, geometri kodu ve testleri değişmez). Yeni bir iş iki tarafın da yineleme dalını siler.
- **Temizle:** mevcut Temizle her şeyi (şekiller + kalem) siler; Kalemi Temizle yalnız kalem çizgilerini. İkisi de tek
  adımda geri alınır.
- **Kayıt:** `.drw2` dosyasına isteğe bağlı `ink` alanı (format 1 kalır: eski sürüm dosyayı açar, yalnız kalemi görmez);
  otomatik kayıt da içerir. PNG/SVG dışa aktarma ve Görüntüyü Kopyala kalemi de içerir.
- drAW3D'de kamera döndüğü için çizgi ekrana yapışır (kamera dönünce gizlenir ya da silinir); ayrı karar.

Kullanıcıya sorulanlar: çizgi düzleme mi (öneri) yoksa ekrana mı yapışsın; dosyaya kaydedilsin mi (öneri: evet);
drAW3D'ye de gelsin mi.

**Kullanıcı kararları (2026-12-13):** "Çizgi düzleme yapışsın"; ".drw2 dosyasına kaydedilsin"; "drAW2D'de denedikten sonra
drAW3D'ye bakarız". Kullanıcının sorusu: kalem kipi kapanınca çizimler kaybolur mu? Hayır: kalemden çıkınca da görünür kalır,
yalnız Silgi, Kalemi Temizle, Temizle ya da Geri Al kaldırır.

**Uygulandı (2026-12-13; telefonda ve tahtada deneme bekliyor):**
- Araç çubuğunda Taşı'dan hemen sonra **Kalem** grubu (dar çubukta ☰'ye en son geçer, telefonda Araçlar'ın başında): Kalem,
  Fosforlu Kalem, Kalem Silgisi. Kalem araçları seçiliyken çizim alanının sol üstünde renk ve kalınlık çubuğu ve **Kalemi Temizle**
  (`src/ui/ink-palette.ts`); son seçilen renk ve kalınlık cihazda saklanır (`drAW2D.ink`), dosyaya girmez. Kalem: drAW'ın renkleri
  (siyah, kırmızı, mavi, yeşil, turuncu, mor), 2 / 4 / 8 px; fosforlu kalem: sarı, yeşil, pembe, mavi, yarı saydam, 12 / 20 / 32 px.
- Tek parmak, fare ya da kalem çizer; ikinci parmak o çizgiyi bırakır, düzlemi kaydırıp yakınlaştırır; tekerlek yakınlaştırır.
  Esc ve Android geri tuşu Taşı'ya döner. Silgi üstünden geçtiği çizgiyi bütün siler, şekillere dokunmaz; bir silgi hareketi bir adım.
- **Geri al / yinele tek zaman çizelgesi:** kalem çizgileri `GeometryDocument`'ın geçmişine girer (`ink`). Öneride "geometri
  belgesinin anlık görüntülerine katılmaz" denmişti; gerekçe her çizgide bütün grafiği kopyalamamaktı. Uygulamada çizgiler
  dondurulmuş (değişmez) nesnelerdir; bir adım yalnız değişen tarafı kopyalar, değişmeyen tarafı önceki adımla paylaşır. Böylece
  ayrı bir sıra defteri gerekmedi, 100 adımlık geçmiş sınırı ikisinde de aynı işler. Geri Al / Yinele / Temizle kalem seçiliyken
  aracı değiştirmez (çizmeye devam edilir).
- Temizle şekilleri ve kalemi birlikte, Kalemi Temizle yalnız kalemi siler; ikisi de tek adımda geri alınır. Dosya → Yeni de kalemi siler.
- `.drw2`'de isteğe bağlı `ink` alanı (`src/document/ink.ts`; biçim 1 kalır, eski sürüm dosyayı açar ve kalemi görmez); noktalar
  düzlem koordinatında, yedi anlamlı basamakla. Bozuk kalem alanı olan dosya açılmaz. Otomatik kayıt da kalemi içerir. PNG, SVG ve
  Görüntüyü Kopyala kalemi de içerir (`src/rendering/ink-painter.ts`).
- Test: `tests/ink.spec.ts` (fare, dokunmatik, iki parmak, silgi, ortak geçmiş, dosya biçimi, otomatik kayıt).

## Yayın 0.1.10 (2026-12-13, kullanıcı isteği: "yeni sürüm yayınla ve playe yükle")

İçinde: kalemle açıklama çizimi (Kalem grubu), ☰ düğmesinin "Menüyü Aç / Menüyü Kapat" adı ve dokunmatikte gri kalmayan düğmeler.
GitHub sürümü elle başlatılan iş akışıyla (etiketi iş akışı açar); Play'e `play-Android` AAB'si yüklenir. Kullanıcı önce telefonun
Chrome'unda dev sürümünü denedi ("güzel olmuş"). Ardından kullanıcı drAW3D 0.1.8 ile birlikte her yerde yayınlanmasını istedi
("yeni sürümleri her yerde yayınlayalım. maDEMatikte de"): GitHub, Play, madematik.com web sürümü ve Projelerim indirme kayıtları.

**Sonuç (2026-12-13):** GitHub sürümü v0.1.10 yayında; madematik.com/drAW2D/ web sürümü yüklendi; Play üretim (%100, 178 ülke) 110 (0.1.10) kullanıcı onayıyla incelemeye gönderildi; Projelerim indirme kayıtları için SQL `~/Masaüstü/madematik_projelerim_indirmeler_2026-12-13.sql` (yerel veritabanında denendi, canlıya kullanıcı aktarır); .deb `~/Masaüstü/DEBLER/drAW2D_0.1.10_amd64.deb`.

## Yardımdaki komutlar alfabetik sırada (2026-12-24, kullanıcı isteği; seçenek 1 seçildi; 2026-12-26 yerelde uygulandı)

Kullanıcı: "drAW2D-3D de yardım menüsündeki komutlar alfabetik sırada olmalılar." drAW2D ve drAW3D'de birlikte
yapılacak; kullanıcı açıkça istemeden kodlanmaz.

- **Bugün:** yardım penceresi (`src/ui/help-popup.ts`) `src/commands/language.ts`'ten üretilir; konular
  `HELP_TOPICS` sırasıyla, her konunun komutları `LANGUAGE` tablosundaki sırayla gelir. Bu sıra öğretim sırasıdır
  (Nokta → Doğru → Doğru Parçası …), alfabetik değildir.
- **Öneri:** sıralama tabloyu elle dizerek değil, pencere üretilirken yapılsın: `localeCompare(…, 'tr')` ile
  (Ç, Ğ, İ, Ö, Ş, Ü doğru yerde; büyük/küçük harf farkı gözetilmez). Böylece sonradan eklenen komutlar da
  kendiliğinden sırada olur; komut girişindeki öneriler ve arama etkilenmez.
- **Seçenekler (karar kullanıcıda):**
  1. Konular da alfabetik, her konunun içindeki komutlar da alfabetik (önerilen).
  2. Konular bugünkü öğretim sırasında kalır, yalnız konuların içindeki komutlar alfabetik olur.
  3. Konu başlıkları kalkar, bütün komutlar tek alfabetik listede.
- **Kullanıcı kararı (2026-12-24):** seçenek 1 — "hem konular hem konunun içindeki komutlar alfabetik".
  Kodlama için kullanıcının ayrıca "uygula" demesi beklenir.
- **Dikkat:** konular sıralanırsa bugünkü öğretim sırası kaybolur. "Eğimli Doğru: ax + b",
  "(<Apsis>, <Ordinat>)", "Kaydırıcı: ad = değer" gibi komut adı olmayan söz dizimi satırları göründükleri ilk
  sözcüğe göre sıralanır; parantezle başlayanlar en başa düşer (istenirse konunun sonuna alınabilir).

## Genel biçimde yazılan doğru: ax + by + c = 0 (2026-12-26, kullanıcı bildirimi; yerelde uygulandı)

Kullanıcı: "drAW2D 2x+3y-6=0 denklemini ne olarak görüyor? (2,3) noktasının bu doğruya göre simetriğini alamıyorum
da. sanırım doğru olarak görmüyor?"

- **Bugün:** `parser.ts` yalnız `y = …` (x'e göre doğrusalsa `lineWithEquation`) ve `x = sayı` (`verLine`) biçimini
  doğru sayar; x ve y geçen öteki her denklem, doğrusal olsa da örtük eğri (`implicit`) olur. Yansıt, Dik/Paralel
  doğru, eğim, uzaklık ve doğru aracı bu türü ayna/doğru olarak kabul etmez: `Yansıt((2,3), eğri1)` noktaya göre
  simetri sanılır ve "Nokta bulunamadı" hatası verir; araçta eğriye tıklamak bir şey yapmaz.
- **Şimdilik yol:** `y=-2/3x+2` ya da `Doğru((0,2),(3,0))`; simetrik (−2/13, −3/13). (İlk notta yanlışlıkla (−2/13, 21/13)
  yazılmıştı; testte düzeltildi.)
- **Kullanıcı kararı (2026-12-26):** kartta denklem **yazıldığı biçimde** kalır (`2x+3y−6=0`).
- **Öneri (kaydırıcılı denklemler için; karar bekliyor):** x ve y'ye göre her parametre değerinde doğrusal olan
  denklem (`classifyAffineExpression` gibi iki değişkenli bir sınıflandırma; `xy`, `x²` girmez) iki gizli,
  adsız yardımcı noktalı bir doğru (`lineWithPoints`, `ownerId` — Dik/Paralel doğrunun bugünkü yapısı) olur;
  noktalar denklemden hesaplanır (b ≠ 0: x = 0 ve x = 1'deki noktalar; b = 0: x = −c/a dikeyi). Böylece:
  - `ax+3y=6` gibi bir denklemde kaydırıcı b'yi sıfırlasa da doğru kaybolmaz, dikeye geçer ve geri döner;
    yalnız a = b = 0 olunca tanımsız olur (gizlenir, başka tanımsız geometri gibi düzelince geri gelir).
  - Yansıt, Döndür, Ötele, Dik/Paralel doğru, kesişim, eğim ve uzaklık bugünkü doğru koduyla çalışır.
  - Kart yazılan metni (`definition`) gösterir; düzenleme de o metinle yapılır.
  - Sürükleme: yalnız sabit terim değişir, biçim korunur (`2x+3y−6=0` → `2x+3y−8=0`); sabit terimde parametre
    varsa sürüklenmez.
  - Seçenekler: (a) bu öneri; (b) `lineWithEquation` yapıp b = 0 olunca doğruyu gizlemek (daha az iş ama kaydırıcı
    0'a gelince doğru kaybolur); (c) parametreli denklemleri bugünkü gibi örtük eğri bırakmak (tutarsız).

## Matematik klavyesinde daha büyük yazı (2026-12-26, kullanıcı isteği; drAW2D'de yerelde uygulandı)

Kullanıcı: "drAW2D de (gerekiyorsa 3D de) klavyedeki harfler/sayılar bir tık daha büyük olsun. Bunu da uygulamayı
unutmayalım. Şimdilik not edelim." drAW2D ve drAW3D'de birlikte yapılır (iki klavye aynı kopya).

- **Bugün:** `src/styles/styles.css` `.math-key` 14 px, komut sekmesindeki tuşlar
  (`.math-keyboard-commands .math-key`) 11 px.
- **Öneri:** 14 → 16 px, 11 → 12 px; tuş boyu değişmez. Telefonda dar düzende ve tahta kipinde taşma olmadığı
  denetlenir.

### Uygulama (2026-12-26, kullanıcı: "önerdiğin yol (doğruyu iki gizli noktayla tutmak) uygundur. drAW2D için bunları yerelde uygula.")

Üç iş drAW2D'de yerelde yapıldı; commit'lenmedi, yayınlanmadı.

- **Genel denklemli doğru:** x ve y'ye göre doğrusal denklem iki gizli noktalı doğru olur; kart yazılanı
  gösterir (kaydırıcı varsa ikinci satırda o anki `ax+by+c = 0`). `a*x+b*y=6`'da b = 0 dikey doğru, a = b = 0
  tanımsız (∅), kaydırıcı dönünce geri gelir. Yansıt, DikDoğru, ParalelDoğru, Kesiştir, Eğim çalışır.
  Sürükleme yalnız sabit terimi değiştirir (`2x+3y-6=0` → `2x+3y-8=0`); kaydırıcılı doğru sürüklenmez.
  Yardımın Doğru konusuna "Genel Denklem: ax + by + c = 0" (`2x+3y-6=0`) eklendi; Eğriler notu "doğrusal
  olmayan" diyor. Eski dosyalardaki doğrusal kapalı eğriler kapalı eğri olarak açılır (dönüştürülmez).
- **Yardımda alfabetik sıra:** `language.ts` `helpInOrder` (Türkçe sıralama; konular ve konu içindeki
  komutlar). İlk açık konu artık "Açı".
- **Klavye yazısı:** ölçünce panelde bütün tuşların 12 px olduğu görüldü (`#rightWrapper *` kuralı CSS'teki
  14/11 px'i eziyordu; soru penceresinde ve yardımda 14/11 px idi). Şimdi her yerde tuşlar 16 px, Komutlar
  sekmesindeki tuşlar 13 px.
- **Testler:** `tests/equation-line.spec.ts` (10 test) ve yardım sırası testi; tam takım 388 geçti, 2 test
  (document-integration) yalnız yük altında kırıldı, tek başına geçti. drAW3D'deki klavye ve yardım işi
  bekliyor.

## Telefon klavyesi hiç açılmasın (2026-12-26, kullanıcı sorusu; öneri, kodlanmadı)

Kullanıcı: "bir de giriş yaparken telefon klavyesinin açılmasını tamamen önleyemez miyiz?"

- **Bugün** (`src/ui/math-keyboard.ts`): dokunmatik ekranda bir alana dokununca matematik klavyesi açılır ve
  ancak o anda alana `inputmode="none"` konur. Telefon klavyesi üç yoldan yine açılabilir: (1) `inputmode`
  odaktan sonra konduğu için Android klavyeyi bir an gösterebilir; (2) matematik klavyesi ⌨ ile kapatılınca
  `inputmode` kalkar ve alan odaktaysa telefon klavyesi açılır; (3) bir alanda kapatılan matematik klavyesi
  o alana yeniden dokununca açılmaz (`closedOn`), telefon klavyesi açılır.
- **Öneri:** dokunmatik, fiziksel klavyesiz cihazda (`hover: none` ve `pointer: coarse`) bütün yazı
  alanlarına sayfa açılırken `inputmode="none"` konsun ve hiç kaldırılmasın; ⌨ yalnız matematik klavyesini
  açıp kapatsın. Matematik klavyesinde harfler (abc, Türkçe harfler, ⇧) var; giriş, kart düzenleme, soru
  pencereleri ve yardım araması onunla yapılır. Fiziksel/Bluetooth klavye çalışmaya devam eder; kaydetmede
  dosya adı Android'in kendi seçicisinde yazılır, etkilenmez.
- **Dikkat:** telefonun sesle yazma ve klavye önerileri kullanılamaz; uzun basıp yapıştırma tarayıcının
  menüsüyle çalışır (telefonda denenmeli). drAW3D'nin klavyesi aynı kopya; birlikte yapılabilir.

### Telefonda deneme (2026-12-27; geçici APK `com.madematik.draw2d.deneme` ve telefondaki Chrome)

Kullanıcı: "telefon klavyesini kapatmalı mıyım yoksa böyle kalsın mı? … diğer testleri yap. bunu yaparken
klavyeyi de kontrol et". Gerçek dokunuşlarla, her adımda Android'in `mInputShown` durumuna bakıldı.

- **Telefon klavyesi açılmadı:** girişe dokununca (1,5 sn izlendi, bir an bile görünmedi; yukarıdaki (1)
  yolu pratikte yok), komut yazarken, kart düzenlerken (kalem), yardım aramasında, yarıçap soru
  penceresinde (klavye pencerenin içine geçti, ⏎ Tamam yerine geçti), Android geri tuşunda (matematik
  klavyesini kapattı; telefon klavyesi açılmadı).
- **Telefon klavyesi açıldı:** yalnız kullanıcı matematik klavyesini ⌨ ile kapatınca, (2) ve (3) yolları.
  ⌨ ile yeniden açınca telefon klavyesi kapandı. Chrome'da telefon klavyesi açılınca sayfa yukarı kayar,
  matematik klavyesi kapalıdır; bu beklenen davranış.
- **Sonuç / öneri:** telefonun kendi klavyesini Android ayarlarından kapatmaya gerek yok (öbür
  uygulamaları da etkiler). Uygulamadaki hâl kalabilir: telefon klavyesi yalnız kullanıcı ⌨ ile isteyince
  gelir (sesle yazma, uzun metin, yapıştırma için bir kaçış yolu). Yukarıdaki "hiç kaldırılmasın" önerisi
  ancak kullanıcı bu kaçış yolunu da istemezse yapılır.
- Ayrıca doğrulandı: `2x+3y-6=0` doğru; `Yansıt(A,f)` → A'=(-0.15,-0.23); doğruyu parmakla bir birim aşağı
  sürükleyince `2x+3y-3 = 0`, A'=(-1.08,-1.62) (-14/13, -21/13); yardım konuları alfabetik (Açı … Yay
  Ölçüsü), Doğru'da "Genel Denklem" var; telefonda tuş yazısı 16 px, komut düğmeleri 13 px.

## Klavyenin ⌫ ← → ⇥ ⏎ tuşları zor seçiliyor (2026-12-27, kullanıcı bildirimi; (1) ve (2) yerelde uygulandı)

Kullanıcı: "bir de klavyemizdeki enter, sağ -sol yön tuşları ile geri silme tuşları biraz zor seçiliyor sanki?"

- **Ölçüm (telefonda, 392 px genişlik):** bu tuşlar öbürlerinden küçük değil (66×34 px, ⏎ 102×34 px;
  rakam tuşları 51×34 px). Sorun işaretlerde: ←, →, ⇥ ve ⏎ karakterleri sistem yazı tipinde 16 px'te çok
  ince ve küçük çiziliyor; ⏎ soluk; gri zemin de onları rakam tuşlarından daha az belirgin gösteriyor.
  Tuş yüksekliği 34 px, parmak için önerilen 44–48 px'ten az (bütün tuşlarda böyle).
- **Öneri:** (1) eylem tuşlarının işaretleri büyüsün ve kalınlaşsın (ör. 22 px, koyu renk) ya da karakter
  yerine küçük SVG simgeler kullanılsın (her yazı tipinde aynı görünür); (2) ⏎ öne çıksın (mavi zemin, beyaz
  işaret, "Gönder"); (3) istenirse telefonda tuş satırları biraz yükselsin (ör. 40 px). drAW3D'nin klavyesi
  aynı kopya; birlikte yapılabilir.

## Araçlar sekmesinde açık kalan matematik klavyesi (2026-12-27, telefon denemesinde görüldü; yerelde uygulandı)

Matematik klavyesi açıkken Araçlar sekmesine geçilince (ya da bir soru penceresi kapanınca klavye panele
dönünce) klavye açık kalıyor ve araç listesinin alt yarısını örtüyor; telefonda denemede aşağıdaki araca
dokunmak bu yüzden boşa gitti. Öneri: Araçlar sekmesi seçiliyken matematik klavyesi gizlensin, Cebir'e
dönünce (giriş odaktaysa) yeniden açılsın.

### Uygulama (2026-12-27, kullanıcı: "ikisini de yerelde uygula, telefona kur görelim.")

- `src/ui/math-keyboard.ts`: ⌫ ← → ⇥ ⏎ tuşları karakter yerine çizili SVG simge gösterir (`ACTION_ICONS`,
  24 px, kalın çizgi, koyu renk); karakter tuşun gizli yazısı olarak kalır (ekran okuyucu, testler). ⏎
  açık mavi zeminli, mavi simgeli (`is-enter`; seçili sekmeyle aynı renkler — önce koyu mavi zemin, beyaz
  simgeydi, kullanıcı: "enter tuşunun mavisi çok koyu oldu"). ⌫ açık kırmızı zeminli, kırmızı
  simgeli (`is-backspace`; kullanıcı: "geri silme tuşuna da hafif bir kırmızılık verebiliriz"). Tuş yüksekliği değişmedi (3. madde istenirse yapılır).
- `setPaused`: alt panelde Araçlar sekmesi seçilince klavye panelde gizlenir (`is-paused`), panel klavye
  için büyümez, `isOpen` yanlış olur (Android geri tuşu görünmeyen klavyeyi kapatmaya harcanmaz); Cebir'e
  dönünce olduğu gibi geri gelir, kapalıysa kapalı kalır. Soru penceresi ve yardım klavyeyi yine alır.
  `side-panel.ts` `createSidePanel`'in yeni `onTab` geri çağrısıyla `app.ts` bağlar.
- Testler: `tests/math-keyboard.spec.ts`'e iki test (simgeler ve ⏎ rengi; Araçlar sekmesinde gizlenme).
  Telefonda (geçici APK) denendi: simgeler belirgin, `3x+4` ← ← ⌫ ile `3+4`, ⏎ gönderdi; Araçlar'da
  klavye yok, Cebir'de geri geldi; telefon klavyesi hiç açılmadı.

## Yayın 0.1.11 (2026-12-27, kullanıcı isteği: "evet gönder. yeni sürüme geçmek için gereken hazırlıkları da yap. sql+dep paketi+aab hazırla. telefonu bağlayınca playde de yayınlarsın.")

İçinde: ax + by + c = 0 biçiminde yazılan doğru, yardımda alfabetik sıra, matematik klavyesinde büyük yazı, çizili
⌫ ← → ⇥ ⏎ simgeleri (⏎ açık mavi, ⌫ açık kırmızı) ve Araçlar sekmesinde gizlenen klavye. GitHub sürümü elle
başlatılan iş akışıyla; Play'e `play-Android` AAB'si telefondaki Chrome'dan yüklenir; Projelerim indirme SQL'i ve
.deb masaüstüne.

**Sonuç (2026-12-27):** GitHub sürümü v0.1.11 yayında (iş akışı testleriyle geçti); madematik.com/drAW2D/ web sürümü
yüklendi (kullanıcı onayıyla); Play üretim (%100, hedeflenen tüm ülkeler) 111 (0.1.11) yüklendi ve kullanıcı onayıyla
incelemeye gönderildi (not `docs/play/magaza.md`'den; AAB + not `~/Belgeler/Play/drAW2D/0.1.11/`); Projelerim indirme
SQL'i `~/Masaüstü/madematik_projelerim_indirmeler_2026-12-27_drAW2D-0.1.11.sql` (yerel veritabanında denendi, canlıya
kullanıcı aktarır); .deb `~/Masaüstü/drAW2D_0.1.11_amd64.deb`, AAB `~/Masaüstü/drAW2D-0.1.11.aab`.

## Pardus Yazılım Merkezi başvurusu (2026-12-29)

Kullanıcı: "evet hazırla, sürümleri de çıkar. her yerde de yayınla. her birinin pardusa gönderme mesajlarını da hazırla
göreyim. benden onay almadan pardusa gönderme." drAW'ın başvurusu 2026-12-29'da webden gönderildi (ayrıntılar drAW'ın
yol haritasında); bu uygulamanınki hazırdı; kullanıcı onayıyla ("diğer uygulamaların formlarını da gönderelim beklemeyelim") **2026-12-29 08:40 (sayfa başarılı gönderimdeki gibi forma döndü; "Başarılı" yazısı yakalanamadı) webden gönderildi**, sunucu "Başarılı !" yanıtı verdi. Pardus art arda gönderimi sınırlıyor; formlar 15 dakika arayla gönderildi. Gönderilen öneriler hiçbir yerde listelenmez; yanıt ademvarol@madematik.com'a gelir.

- README: indirme bağlantıları (Google Play, web dahil) ve "Pardus'ta kurulum ve kaldırma" bölümü eklendi.
- Paket: drAW2D 0.1.12 çıktı (GitHub, web, USB, Play incelemede, Projelerim SQL'i). GitHub deb'inde izinler 0755/0644, Türkçe açıklama, telif dosyası var; lintian'da yalnız
  `dir-or-file-in-opt` ve `embedded-library` kaldı (kullanıcı kararıyla kalıyor).
- Kaldırma denemesi (bu bilgisayarda): `apt remove draw2d` ve `apt purge draw2d` programı, komutu ve menü kaydını siler;
  `~/.config/drAW2D` yerinde kalır; son sürüm temiz kuruldu, yazılabilir dosya yok, `.desktop` geçerli.
- Öneri formu (apps.pardus.org.tr/suggestapp, webden): Uygulama Adı drAW2D; Web Sitesi madematik.com; Adınız Adem VAROL;
  E-Posta ademvarol@madematik.com (telefon formda yok, yazılmaz). "Neden" taslağı (462 karakter, sınır 500;
  drAW'ın onaylanan metniyle aynı kalıpta, kullanıcıya gösterilecek):
  "drAW2D, ücretsiz ve açık kaynaklı (MIT) bir 2B geometri ve fonksiyon çizim uygulamasıdır; nokta, doğru, çember ve çokgen gibi geometrik yapılar, dönüşümler, fonksiyon ve eğri çizimi, türev, integral ve limit komutları, Türkçe komutlar ve matematik klavyesi gibi özellikler sunar. Reklam ve veri toplama yoktur. Android sürümü Google Play'de, web sürümü madematik.com/drAW2D adresinde yayınlanmıştır. Kaynak kodu ve deb paketi: https://github.com/200709078/drAW2D"
