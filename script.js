// BUSINESS INCOMING CONTACT NUMBER CONFIGURATION
const CORE_WHATSAPP_PHONE = "919092249720"; 

// FULL PRODUCT CATALOG ARRAY SOURCED SYSTEMATICALLY FROM THE FILE DATA
const SEED_PRODUCT_DATA = [
  // 🌾 Category: Traditional Rice
  { id: 1, category: "traditional-rice", name: "கருப்பு கவுனி அரிசி Karuppu Kavuni Rice", price: 99, image: "products/1.jpg" },
  { id: 2, category: "traditional-rice", name: "பார்லி அரிசி Barley Rice", price: 87, image: "products/2.jpg" },
  { id: 3, category: "traditional-rice", name: "பில்குடைவாழை அரிசி Peelkudaivadhai", price: 99, image: "products/3.jpg" },
  { id: 4, category: "traditional-rice", name: "அவல் உப்புமா கிச்சடி அரிசி Avulurkichadi", price: 48, image: "products/4.jpg" },
  { id: 5, category: "traditional-rice", name: "கலிங்கராயன் சம்பா அரிசி Kalumncial / Kalingarayan Samba", price: 57, image: "products/5.jpg" },
  { id: 6, category: "traditional-rice", name: "வாலான் சம்பா அரிசி Vaalaan Samba", price: 57, image: "products/6.jpg" },
  { id: 7, category: "traditional-rice", name: "தூயமல்லி அரிசி Thonyamalli / Thooyamalli Arisi", price: 57, image: "products/7.jpg" },
  { id: 8, category: "traditional-rice", name: "ராஜமுடி அரிசி Rajamudi Arisi", price: 42, image: "products/8.jpg" },
  { id: 9, category: "traditional-rice", name: "ஆத்தூர் கிச்சடி அரிசி Aathur Kichadi Arisi", price: 42, image: "products/9.jpg" },
  { id: 10, category: "traditional-rice", name: "மாப்பிள்ளை சம்பா அரிசி Mapilarsamba Arisi", price: 90, image: "products/10.jpg" },
  { id: 11, category: "traditional-rice", name: "குள்ளக்கார் அரிசி Kullakararisi", price: 90, image: "products/11.jpg" },
  { id: 12, category: "traditional-rice", name: "குளியடிச்சான் அரிசி Kulyadichan Arisi", price: 48, image: "products/12.jpg" },
  { id: 13, category: "traditional-rice", name: "அறுபதாம் குறுவை அரிசி Arubatham Kuruvai Arisi", price: 45, image: "products/13.jpg" },
  { id: 14, category: "traditional-rice", name: "மைடம் சம்பா அரிசி Madamsamba Arisi", price: 48, image: "products/14.jpg" },
  { id: 15, category: "traditional-rice", name: "மிளகு சம்பா அரிசி Milagu Samba Arisi", price: 69, image: "products/15.jpg" },
  { id: 16, category: "traditional-rice", name: "கருங்குறுவை அரிசி Karung Kuruvai Arisi", price: 45, image: "products/16.jpg" },
  { id: 17, category: "traditional-rice", name: "கைகுத்தல் நாட்டு பொன்னி அரிசி Kaikuthal Naatu Ponni Arisi", price: 39, image: "products/17.jpg" },
  { id: 18, category: "traditional-rice", name: "கைகுத்தல் மாணிக்க சம்பா அரிசி Kaikuthal Manicamsamba", price: 72, image: "products/18.jpg" },
  { id: 19, category: "traditional-rice", name: "சோனா மசூரி அரிசி Somamasuri / Sona Masuri Arisi", price: 42, image: "products/19.jpg" },
  { id: 20, category: "traditional-rice", name: "காட்டியானம் அரிசி Kamayanam / Kaatuyanam Arisi", price: 45, image: "products/20.jpg" },
  { id: 21, category: "traditional-rice", name: "தங்க சம்பா அரிசி Thanga Samba Arisi", price: 81, image: "products/21.jpg" },
  { id: 22, category: "traditional-rice", name: "பனிச்சறகு அரிசி / Panivaragu Arisi", price: 128, image: "products/22.jpg" },
  { id: 23, category: "traditional-rice", name: "நாட்டு கம்பு அரிசி Naatukambu Arisi", price: 78, image: "products/23.jpg" },
  { id: 24, category: "traditional-rice", name: "கைகுத்தல் குப்பைப்பூ சம்பா அரிசி Kaikuthal ilupaiPoo Samba", price: 210, image: "products/24.jpg" },
  { id: 25, category: "traditional-rice", name: "நாட்டு பொன்னி அரிசி Naatu Ponni Arisi", price: 42, image: "products/25.jpg" },
  { id: 26, category: "traditional-rice", name: "வாசனை சீரக சம்பா அரிசி Vasuna Seeraga Samba Arisi", price: 72, image: "products/26.jpg" },
  { id: 27, category: "traditional-rice", name: "கருடன் சம்பா அரிசி Garudan Samba Arisi", price: 57, image: "products/27.jpg" },
  { id: 28, category: "traditional-rice", name: "பச்சை பெருமாள் அரிசி Pachai Perumal Arisi", price: 45, image: "products/28.jpg" },
  { id: 29, category: "traditional-rice", name: "கேரளா மட்டா அரிசி Kerala Matta Arisi", price: 35, image: "products/29.jpg" },
  { id: 30, category: "traditional-rice", name: "மைசூர் மல்லி அரிசி Mysore Malli Arisi", price: 48, image: "products/30.jpg" },
  { id: 31, category: "traditional-rice", name: "ரத்தசாலி அரிசி Rathasali Arisi", price: 75, image: "products/31.jpg" },
  { id: 32, category: "traditional-rice", name: "பூங்கார் அரிசி Poongar Arisi", price: 45, image: "products/32.jpg" },
  { id: 33, category: "traditional-rice", name: "பறக்கும் சிட்டு அரிசி Parakum Chittu Arisi", price: 60, image: "products/33.jpg" },
  { id: 34, category: "traditional-rice", name: "சிவம் சம்பா அரிசி Sivam Samba Arisi", price: 45, image: "products/34.jpg" },
  { id: 35, category: "traditional-rice", name: "கொத்தமல்லி சம்பா அரிசி Kothamalli Samba Arisi", price: 63, image: "products/35.jpg" },
  { id: 36, category: "traditional-rice", name: "நவரா அரிசி Navara Arisi", price: 48, image: "products/36.jpg" },
  { id: 37, category: "traditional-rice", name: "சேலம் சன்னா அரிசி Salem Sanna Arisi", price: 45, image: "products/37.jpg" },
  { id: 38, category: "traditional-rice", name: "குடவாழை அரிசி Kudavazhai Arisi", price: 45, image: "products/38.jpg" },
  { id: 39, category: "traditional-rice", name: "பொன்மனி இட்லி அரிசி Ponman Idly Arisi", price: 30, image: "products/39.jpg" },
  { id: 40, category: "traditional-rice", name: "செங்காடு கிச்சலி அரிசி Sankaadu Kichali Arisi", price: 45, image: "products/40.jpg" },
  { id: 41, category: "traditional-rice", name: "கைகுத்தல் தூயமல்லி அரிசி Kaikuthal Thooyamalli Arisi", price: 48, image: "products/41.jpg" },
  { id: 42, category: "traditional-rice", name: "பாச்சல் சீரக சம்பா அரிசி Pachal Seeraga Samba Arisi", price: 150, image: "products/42.jpg" },
  { id: 43, category: "traditional-rice", name: "சிவப்பு அரிசி Sivappu Rasi / Arisi", price: 30, image: "products/43.jpg" },
  { id: 44, category: "traditional-rice", name: "காலாநமக் அரிசி Kalanamak Arisi", price: 69, image: "products/44.jpg" },
  { id: 45, category: "traditional-rice", name: "இலுப்பைப்பூ சம்பா அரிசி Ilupalpoo Samba Arisi", price: 51, image: "products/45.jpg" },
  { id: 46, category: "traditional-rice", name: "சீரக சம்பா அரிசி Seeraga Samba Arisi", price: 150, image: "products/46.jpg" },
  { id: 47, category: "traditional-rice", name: "மூங்கில் அரிசி Moongil Arisi", price: 240, image: "products/47.jpg" },
  { id: 48, category: "traditional-rice", name: "நாட்டு கருப்பு கவுனி அரிசி Naatu Karupu Kavuni Arisi", price: 144, image: "products/48.jpg" },

  // 🥣 Category: Millet and Flour
  { id: 49, category: "millet-and-flour", name: "கருப்பு கோதுமை மாவு Black Wheat Flour", price: 192, image: "products/49.jpg" },
  { id: 50, category: "millet-and-flour", name: "நாட்டு கம்பு மாவு Naatu Kambu Flour", price: 90, image: "products/50.jpg" },
  { id: 51, category: "millet-and-flour", name: "தினை மாவு Thinai Flour", price: 105, image: "products/51.jpg" },
  { id: 52, category: "millet-and-flour", name: "பனங்கிழங்கு மாவு Panakilangu Flour", price: 180, image: "products/52.jpg" },
  { id: 53, category: "millet-and-flour", name: "குதிரைவாலி கோதுமை மாவு Kuthiraivali Wheat Flour", price: 87, image: "products/53.jpg" },
  { id: 54, category: "millet-and-flour", name: "அம்ருதம்யா சப்பாத்தி மாவு Amrudhamya Chapati Flour", price: 150, image: "products/54.jpg" },
  { id: 55, category: "millet-and-flour", name: "கருப்பு கோதுமை மாவு Black Wheat Flour - Alt", price: 174, image: "products/55.jpg" },
  { id: 56, category: "millet-and-flour", name: "தினை சிறுதானியம் Thinai Millet", price: 90, image: "products/56.jpg" },
  { id: 57, category: "millet-and-flour", name: "கேழ்வரகு சிறுதானியம் Kelvaragu Millet", price: 60, image: "products/57.jpg" },
  { id: 58, category: "millet-and-flour", name: "குதிரைவாலி அரிசி Kuthiraivali millet", price: 120, image: "products/58.jpg" },
  { id: 59, category: "millet-and-flour", name: "வெள்ளை சோளம் Vellai Solam", price: 72, image: "products/59.jpg" },
  { id: 60, category: "millet-and-flour", name: "வரகு சிறுதானியம் Varagu Millet", price: 108, image: "products/60.jpg" },
  { id: 61, category: "millet-and-flour", name: "சிவப்பு சோளம் Sivapu Solam", price: 72, image: "products/61.jpg" },
  { id: 62, category: "millet-and-flour", name: "சாமை Saamai", price: 120, image: "products/62.jpg" },

  // 🍯 Category: Pickle and Side Dish
  { id: 63, category: "pickle-and-side-dish", name: "சுண்டை வத்தல் Sunda Vathal", price: 105, image: "products/63.jpg" },
  { id: 64, category: "pickle-and-side-dish", name: "கொத்தவரங்காய் வத்தல் Kothavarangkai Vathal", price: 75, image: "products/64.jpg" },
  { id: 65, category: "pickle-and-side-dish", name: "மோர் மிளகாய் Moor Milagai", price: 75, image: "products/65.jpg" },
  { id: 66, category: "pickle-and-side-dish", name: "நித்தியகல்யாணி வத்தல் Nithyakalyani Vathal", price: 102, image: "products/66.jpg" },
  { id: 67, category: "pickle-and-side-dish", name: "பூங்கார் அரிசி வத்தல் Poongar Arisi Vathal", price: 90, image: "products/67.jpg" },
  { id: 68, category: "pickle-and-side-dish", name: "மாப்பிள்ளை சம்பா சோற்று வத்தல் Mappilai Samba Sotru Vathal", price: 90, image: "products/68.jpg" },
  { id: 69, category: "pickle-and-side-dish", name: "கருப்பு கவுனி சோற்று வத்தல் Karupu Kavuni Sotru Vathal", price: 105, image: "products/69.jpg" },
  { id: 70, category: "pickle-and-side-dish", name: "தாளிப்பு வெங்காய வடகம் Tholipu Vengaya Vadagam", price: 60, image: "products/70.jpg" },
  { id: 71, category: "pickle-and-side-dish", name: "கருங்குறுவை அரிசி வத்தல் Karunkuruvai Arisi Vathal", price: 90, image: "products/71.jpg" },
  { id: 72, category: "pickle-and-side-dish", name: "காட்டியானம் அரிசி வத்தல் Kaatuyanam Arisi Vathal", price: 90, image: "products/72.jpg" },
  { id: 73, category: "pickle-and-side-dish", name: "மணத்தக்காளி வத்தல் Manathakkali Vathal", price: 120, image: "products/73.jpg" },
  { id: 74, category: "pickle-and-side-dish", name: "மூலிகை தொக்கு Mooli / Mooligai Thokku", price: 96, image: "products/74.jpg" },
  { id: 75, category: "pickle-and-side-dish", name: "புதினா தொக்கு Pudhinathokku", price: 96, image: "products/75.jpg" },
  { id: 76, category: "pickle-and-side-dish", name: "தக்காளி பூண்டு தொக்கு Thakkali Poondu Thokku", price: 102, image: "products/76.jpg" },
  { id: 77, category: "pickle-and-side-dish", name: "ஆவக்காய் ஊறுகாய் Avakkaai Pickle", price: 96, image: "products/77.jpg" },
  { id: 78, category: "pickle-and-side-dish", name: "வத்தல் குழம்பு Vathal Kolambu", price: 105, image: "products/78.jpg" },
  { id: 79, category: "pickle-and-side-dish", name: "மா இஞ்சி ஊறுகாய் Maa Inji Pickle", price: 96, image: "products/79.jpg" },
  { id: 80, category: "pickle-and-side-dish", name: "நாரத்தங்காய் ஊறுகாய் Naarthangai Pickle", price: 96, image: "products/80.jpg" },
  { id: 81, category: "pickle-and-side-dish", name: "புளியோதரை தொக்கு Pudiyotharai Thokku", price: 105, image: "products/81.jpg" },
  { id: 82, category: "pickle-and-side-dish", name: "மிளகு குழம்பு தொக்கு Milagu Kolambu Thokku", price: 105, image: "products/82.jpg" },
  { id: 83, category: "pickle-and-side-dish", name: "மாங்காய் ஊறுகாய் Mango Pickle", price: 96, image: "products/83.jpg" },
  { id: 84, category: "pickle-and-side-dish", name: "மாங்காய் தொக்கு Mango Thokku", price: 96, image: "products/84.jpg" },
  { id: 85, category: "pickle-and-side-dish", name: "கிடாரங்காய் ஊறுகாய் Kidarangai Pickle", price: 96, image: "products/85.jpg" },
  { id: 86, category: "pickle-and-side-dish", name: "இஞ்சி தொக்கு Inji Thokku", price: 96, image: "products/86.jpg" },
  { id: 87, category: "pickle-and-side-dish", name: "பிரண்டை தொக்கு Pirandai Thokku", price: 105, image: "products/87.jpg" },
  { id: 88, category: "pickle-and-side-dish", name: "பூண்டு ஊறுகாய் Garlic Pickle", price: 105, image: "products/88.jpg" },
  { id: 89, category: "pickle-and-side-dish", name: "நெல்லிக்காய் ஊறுகாய் Amla Pickle", price: 96, image: "products/89.jpg" },
  { id: 90, category: "pickle-and-side-dish", name: "எலுமிச்சை ஊறுகாய் Lemon Pickle", price: 96, image: "products/90.jpg" },
  { id: 91, category: "pickle-and-side-dish", name: "வெங்காய தொக்கு Onion Thokku", price: 96, image: "products/91.jpg" },

  // 🪔 Category: Pooja Products
  { id: 92, category: "pooja-products", name: "பஞ்சகவ்ய தீபத்திரி Panjasavya / Panchakavya Deepathiri", price: 30, image: "products/92.jpg" },
  { id: 93, category: "pooja-products", name: "பசுமை கற்பூரம் / சூடம்  Pasumai Soodam", price: 36, image: "products/93.jpg" },
  { id: 94, category: "pooja-products", name: "நாட்டு மாட்டு விபூதி Naatu Maatu Vibhuthi", price: 30, image: "products/94.jpg" },
  { id: 95, category: "pooja-products", name: "மூலிகை கப் சாம்பிராணி Mooligai Cup Sambrani", price: 60, image: "products/95.jpg" },
  { id: 96, category: "pooja-products", name: "இயற்கை குங்குமம் Natural Kurkumam / Kungumam", price: 45, image: "products/96.jpg" },
  { id: 97, category: "pooja-products", name: "பச்சை கற்பூரம் Pacha Kurpuram", price: 75, image: "products/97.jpg" },
  { id: 98, category: "pooja-products", name: "கருப்பு குங்குமம் Karupu Kunguliam", price: 54, image: "products/98.jpg" },
  { id: 99, category: "pooja-products", name: "வெள்ளை குங்குமம் Vellai Kungumam", price: 54, image: "products/99.jpg" },
  { id: 100, category: "pooja-products", name: "நயம் கட்டி சாம்பிராணி Nayam Katti Sambrani", price: 54, image: "products/100.jpg" },
  { id: 101, category: "pooja-products", name: "பசு மாட்டு விபூதி Pasum Maatu Vibuthi", price: 54, image: "products/101.jpg" },
  { id: 102, category: "pooja-products", name: "பஞ்சகவ்ய சந்தன வாசனை ஊதுபத்தி Panchakavya Sandal Flavor Incense", price: 150, image: "products/102.jpg" },
  { id: 103, category: "pooja-products", name: "பஞ்சகவ்ய ரோஜா வாசனை ஊதுபத்தி Panchakavya Rose Flavor Incense Stick", price: 150, image: "products/103.jpg" },
  { id: 104, category: "pooja-products", name: "பஞ்சகவ்ய மூலிகை வாசனை ஊதுபத்தி Panchakavya Muligai Flavor Incense Stick", price: 150, image: "products/104.jpg" },
  { id: 105, category: "pooja-products", name: "பஞ்சகவ்ய ஜவ்வாது வாசனை ஊதுபத்தி Panchakavya Jawathu Flavor Incense Stick", price: 150, image: "products/105.jpg" },
  { id: 106, category: "pooja-products", name: "பஞ்சகவ்ய தாழம்பூ வாசனை ஊதுபத்தி Panchakavya Thalampo Flavor Incense Stick", price: 150, image: "products/106.jpg" },
  { id: 107, category: "pooja-products", name: "பஞ்சகவ்ய லாவெண்டர் வாசனை ஊதுபத்தி Panchakavya Lavender Flavor Incense Stick", price: 150, image: "products/107.jpg" },
  { id: 108, category: "pooja-products", name: "பஞ்சகவ்ய செண்பகப்பூ வாசனை ஊதுபத்தி Panchakavya Sembaga Po Flavor Incense Stick", price: 150, image: "products/108.jpg" },
  { id: 109, category: "pooja-products", name: "பஞ்சகவ்ய மல்லிகை வாசனை ஊதுபத்தி Panchakavya Malligai Flavor Incense Stick", price: 150, image: "products/109.jpg" },
  { id: 110, category: "pooja-products", name: "பசுசோனா ஊதுபத்தி Pasusoona Incense Stick", price: 150, image: "products/110.jpg" },
  { id: 111, category: "pooja-products", name: "பஞ்சகவ்ய பச்சை அரிசி கோலமாவு Panchakavya Pachaimi Colamavu", price: 30, image: "products/111.jpg" },
  { id: 112, category: "pooja-products", name: "மூலிகை குங்கிலியம் தூப சாம்பிராணி Mooligai Kunkulu Thobba Sambrani", price: 81, image: "products/112.jpg" },
  { id: 113, category: "pooja-products", name: "கருங்காலி தீபத்திரி Karungali Deepa Thiri", price: 35, image: "products/113.jpg" },
  { id: 114, category: "pooja-products", name: "ஜவ்வாது குபேர தீபத்திரி Jevatha Kubera Deepa Thiri", price: 35, image: "products/114.jpg" },

  // 🧼 Category: Self Care Product
  { id: 115, category: "self-care-product", name: "சந்தன சோப்பு Sandal Soap", price: 63, image: "products/115.jpg" },
  { id: 116, category: "self-care-product", name: "கடலைமாவு சோப்பு Kadalaimavu Soap", price: 75, image: "products/116.jpg" },
  { id: 117, category: "self-care-product", name: "முல்தானி மெட்டி சோப்பு Multani Mitti Soap", price: 75, image: "products/117.jpg" },
  { id: 118, category: "self-care-product", name: "பாசிப்பயிறு சோப்பு Green Gram Soap", price: 45, image: "products/118.jpg" },
  { id: 119, category: "self-care-product", name: "வேப்பிலை சோப்பு Neem Soap", price: 45, image: "products/119.jpg" },
  { id: 120, category: "self-care-product", name: "செம்பருத்தி சோப்பு Hibiscus Soap", price: 45, image: "products/120.jpg" },
  { id: 121, category: "self-care-product", name: "மஞ்சள் சோப்பு Turmeric Soap", price: 45, image: "products/121.jpg" },
  { id: 122, category: "self-care-product", name: "செஞ்சந்தன சோப்பு Red Sandal Soap", price: 45, image: "products/122.jpg" },
  { id: 123, category: "self-care-product", name: "துளசி சோப்பு Thulasi Soap", price: 45, image: "products/123.jpg" },
  { id: 124, category: "self-care-product", name: "கஸ்தூரி மஞ்சள் சோப்பு Kasturi Manjal Soap", price: 45, image: "products/124.jpg" },
  { id: 125, category: "self-care-product", name: "சோற்றுக்கற்றாழை சோப்பு Aloe Vera Soap", price: 45, image: "products/125.jpg" },
  { id: 126, category: "self-care-product", name: "குப்பைமேனி வேம்பு சோப்பு Kuppaimeni Neem Soap", price: 75, image: "products/126.jpg" },
  { id: 127, category: "self-care-product", name: "தேங்காய் எண்ணெய் சோப்பு Coconut Oil Soap", price: 63, image: "products/127.jpg" },
  { id: 128, category: "self-care-product", name: "செம்பருத்தி தலைமுடி எண்ணெய் Sembaruthi Hair Oil", price: 90, image: "products/128.jpg" },
  { id: 129, category: "self-care-product", name: "மூலிகை தைலம் Mooligai Thailam", price: 81, image: "products/129.jpg" },
  { id: 130, category: "self-care-product", name: "கூந்தல் தைலம் Koondhal Thailam", price: 150, image: "products/130.jpg" },
  { id: 131, category: "self-care-product", name: "முருங்கை தலைமுடி எண்ணெய் Murungai Hair Oil", price: 81, image: "products/131.jpg" },
  { id: 132, category: "self-care-product", name: "வெட்டிவேர் தேய்ப்பான் / நார்க் தேய்ப்பான் Vettiver Scrubber", price: 30, image: "products/132.jpg" },
  { id: 133, category: "self-care-product", name: "வெட்டிவேர் Vettiver", price: 45, image: "products/133.jpg" },
  { id: 134, category: "self-care-product", name: "ஆவாரம் பூ குளியல் பொடி Aavarai Bathing Powder", price: 69, image: "products/134.jpg" },
  { id: 135, category: "self-care-product", name: "முல்தானி மெட்டி சோப்பு சிறியது Multani Mitti Soap - Small", price: 25, image: "products/135.jpg" },
  { id: 136, category: "self-care-product", name: "மூலிகை சீயக்காய் / தலைமுடி குளியல் பொடி Herbal Hair Wash Powder", price: 81, image: "products/136.jpg" },
  { id: 137, category: "self-care-product", name: "மூலிகை தலைமுடி சாயம் Herbal Hair Dye", price: 100, image: "products/137.jpg" },

  // 🌶️ Category: Kitchen Spices Sweetener and Oil
  { id: 138, category: "kitchen-spices-sweetener-and-oil", name: "சில்லு கருப்பட்டி Sillu Karupatti", price: 99, image: "products/138.jpg" },
  { id: 139, category: "kitchen-spices-sweetener-and-oil", name: "பீர்க்கன் விதை Peerkan Seed", price: 42, image: "products/139.jpg" },
  { id: 140, category: "kitchen-spices-sweetener-and-oil", name: "பனங்கற்கண்டு Panangkarkandu", price: 600, image: "products/140.jpg" },
  { id: 141, category: "kitchen-spices-sweetener-and-oil", name: "பனங்கற்கண்டு பொடி Panangkarkandu Powder", price: 270, image: "products/141.jpg" },
  { id: 142, category: "kitchen-spices-sweetener-and-oil", name: "நாட்டு சர்க்கரை Naatu Sarkari", price: 72, image: "products/142.jpg" },
  { id: 143, category: "kitchen-spices-sweetener-and-oil", name: "பனங்கற்கண்டு இரண்டாம் தரம் Panangkarkandu 2nd Grade", price: 420, image: "products/143.jpg" },
  { id: 144, category: "kitchen-spices-sweetener-and-oil", name: "பனங்கருப்பட்டி Panangkarpatti", price: 375, image: "products/144.jpg" },
  { id: 145, category: "kitchen-spices-sweetener-and-oil", name: "கருப்பு கொள்ளு Karupu Kollu", price: 102, image: "products/145.jpg" },
  { id: 146, category: "kitchen-spices-sweetener-and-oil", name: "செம்மண் கட்டிய துவரம் பருப்பு Semmun Kattiya Thovaram Parupu", price: 198, image: "products/146.jpg" },
  { id: 147, category: "kitchen-spices-sweetener-and-oil", name: "கருப்பு உளுந்தம் பருப்பு Karupu Uluntham Parupu", price: 138, image: "products/147.jpg" },
  { id: 148, category: "kitchen-spices-sweetener-and-oil", name: "வெள்ளை உளுந்தம் பருப்பு Vellai Uluntham Parupu", price: 168, image: "products/148.jpg" },
  { id: 149, category: "kitchen-spices-sweetener-and-oil", name: "பாசிப் பயிறு Paasi Payiru", price: 144, image: "products/149.jpg" },
  { id: 150, category: "kitchen-spices-sweetener-and-oil", name: "நாட்டு கொத்தமல்லி Naatu Kothamalli", price: 150, image: "products/150.jpg" },
  { id: 151, category: "kitchen-spices-sweetener-and-oil", name: "மஞ்சள் தூள் Turmeric Powder", price: 42, image: "products/151.jpg" },
  { id: 152, category: "kitchen-spices-sweetener-and-oil", name: "கொத்தமல்லி தூள் Kothamalli Thool", price: 30, image: "products/152.jpg" },
  { id: 153, category: "kitchen-spices-sweetener-and-oil", name: "மிளகாய்த் தூள் Chilli Powder", price: 42, image: "products/153.jpg" },
  { id: 154, category: "kitchen-spices-sweetener-and-oil", name: "விளக்கெண்ணெய் Velakennai / Castor Oil", price: 87, image: "products/154.jpg" },
  { id: 155, category: "kitchen-spices-sweetener-and-oil", name: "மரச்செக்கு நல்லெண்ணெய் Marachekku Nallennai", price: 405, image: "products/155.jpg" },
  { id: 156, category: "kitchen-spices-sweetener-and-oil", name: "மரச்செக்கு கடலைஎண்ணெய் Marachekku Kadalaennai", price: 276, image: "products/156.jpg" },
  { id: 157, category: "kitchen-spices-sweetener-and-oil", name: "மரச்செக்கு தேங்காய் எண்ணெய் Marachekku Coconut Oil", price: 480, image: "products/157.jpg" },
  { id: 158, category: "kitchen-spices-sweetener-and-oil", name: "நாட்டு மாட்டு சாம்பல் பாத்திரம் தேய்க்கும் பொடி Naatu Maatu Samba Potram Theykum Podi", price: 54, image: "products/158.jpg" },
  { id: 159, category: "kitchen-spices-sweetener-and-oil", name: "நாட்டு பசு நெய் Naatu Pasu Nei / Ghee", price: 261, image: "products/159.jpg" },
  { id: 160, category: "kitchen-spices-sweetener-and-oil", name: "கருஞ்சீரகம் Karun Jeeragam", price: 45, image: "products/160.jpg" },
  { id: 161, category: "kitchen-spices-sweetener-and-oil", name: "இமயமலை பாறை உப்பு / படிக உப்பு Himalayan Rock Crystal Salt", price: 84, image: "products/161.jpg" },
  { id: 162, category: "kitchen-spices-sweetener-and-oil", name: "இமயமலை இந்துப்பு Himalayan Pink Salt", price: 84, image: "products/162.jpg" },
  { id: 163, category: "kitchen-spices-sweetener-and-oil", name: "குடம்புளி Kudal Puli / Malabar Tamarind", price: 87, image: "products/163.jpg" },
  { id: 164, category: "kitchen-spices-sweetener-and-oil", name: "பர்கூர் நெய் Barghur Ghee", price: 261, image: "products/164.jpg" },
  { id: 165, category: "kitchen-spices-sweetener-and-oil", name: "பெருங்காயத் தூள் Asafoetida Powder", price: 75, image: "products/165.jpg" },
  { id: 166, category: "kitchen-spices-sweetener-and-oil", name: "காளிமலை மிளகு Kalimalai Milagu", price: 87, image: "products/166.jpg" },
  { id: 167, category: "kitchen-spices-sweetener-and-oil", name: "நாட்டு மாட்டு சாரம் பொடி Naatu Maatu Saanam Podi", price: 42, image: "products/167.jpg" },
  { id: 168, category: "kitchen-spices-sweetener-and-oil", name: "இயற்கை பாத்திரம் கழுவும் திரவம் Organic Dishwasher Gel", price: 60, image: "products/168.jpg" },

  // 🍪 Category: Snacks
  { id: 169, category: "snacks", name: "இஞ்சி மரப்பா Inji Marappa", price: 10, image: "products/169.jpg" },
  { id: 170, category: "snacks", name: "மாப்பிள்ளை சம்பா சேமியா Mappillai Samba Semiya", price: 72, image: "products/170.jpg" },
  { id: 171, category: "snacks", name: "கருப்பு கவுனி பொரி Karuppu Kavuni Pori", price: 90, image: "products/171.jpg" },
  { id: 172, category: "snacks", name: "மாப்பிள்ளை சம்பா பொரி Mappillai Samba Pori", price: 75, image: "products/172.jpg" },
  { id: 173, category: "snacks", name: "மாப்பிள்ளை சம்பா சாக்லேட் பொரி Mappillai Samba Chocolate Pori", price: 60, image: "products/173.jpg" },
  { id: 174, category: "snacks", name: "சோளம் பிஸ்கட் Solam Biscuit", price: 36, image: "products/174.jpg" },
  { id: 175, category: "snacks", name: "கேழ்வரகு பிஸ்கட் Kelvaragu / Ragi Biscuit", price: 36, image: "products/175.jpg" },
  { id: 176, category: "snacks", name: "செம்பருத்தி பிஸ்கட் Sembaruthi Biscuit", price: 36, image: "products/176.jpg" },
  { id: 177, category: "snacks", name: "பிரண்டை பிஸ்கட் Pirandai Biscuit", price: 36, image: "products/177.jpg" },
  { id: 178, category: "snacks", name: "கீரை கலவை பிஸ்கட் Mixed Spinach Biscuit", price: 36, image: "products/178.jpg" },
  { id: 179, category: "snacks", name: "வாழைத்தண்டு பிஸ்கட் Banana Stem Biscuit", price: 36, image: "products/179.jpg" },
  { id: 180, category: "snacks", name: "குதிரைவாலி பிஸ்கட் Kuthirai Vaali Biscuit", price: 36, image: "products/180.jpg" },
  { id: 181, category: "snacks", name: "கருப்பு கவுனி பிஸ்கட் Karupu Kavuni Biscuit", price: 36, image: "products/181.jpg" },
  { id: 182, category: "snacks", name: "வல்லாரை பிஸ்கட் Vallarai Biscuit", price: 36, image: "products/182.jpg" },
  { id: 183, category: "snacks", name: "ஆவாரம் பூ பிஸ்கட் Avaram Poo Biscuit", price: 36, image: "products/183.jpg" },
  { id: 184, category: "snacks", name: "சாமை பிஸ்கட் Saamai Biscuit", price: 36, image: "products/184.jpg" },
  { id: 185, category: "snacks", name: "நவதானிய பிஸ்கட் Navadhanya Biscuit", price: 36, image: "products/185.jpg" },
  { id: 186, category: "snacks", name: "முடக்கத்தான் பிஸ்கட் Mudakathan Biscuit", price: 36, image: "products/186.jpg" },
  { id: 187, category: "snacks", name: "வெண்தாமரை பிஸ்கட் Venthamarai Biscuit", price: 36, image: "products/187.jpg" },
  { id: 188, category: "snacks", name: "தினை பிஸ்கட் Thinai Biscuit", price: 36, image: "products/188.jpg" },
  { id: 189, category: "snacks", name: "தூதுவளை பிஸ்கட் Thuthuvalai Biscuit", price: 36, image: "products/189.jpg" },
  { id: 190, category: "snacks", name: "துளசி பிஸ்கட் Thulasi Biscuit", price: 36, image: "products/190.jpg" },
  { id: 191, category: "snacks", name: "முருங்கைக் கீரை பிஸ்கட் Murunga Keerai Biscuit", price: 36, image: "products/191.jpg" },
  { id: 192, category: "snacks", name: "வரகு பிஸ்கட் Varagu Biscuit", price: 36, image: "products/192.jpg" },
  { id: 193, category: "snacks", name: "கம்பு பிஸ்கட் Kambu Biscuit", price: 36, image: "products/193.jpg" },
  { id: 194, category: "snacks", name: "அரிசி பிஸ்கட் Arisi Biscuit", price: 36, image: "products/194.jpg" },
  { id: 195, category: "snacks", name: "கருப்பு கவுனி சேமியா Karupu Kavuni Semiya", price: 72, image: "products/195.jpg" },
  { id: 196, category: "snacks", name: "கருப்பு கவுனி நூடுல்ஸ் Karupu Kavuni Noodles", price: 75, image: "products/196.jpg" },
  { id: 197, category: "snacks", name: "மாப்பிள்ளை சம்பா நூடுல்ஸ் Mappilai Samba Noodles", price: 75, image: "products/197.jpg" },
  { id: 198, category: "snacks", name: "பாசிப் பயிறு அவல் Paasi Payiru Avul", price: 48, image: "products/198.jpg" },
  { id: 199, category: "snacks", name: "கோதுமை அவல் Wheat Avul", price: 30, image: "products/199.jpg" },
  { id: 200, category: "snacks", name: "குதிரைவாலி அவல் Kuthiraivali Avul", price: 48, image: "products/200.jpg" },
  { id: 201, category: "snacks", name: "நாட்டு கம்பு அவல் Naatukambu Avul", price: 30, image: "products/201.jpg" },
  { id: 202, category: "snacks", name: "கொள்ளு அவல் Kollu Avul", price: 42, image: "products/202.jpg" },
  { id: 203, category: "snacks", name: "வரகு அவல் Varagu Avul", price: 42, image: "products/203.jpg" },
  { id: 204, category: "snacks", name: "சாமை அவல் Saamai Avul", price: 45, image: "products/204.jpg" },
  { id: 205, category: "snacks", name: "தினை அவல் Thinai Avul", price: 45, image: "products/205.jpg" },
  { id: 206, category: "snacks", name: "பார்லி அவல் Barley Avul", price: 39, image: "products/206.jpg" },
  { id: 207, category: "snacks", name: "கருப்பு உளுந்து அவல் Black Dhal / Ulundhu Avul", price: 90, image: "products/207.jpg" },
  { id: 208, category: "snacks", name: "கேழ்வரகு அவல் Kelvaragu Avul", price: 30, image: "products/208.jpg" },
  { id: 209, category: "snacks", name: "சிவப்பு சோளம் அவல் Sivapu Solam Avul", price: 36, image: "products/209.jpg" },
  { id: 210, category: "snacks", name: "வெள்ளை சோளம் அவல் Vellai Solam Avul", price: 36, image: "products/210.jpg" },
  { id: 211, category: "snacks", name: "முந்திரி பருப்பு Cashew Nut", price: 249, image: "products/211.jpg" },
  { id: 212, category: "snacks", name: "பாதாம் பருப்பு Badham", price: 265, image: "products/212.jpg" },
  { id: 213, category: "snacks", name: "வறுத்த உப்பு பிஸ்தா Roasted Salt Pista", price: 330, image: "products/213.jpg" },
  { id: 214, category: "snacks", name: "உலர் அத்திப்பழம் Ular Athi", price: 300, image: "products/214.jpg" },
  { id: 215, category: "snacks", name: "ரத்தசாலி அவல் Rathasali Avul", price: 45, image: "products/215.jpg" },
  { id: 216, category: "snacks", name: "காட்டியானம் அவல் Kaatuyanam Avul", price: 30, image: "products/216.jpg" },
  { id: 217, category: "snacks", name: "குடைவாழை அவல் Kudai Vazhai Avul", price: 30, image: "products/217.jpg" },
  { id: 218, category: "snacks", name: "தூயமல்லி அவல் Thuyamalli Avul", price: 30, image: "products/218.jpg" },
  { id: 219, category: "snacks", name: "பூங்கார் அவல் Poongar Avul", price: 30, image: "products/219.jpg" },
  { id: 220, category: "snacks", name: "சிவப்பு கவுனி அவல் Sivappu Kowni Avul", price: 30, image: "products/220.jpg" },
  { id: 221, category: "snacks", name: "மாப்பிள்ளை சம்பா அவல் Mapillaisamba Avul", price: 30, image: "products/221.jpg" },
  { id: 222, category: "snacks", name: "தங்க சம்பா அவல் Thanga Samba Avul", price: 30, image: "products/222.jpg" },
  { id: 223, category: "snacks", name: "கிச்சலி சம்பா அவல் Kichali Samba Avul", price: 30, image: "products/223.jpg" },
  { id: 224, category: "snacks", name: "கருடன் சம்பா அவல் Garudan Samba Avul", price: 45, image: "products/224.jpg" },
  { id: 225, category: "snacks", name: "குள்ளக்கார் அவல் Kullakar Avul", price: 36, image: "products/225.jpg" },
  { id: 226, category: "snacks", name: "கருப்பு கவுனி அவல் Karupukuvuni Avul", price: 48, image: "products/226.jpg" },
  { id: 227, category: "snacks", name: "கருங்குறுவை அவல் Karunkuruvai Avul", price: 30, image: "products/227.jpg" },
  { id: 228, category: "snacks", name: "உலர் கருப்பு திராட்சை Dry Black Grapes", price: 126, image: "products/228.jpg" },
  { id: 229, category: "honey", name: "உலர் தேன் நெல்லிக்காய் Ular Then Nelli", price: 360, image: "products/229.jpg" },
  { id: 230, category: "honey", name: "தேன் நெல்லிக்காய் Then Nelli", price: 105, image: "products/230.jpg" },
  { id: 231, category: "honey", name: "தேன் அத்திப்பழம் Then Athi", price: 225, image: "products/231.jpg" },
  { id: 232, category: "honey", name: "தேன் பேரீச்சம்பழம் Then Peruchai", price: 99, image: "products/232.jpg" },
  { id: 233, category: "honey", name: "தேனில் ஊறவைத்த உலர் பழங்கள் Dry Fruits with Honey", price: 150, image: "products/233.jpg" },
  { id: 234, category: "honey", name: "பன்னீர் ரோஜா தேன் குல்கந்து Pannir Rose Then Kulkanth", price: 144, image: "products/234.jpg" },
  { id: 235, category: "honey", name: "அடர்ந்த காட்டுத் தேன் Adas Kaatu Then", price: 390, image: "products/235.jpg" },
  { id: 236, category: "honey", name: "நாவல் தேன் Naval Then", price: 252, image: "products/236.jpg" },
  { id: 237, category: "honey", name: "தேன் மூங்கில் குருத்து Then Mungil Kuruthu", price: 150, image: "products/237.jpg" },
  { id: 238, category: "honey", name: "குடகு மலைத் தேன் Kudagu Malai Then", price: 450, image: "products/238.jpg" },
  { id: 239, category: "honey", name: "தேன் இஞ்சி பேரீச்சை Then Inji Perichai", price: 120, image: "products/239.jpg" },
  { id: 240, category: "honey", name: "கொம்புத் தேன் Kombu Then", price: 450, image: "products/240.jpg" },
  { id: 241, category: "honey", name: "பார்மறை மலைத் தேன் Parmalai Then", price: 300, image: "products/241.jpg" },
  { id: 242, category: "honey", name: "முருங்கைப்பூ தேன் Murungai Poo Then", price: 275, image: "products/242.jpg" },
  { id: 243, category: "honey", name: "மலைத்தேன் மலைப்பூண்டு ஊறல் Malaighen Malaipoondu Oorai", price: 225, image: "products/243.jpg" },

  // 🩺 Category: Wellness Product
  { id: 244, category: "wellness-product", name: "சுக்கு காபி Sukku Coffee", price: 99, image: "products/244.jpg" },
  { id: 245, category: "wellness-product", name: "மிளகு மஞ்சள் பால் பால் மிக்ஸ் Pepper Turmeric Milk Mix", price: 180, image: "products/245.jpg" },
  { id: 246, category: "wellness-product", name: "ஏபிசி மால்ட் ABC Malt", price: 0, image: "products/246.jpg" },
  { id: 247, category: "wellness-product", name: "பீட்ரூட் மால்ட் Beetroot Malt", price: 0, image: "products/247.jpg" },
  { id: 248, category: "wellness-product", name: "செவ்வாழை மால்ட் Red Banana Malt", price: 0, image: "products/248.jpg" },
  { id: 249, category: "wellness-product", name: "மஞ்சள் மால்ட் Turmeric Malt", price: 0, image: "products/249.jpg" },
  { id: 250, category: "wellness-product", name: "சோற்றுக்கற்றாழை மால்ட் Aloe Vera Malt", price: 0, image: "products/250.jpg" },
  { id: 251, category: "wellness-product", name: "வல்லாரை மால்ட் Vallarai Malt", price: 0, image: "products/251.jpg" },
  { id: 252, category: "wellness-product", name: "ஆடாதொடை மால்ட் Aadathodai Malt", price: 0, image: "products/252.jpg" },
  { id: 253, category: "wellness-product", name: "ராகி சோகோ மால்ட் Rag Choco Malt", price: 0, image: "products/253.jpg" },
  { id: 254, category: "wellness-product", name: "முளைகட்டின கேழ்வரகு மாவு Mulaikattiya Kelvaragu Flour", price: 120, image: "products/254.jpg" },
  { id: 255, category: "wellness-product", name: "முளைகட்டிய தானிய சத்துமாவு Mulaikattiya Dhaniya Sathumaavu", price: 350, image: "products/255.jpg" },
  { id: 256, category: "wellness-product", name: "கருப்பு உளுந்து கஞ்சி மிக்ஸ் Black Ulundha Kanji Mix", price: 60, image: "products/256.jpg" },
  { id: 257, category: "wellness-product", name: "கருப்பு கவுனி கொள்ளu கஞ்சி மிக்ஸ் Karupu Kavuni Kollu Kanji Mix", price: 60, image: "products/257.jpg" },
  { id: 258, category: "wellness-product", name: "ஓம வாட்டர் Oma Water", price: 99, image: "products/258.jpg" },
  { id: 259, category: "wellness-product", name: "சியா விதைகள் Chia Seed", price: 60, image: "products/259.jpg" },
  { id: 260, category: "wellness-product", name: "பூசணி விதை Pumpkin Seed", price: 81, image: "products/260.jpg" },
  { id: 261, category: "wellness-product", name: "தர்பூசணி விதை Watermelon Seed", price: 120, image: "products/261.jpg" },
  { id: 262, category: "wellness-product", name: "ஆளி விதை Aal / Flax Seed", price: 42, image: "products/262.jpg" },
  { id: 263, category: "wellness-product", name: "சூரியகாந்தி விதை Sunflower Seed", price: 54, image: "products/263.jpg" },
  { id: 264, category: "wellness-product", name: "குங்குமப்பூ Natural Saffron", price: 231, image: "products/264.jpg" },
  { id: 265, category: "wellness-product", name: "முடவாட்டுக்கால் கிழங்கு Mudavattukal Kilangu", price: 180, image: "products/265.jpg" },
  { id: 266, category: "wellness-product", name: "சப்ஜா விதை Sabja Seed", price: 60, image: "products/266.jpg" },
  { id: 267, category: "wellness-product", name: "வெள்ளரி விதை Velari / Cucumber Seed", price: 126, image: "products/267.jpg" },
  { id: 268, category: "wellness-product", name: "பாதாம் பிசின் Badham Pisin", price: 72, image: "products/268.jpg" },
  { id: 269, category: "wellness-product", name: "வாதுமைக்கொட்டை / வால்நட் Walnut", price: 330, image: "products/269.jpg" },
  { id: 270, category: "wellness-product", name: "உடல் எடை குறைக்கும் பானம் Fat Burner Drink", price: 700, image: "products/270.jpg" },
  { id: 271, category: "wellness-product", name: "பஞ்சகவ்ய மல்டி ஸ்பெஷல் திரவம் Panchakavya Multi Special Liquid", price: 132, image: "products/271.jpg" },
  { id: 272, category: "wellness-product", name: "முளைகட்டிய நாட்டு கேழ்வரகு Mulaikattiya Naattu Kelvaragu", price: 90, image: "products/272.jpg" }
];

// IN-MEMORY USER CART CONTROLLER STORAGE
let activeCart = {};

// INITIAL STATE ATTACHMENT
document.addEventListener("DOMContentLoaded", () => {
    renderShopShelfItems("all");
    syncCartCountersAndUI();
});

// MULTI-VIEW NAVIGATION CONTROLLER (SYNCHRONIZES BOTH UPPER AND LOWER TABS)
function switchPage(targetPageKey) {
    const activeClass = "active";
    
    // Switch Active View Panel
    const panels = document.querySelectorAll(".page-view");
    panels.forEach(panel => {
        if (panel.id === `page-${targetPageKey}`) {
            panel.style.display = "block";
            setTimeout(() => { panel.classList.add(activeClass); }, 20);
        } else {
            panel.classList.remove(activeClass);
            panel.style.display = "none";
        }
    });

    // Match Bottom Footer Navigation Selected Highlights
    const bottomTabs = document.querySelectorAll(".nav-tab-item");
    bottomTabs.forEach(tab => tab.classList.remove(activeClass));
    const targetBottomTab = document.getElementById(`tab-${targetPageKey}`);
    if (targetBottomTab) targetBottomTab.classList.add(activeClass);

    // Match Top Header Mock Navigation Selected Highlights
    const topTabs = document.querySelectorAll(".mock-nav-btn");
    topTabs.forEach(tab => tab.classList.remove(activeClass));
    const targetTopTab = document.getElementById(`mock-tab-${targetPageKey}`);
    if (targetTopTab) targetTopTab.classList.add(activeClass);

    if (targetPageKey === "cart") {
        syncCartCountersAndUI();
    }
}

// HOME GRID EXPLORE REDIRECT TRIGGER BRIDGE
function triggerDirectCategoryFilter(categoryKey) {
    switchPage("shop");
    const chipNode = document.getElementById(`chip-${categoryKey}`);
    if (chipNode) {
        filterCategory(categoryKey, chipNode);
    }
}

// ALIGNED SHELF RENDER SYSTEM COMPILER
function renderShopShelfItems(categoryKey) {
    const targetShelf = document.getElementById("product-shelf-target");
    if (!targetShelf) return;

    let processingSet = [];
    if (categoryKey === "all") {
        processingSet = SEED_PRODUCT_DATA.slice(0, 10);
    } else {
        processingSet = SEED_PRODUCT_DATA.filter(p => p.category === categoryKey);
    }

    const headingLabels = {
        "all": "Sample Products",
        "traditional-rice": "Traditional Rice Variants",
        "millet-and-flour": "Traditional millet and flour variety",
        "pickle-and-side-dish": "Homemade pickle and sidedish",
        "snacks": "Native Wholesome Snacks",
        "self-care-product": "Herbal selfcare products",
        "kitchen-spices-sweetener-and-oil": "Organic kitchen products "
    };

    document.getElementById("shelf-title").textContent = headingLabels[categoryKey] || "Organic Inventory";
    document.getElementById("shelf-count").textContent = `${processingSet.length} Product(s)`;

    if (processingSet.length === 0) {
        targetShelf.innerHTML = `
            <div style="width:100%; text-align:center; padding:30px; color:var(--text-muted); font-size:0.8rem;">
                <i class="fa-solid fa-boxes-stacked" style="font-size:1.8rem; margin-bottom:6px; color:var(--border-light);"></i>
                <p>New batch arrivals in progress for this filter!</p>
            </div>`;
        return;
    }

    // Dynamic output generation utilizing the premium matte nature card layouts
    targetShelf.innerHTML = processingSet.map(prod => `
        <div class="product-card-unit">
            <div>
                <div class="product-media-slot">
                    <div class="card-organic-badge">Organic</div>
                    <button class="card-wishlist-heart-btn" onclick="event.stopPropagation();"><i class="fa-regular fa-heart"></i></button>
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400';">
                </div>
                
                <div class="product-identity-title">${prod.name}</div>
                
                <div class="product-nature-tagline">
                    <i class="fa-solid fa-leaf"></i> 100% Natural
                </div>
            </div>
            
            <div>
                <div class="product-cost-tag">₹${prod.price}</div>
                <button class="add-bag-sm-btn" onclick="injectItemToCart(${prod.id})">
                    <i class="fa-solid fa-cart-shopping"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// HORIZONTAL CHIP SELECTION HANDLER
function filterCategory(categoryKey, interactiveDomNode) {
    const activeCircleClass = "active";
    const allCircles = document.querySelectorAll(".category-circle-item");
    allCircles.forEach(circle => circle.classList.remove(activeCircleClass));
    
    interactiveDomNode.classList.add(activeCircleClass);
    renderShopShelfItems(categoryKey);
}

// CART INLINE MUTATION PIPELINES
function injectItemToCart(itemId) {
    if (activeCart[itemId]) {
        activeCart[itemId].qty += 1;
    } else {
        const itemRecord = SEED_PRODUCT_DATA.find(p => p.id === itemId);
        if (itemRecord) {
            activeCart[itemId] = { ...itemRecord, qty: 1 };
        }
    }
    syncCartCountersAndUI();
}

function adjustCartRowValue(itemId, relativeDelta) {
    if (!activeCart[itemId]) return;
    activeCart[itemId].qty += relativeDelta;
    if (activeCart[itemId].qty <= 0) {
        delete activeCart[itemId];
    }
    syncCartCountersAndUI();
}

// VALUE MONITOR SYNC MECHANISM
function syncCartCountersAndUI() {
    const globalBadgeNode = document.getElementById("global-badge");
    const globalHeaderBadgeNode = document.getElementById("global-header-badge");
    const emptyStateFallbackNode = document.getElementById("cart-empty-state");
    const operationalContainerNode = document.getElementById("cart-active-container");
    const dynamicListOutputTarget = document.getElementById("cart-items-injector");

    let itemsCountTotal = 0;
    let baseCostTotal = 0;
    let computedListHtml = "";

    Object.keys(activeCart).forEach(id => {
        const lineItem = activeCart[id];
        itemsCountTotal += lineItem.qty;
        baseCostTotal += (lineItem.price * lineItem.qty);

        computedListHtml += `
            <div class="cart-item-row-unit">
                <div class="cart-item-info-meta">
                    <h4>${lineItem.name}</h4>
                    <p>₹${lineItem.price} × ${lineItem.qty}</p>
                </div>
                <div class="qty-control-capsule">
                    <button class="qty-step-btn" onclick="adjustCartRowValue(${lineItem.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                    <span style="font-size:0.8rem; font-weight:800;">${lineItem.qty}</span>
                    <button class="qty-step-btn" onclick="adjustCartRowValue(${lineItem.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `;
    });

    if (itemsCountTotal > 0) {
        globalBadgeNode.classList.remove("hidden");
        globalHeaderBadgeNode.classList.remove("hidden");
        globalBadgeNode.textContent = itemsCountTotal;
        globalHeaderBadgeNode.textContent = itemsCountTotal;
        emptyStateFallbackNode.classList.add("hidden");
        operationalContainerNode.classList.remove("hidden");
        dynamicListOutputTarget.innerHTML = computedListHtml;
        updateSummaryCalculations();
    } else {
        globalBadgeNode.classList.add("hidden");
        globalHeaderBadgeNode.classList.add("hidden");
        emptyStateFallbackNode.classList.remove("hidden");
        operationalContainerNode.classList.add("hidden");
        document.getElementById("form-panel-wrapper").classList.add("hidden");
        document.getElementById("checkout-action-btn").classList.remove("hidden");
    }
}

function openCheckoutFormPanel() {
    document.getElementById("checkout-action-btn").classList.add("hidden");
    const targetPanel = document.getElementById("form-panel-wrapper");
    targetPanel.classList.remove("hidden");
    targetPanel.scrollIntoView({ behavior: "smooth" });
}

function updateSummaryCalculations() {
    let rawItemsTotal = 0;
    Object.keys(activeCart).forEach(id => {
        rawItemsTotal += (activeCart[id].price * activeCart[id].qty);
    });

    const paymentOptions = document.getElementsByName("payment-mode");
    let chosenPaymentType = "COD";
    for (let opt of paymentOptions) {
        if (opt.checked) { chosenPaymentType = opt.value; break; }
    }

    const applicableDeliveryFee = (chosenPaymentType === "COD") ? 60 : 0;
    const computedInvoiceGrandTotal = rawItemsTotal + applicableDeliveryFee;

    document.getElementById("lbl-subtotal").textContent = `₹${rawItemsTotal}`;
    const deliveryRowElement = document.getElementById("lbl-delivery-row");
    if (applicableDeliveryFee > 0) {
        deliveryRowElement.style.display = "flex";
        document.getElementById("lbl-delivery").textContent = `₹${applicableDeliveryFee}`;
    } else {
        deliveryRowElement.style.display = "none";
    }
    document.getElementById("lbl-grandtotal").textContent = `₹${computedInvoiceGrandTotal}`;
}

// DATA EXPORT AND DISPATCH ARCHITECTURE
function handleFinalOrderDispatch(formSubmitInstance) {
    formSubmitInstance.preventDefault();

    const nameVal = document.getElementById("cust-name").value.trim();
    const phoneVal = document.getElementById("cust-phone").value.trim();
    const addressVal = document.getElementById("cust-address").value.trim();
    
    const paymentOptions = document.getElementsByName("payment-mode");
    let activePaymentType = "COD";
    for (let opt of paymentOptions) {
        if (opt.checked) { activePaymentType = opt.value; break; }
    }

    let calculationSubtotal = 0;
    let inventoryMessageStringBlock = "";

    Object.keys(activeCart).forEach(id => {
        const productRowItem = activeCart[id];
        const evaluatedLineCost = productRowItem.price * productRowItem.qty;
        calculationSubtotal += evaluatedLineCost;
        inventoryMessageStringBlock += `• ${productRowItem.name}\n  [Qty: ${productRowItem.qty} × ₹${productRowItem.price} = ₹${evaluatedLineCost}]\n`;
    });

    const codSurchargeFee = (activePaymentType === "COD") ? 60 : 0;
    const finalInvoiceTotalCost = calculationSubtotal + codSurchargeFee;

    let textInvoiceOutput = `*NEW ORDER SUBMISSION - THAAIMAN*\n`;
    textInvoiceOutput += `=========================\n\n`;
    textInvoiceOutput += `*CUSTOMER PROFILE:*\n`;
    textInvoiceOutput += `👤 Name: ${nameVal}\n`;
    textInvoiceOutput += `📞 Contact: ${phoneVal}\n`;
    textInvoiceOutput += `📍 Address: ${addressVal}\n\n`;
    textInvoiceOutput += `*ORDER DETAILS:*\n`;
    textInvoiceOutput += inventoryMessageStringBlock;
    textInvoiceOutput += `\n-------------------------\n`;
    textInvoiceOutput += `🛒 Cart Subtotal: ₹${calculationSubtotal}\n`;
    textInvoiceOutput += `🚚 Delivery Surcharge: ₹${codSurchargeFee}\n`;
    textInvoiceOutput += `💰 *Grand Total Payable: ₹${finalInvoiceTotalCost}*\n`;
    textInvoiceOutput += `-------------------------\n`;
    textInvoiceOutput += `Payment Mode: *${activePaymentType === "COD" ? "Cash on Delivery (₹60 Added)" : "Online Payment (Free Delivery)"}*\n\n`;
    textInvoiceOutput += `Please check and confirm processing slots. Thank you!`;

    document.getElementById("pop-delivery").textContent = `₹${codSurchargeFee}`;
    document.getElementById("pop-total").textContent = `₹${finalInvoiceTotalCost}`;

    const successOverlayNode = document.getElementById("order-success-screen");
    successOverlayNode.classList.remove("hidden");

    setTimeout(() => {
        const encodedEndpointURI = `https://api.whatsapp.com/send?phone=${CORE_WHATSAPP_PHONE}&text=${encodeURIComponent(textInvoiceOutput)}`;
        window.open(encodedEndpointURI, "_blank");
        
        activeCart = {};
        document.getElementById("app-checkout-form").reset();
        successOverlayNode.classList.add("hidden");
        switchPage("home");
    }, 2600);
}


/* ==========================================================================
   ADDED APPENDICES: NON-DESTRUCTIVE EXTENSION FOR FUNCTIONAL SEARCH BAR
   ========================================================================== */

// 1. Maintain track of the currently selected filter keyword category
let currentActiveCategory = "all";

// 2. Intercept category actions to save state and clear input text upon changing categories
const originalFilterCategory = filterCategory;
filterCategory = function(categoryKey, interactiveDomNode) {
    currentActiveCategory = categoryKey;
    const searchFieldNode = document.getElementById("shop-search-input");
    if (searchFieldNode) {
        searchFieldNode.value = "";
    }
    originalFilterCategory(categoryKey, interactiveDomNode);
};

const originalTriggerCategory = triggerDirectCategoryFilter;
triggerDirectCategoryFilter = function(categoryKey) {
    currentActiveCategory = categoryKey;
    const searchFieldNode = document.getElementById("shop-search-input");
    if (searchFieldNode) {
        searchFieldNode.value = "";
    }
    originalTriggerCategory(categoryKey);
};

// 3. High-efficiency search query evaluator function
function handleSearchFilter() {
    const searchFieldNode = document.getElementById("shop-search-input");
    if (!searchFieldNode) return;
    
    const query = searchFieldNode.value.toLowerCase().trim();
    const targetShelf = document.getElementById("product-shelf-target");
    if (!targetShelf) return;

    // Filter baseline dataset matching current category
    let dataset = [];
    if (currentActiveCategory === "all") {
        // Look through whole set if on "all" slice vs only first 10 items
        dataset = query ? [...SEED_PRODUCT_DATA] : SEED_PRODUCT_DATA.slice(0, 10);
    } else {
        dataset = SEED_PRODUCT_DATA.filter(p => p.category === currentActiveCategory);
    }

    // Apply secondary text matching parameters
    if (query) {
        dataset = dataset.filter(p => p.name.toLowerCase().includes(query));
    }

    // Update product item calculation metadata indicators on view
    const countNode = document.getElementById("shelf-count");
    if (countNode) {
        countNode.textContent = `${dataset.length} Product(s)`;
    }

    const titleNode = document.getElementById("shelf-title");
    if (titleNode && query) {
        titleNode.textContent = `Search Results for "${searchFieldNode.value.trim()}"`;
    } else if (titleNode) {
        const headings = {
            "all": "Sample Products",
            "traditional-rice": "Traditional Rice Variants",
            "millet-and-flour": "Traditional millet and flour variety",
            "pickle-and-side-dish": "Homemade pickle and sidedish",
            "snacks": "Native Wholesome Snacks",
            "self-care-product": "Herbal selfcare products",
            "kitchen-spices-sweetener-and-oil": "Organic kitchen products "
        };
        titleNode.textContent = headings[currentActiveCategory] || "Organic Inventory";
    }

    // Empty template rendering fallback
    if (dataset.length === 0) {
        targetShelf.innerHTML = `
            <div style="width:100%; text-align:center; padding:30px; color:var(--text-muted); font-size:0.8rem;">
                <i class="fa-solid fa-magnifying-glass" style="font-size:1.8rem; margin-bottom:6px; color:var(--border-light);"></i>
                <p>No products match your search keyword!</p>
            </div>`;
        return;
    }

    // Map template generation loop mirroring your exact card markup layout structure
    targetShelf.innerHTML = dataset.map(prod => `
        <div class="product-card-unit">
            <div>
                <div class="product-media-slot">
                    <div class="card-organic-badge">Organic</div>
                    <button class="card-wishlist-heart-btn" onclick="event.stopPropagation();"><i class="fa-regular fa-heart"></i></button>
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400';">
                </div>
                
                <div class="product-identity-title">${prod.name}</div>
                
                <div class="product-nature-tagline">
                    <i class="fa-solid fa-leaf"></i> 100% Natural
                </div>
            </div>
            
            <div>
                <div class="product-cost-tag">₹${prod.price}</div>
                <button class="add-bag-sm-btn" onclick="injectItemToCart(${prod.id})">
                    <i class="fa-solid fa-cart-shopping"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}