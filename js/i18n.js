/* ==========================================================
   GLIMPSE SALON — English / Hindi language support
   ----------------------------------------------------------
   How it works
   - English text lives in the HTML itself.
   - Any element with data-i18n="key" gets the Hindi text
     from HI[key] when Hindi is chosen, and its original
     English back when English is chosen.
   - data-i18n-attr="placeholder:key;aria-label:key2"
     translates attributes the same way.
   - STRINGS holds text that only exists in JavaScript
     (validation errors, thank-you message, game text).
   - The choice is saved in localStorage, so it stays the
     same on every page.
   To add a translation: add data-i18n="my.key" in the HTML
   and "my.key": "हिंदी पाठ" below.
   ========================================================== */

const HI = {
  /* Page titles */
  "meta.title": "Glimpse Salon by Shailja | बालों की कला, झाँसी",
  "meta.blogTitle": "The Glimpse Journal: बालों की देखभाल, ट्रेंड और ब्राइडल हेयर | Glimpse Salon, झाँसी",
  "meta.gameTitle": "Find Your Style: हेयरस्टाइल मिनी-गेम | Glimpse Salon, झाँसी",

  /* Navigation and shared UI */
  "ui.skip": "सीधे मुख्य सामग्री पर जाएँ",
  "nav.label": "मुख्य मेन्यू",
  "nav.home": "Glimpse होम",
  "nav.langLabel": "भाषा",
  "nav.about": "हमारे बारे में",
  "nav.services": "सेवाएँ",
  "nav.packages": "पैकेज",
  "nav.gallery": "गैलरी",
  "nav.blog": "ब्लॉग",
  "nav.contact": "संपर्क",
  "nav.weddings": "शादी",
  "nav.game": "स्टाइल गेम",
  "nav.book": "बुक करें",
  "cta.book": "अपॉइंटमेंट बुक करें",
  "cta.bookYour": "अपना अपॉइंटमेंट बुक करें",
  "cta.request": "अपॉइंटमेंट का अनुरोध करें",

  /* Hero */
  "hero.roledesc": "फ़ोटो स्लाइडशो",
  "hero.alt1": "चमकदार भूरे बालों वाली महिला, जो हल्के से अपने बाल पकड़े हुए है",
  "hero.alt2": "हवा में लहराते लंबे सुनहरे बालों वाली महिला",
  "hero.alt3": "पारंपरिक परिधान, बालों में फूल और टियारा पहने भारतीय दुल्हन",
  "hero.city": "झाँसी",
  "hero.title": "बालों की<br>कला।",
  "hero.sub": "ख़ूबसूरती की शुरुआत ख़ुद को व्यक्त करने से होती है।",
  "hero.explore": "सेवाएँ देखें",
  "hero.dotsLabel": "हीरो फ़ोटो चुनें",
  "hero.look1": "ब्रुनेट",
  "hero.look2": "ब्लॉन्ड",
  "hero.look3": "ब्राइडल",

  /* About */
  "about.eyebrow": "हमारे बारे में",
  "about.title": "ख़ूबसूरती<br><em>अपनी होती है।</em>",
  "about.lead": "हर चेहरा, हर बालों की बनावट और हर मूड को कुछ अलग चाहिए। अच्छा हेयर वर्क ध्यान से सुनने से शुरू होता है।",
  "about.body": "Glimpse Salon by Shailja झाँसी का एक शांत, सुकून भरा हेयर स्टूडियो है, जहाँ बालों को जल्दबाज़ी का काम नहीं, आपकी पहचान का हिस्सा माना जाता है। कोई आइडिया, कोई फ़ोटो या बस एक एहसास लेकर आइए, और अपने सबसे आत्मविश्वासी रूप में लौटिए।",
  "about.link": "हमारी सेवाएँ देखें",
  "about.stamp": "झाँसी &middot; हेयर स्टूडियो",

  /* Offer */
  "offer.badge": "सीज़नल स्पेशल",
  "offer.title": "आपके बालों के लिए<br>थोड़ा और प्यार।",
  "offer.text": "इस सीज़न अपने बालों को कुछ ख़ास दीजिए। इस सीज़न के ऑफ़र के बारे में सैलून में या WhatsApp पर पूछें।",

  /* Services */
  "svc.eyebrow": "सेवाएँ",
  "svc.title": "ज़िंदगी के<br><em>हर पल के लिए।</em>",
  "svc.note": "कटिंग, कलर, स्टाइलिंग और देखभाल, सब एक ही जगह।",
  "svc.haircut.title": "हेयरकट",
  "svc.haircut.desc": "ऐसे कट जो आपके चेहरे, बालों और आपकी रोज़ की ज़िंदगी पर जँचें।",
  "svc.haircut.one": "हेयरकट",
  "svc.colour.title": "हेयर कलर",
  "svc.colour.desc": "हल्के, नैचुरल शेड्स से लेकर गहरे, खिले हुए रंगों तक।",
  "svc.colour.one": "हेयर कलर",
  "svc.styling.title": "हेयर स्टाइलिंग",
  "svc.styling.desc": "ख़ास मौक़ों के लिए जूड़े, सॉफ़्ट वेव्स और सुंदर फ़िनिश।",
  "svc.styling.one": "हेयर स्टाइलिंग",
  "svc.treatment.title": "हेयर ट्रीटमेंट",
  "svc.treatment.desc": "बालों की कोमलता, चमक और सेहत के लिए देखभाल।",
  "svc.treatment.one": "हेयर ट्रीटमेंट",
  "svc.cta": "सेवा बुक करें",

  /* Packages */
  "pkg.eyebrow": "सिग्नेचर पैकेज",
  "pkg.title": "आपकी देखभाल के<br><em>तीन तरीक़े।</em>",
  "pkg.note": "सोच-समझकर बनाए गए पैकेज, हर एक की साफ़ क़ीमत।",
  "pkg.signature.title": "द सिग्नेचर एक्सपीरियंस",
  "pkg.signature.desc": "पूरा रिफ़्रेश: हेयरकट, वॉश और स्टाइलिंग, एक आरामदायक विज़िट में।",
  "pkg.revival.title": "द हेयर रिवाइवल",
  "pkg.revival.desc": "हेयर स्पा, ट्रीटमेंट और स्टाइलिंग का धीमा, सुकून भरा सेशन, थके हुए बालों के लिए।",
  "pkg.wedding.title": "द वेडिंग एक्सपीरियंस",
  "pkg.wedding.desc": "ज़िंदगी के सबसे ख़ास दिनों के लिए ब्राइडल स्टाइलिंग और दूल्हे की ग्रूमिंग।",
  "pkg.item.haircut": "हेयरकट",
  "pkg.item.wash": "वॉश",
  "pkg.item.styling": "स्टाइलिंग",
  "pkg.item.spa": "हेयर स्पा",
  "pkg.item.treatment": "ट्रीटमेंट",
  "pkg.item.bridal": "ब्राइडल स्टाइलिंग",
  "pkg.item.groom": "दूल्हे की ग्रूमिंग",
  "pkg.from": "पैकेज क़ीमत",
  "pkg.request": "यह पैकेज चुनें",

  /* Wedding */
  "wed.eyebrow": "द वेडिंग एडिट",
  "wed.title": "एक सुंदर शुरुआत, <em>साथ-साथ।</em>",
  "wed.lead": "शादी का मौसम दो लोगों का एक ही दिन के लिए तैयार होना है।",
  "wed.body": "ऐसी ब्राइडल स्टाइलिंग जो आपके सबसे ख़ास दिन पर आप जैसी लगे। दूल्हे के लिए साफ़-सुथरी, शानदार ग्रूमिंग। और साथ-साथ तैयार होने का ख़याल, ताकि तस्वीरें एक-दूसरे से मेल खाएँ।",
  "wed.note": "दुल्हन और दूल्हे का अपॉइंटमेंट साथ में बुक करें, हम दोनों लुक एक साथ प्लान करेंगे।",
  "wed.cta": "अपना वेडिंग लुक प्लान करें",
  "wed.bride": "दुल्हन",
  "wed.groom": "दूल्हा",

  /* Gallery */
  "gal.eyebrow": "गैलरी",
  "gal.title": "मूड की <em>एक झलक।</em>",
  "gal.note": "प्रेरणा के लिए स्टॉक तस्वीरों का संग्रह, हमारे सैलून का काम नहीं। Glimpse के असली लुक देखने के लिए Instagram पर फ़ॉलो करें।",
  "gal.cta": "Instagram पर हमारा काम देखें",

  /* Play & Explore */
  "exp.eyebrow": "खेलें और जानें",
  "exp.title": "थोड़ा <em>मज़ा।</em>",
  "exp.gameKicker": "मिनी-गेम &middot; 3 मिनट",
  "exp.gameTitle": "Find Your Style",
  "exp.gameText": "हेयरस्टाइल को सही मौक़े से मिलाएँ, मेमोरी कार्ड पलटें और स्टाइल रिवॉर्ड अनलॉक करें।",
  "exp.play": "अभी खेलें",
  "exp.blogKicker": "The Glimpse Journal",
  "exp.blogTitle": "बालों से जुड़ी बातें, जल्द आ रही हैं",
  "exp.blogText": "बालों की देखभाल के टिप्स, ट्रेंड और ब्राइडल आइडियाज़ जल्द आ रहे हैं।",
  "exp.visit": "ब्लॉग देखें",

  /* Booking form */
  "book.eyebrow": "अपॉइंटमेंट",
  "book.title": "आपकी कुर्सी<br><em>आपका इंतज़ार कर रही है।</em>",
  "book.intro": "एक पैकेज चुनें, या जितनी चाहें उतनी सेवाएँ चुनें। अपनी पसंद की तारीख़, समय और स्टाइलिस्ट के लिए कोई बात बताएँ।",
  "book.demo": "यहाँ अपना अनुरोध भेजें, फिर एक टैप में उसे WhatsApp पर हमें भेजें। हम आपका समय पक्का करके जवाब देंगे।",
  "form.name": "आपका नाम",
  "form.phone": "फ़ोन नंबर",
  "form.phonePh": "जैसे 98765 43210",
  "form.phoneHint": "10 अंकों का भारतीय मोबाइल नंबर। +91 लगाना ज़रूरी नहीं।",
  "form.date": "पसंद की तारीख़",
  "form.time": "पसंद का समय",
  "form.optional": "(ज़रूरी नहीं)",
  "form.message": "कोई और संदेश",
  "form.messagePh": "स्टाइलिस्ट को कुछ बताना हो तो यहाँ लिखें",
  "form.submit": "अनुरोध भेजें",
  "form.fineprint": "आपकी जानकारी सिर्फ़ WhatsApp संदेश तैयार करने में इस्तेमाल होती है। इस वेबसाइट पर कुछ भी सेव नहीं होता।",
  "thanks.eyebrow": "धन्यवाद",
  "thanks.whatsapp": "WhatsApp पर भेजें",
  "thanks.again": "एक और अनुरोध करें",

  /* Footer */
  "footer.eyebrow": "झाँसी में हमसे मिलें",
  "footer.title": "अपनी झलक के लिए<br><em>तैयार?</em>",
  "footer.whatsapp": "WhatsApp",
  "footer.address": "पता",
  "footer.directions": "रास्ता देखें",
  "footer.call": "कॉल करें",
  "footer.hours": "समय",
  "footer.hoursValue": "अपॉइंटमेंट के अनुसार",
  "footer.hoursNote": "समय चुनने के लिए कॉल या WhatsApp करें।",
  "footer.follow": "फ़ॉलो करें",
  "footer.navLabel": "फ़ुटर मेन्यू",

  /* Easy Access */
  "ea.title": "आसान पहुँच",
  "ea.close": "आसान पहुँच बंद करें",
  "ea.largeText": "बड़े अक्षर",
  "ea.contrast": "ज़्यादा कॉन्ट्रास्ट",
  "ea.largeButtons": "बड़े बटन",
  "ea.howTo": "अपॉइंटमेंट कैसे बुक करें",
  "ea.step1": "कोई भी <strong>अपॉइंटमेंट बुक करें</strong> बटन दबाएँ।",
  "ea.step2": "अपना नाम और फ़ोन नंबर लिखें।",
  "ea.step3": "अपनी सुविधा की तारीख़ और समय चुनें।",
  "ea.step4": "एक पैकेज चुनें, या एक या ज़्यादा सेवाओं पर टिक करें।",
  "ea.step5": "<strong>अनुरोध भेजें</strong> दबाएँ, फिर <strong>WhatsApp पर भेजें</strong> दबाएँ।",
  "ea.reset": "सेटिंग रीसेट करें",

  /* Blog */
  "blog.crumbLabel": "आप यहाँ हैं",
  "blog.home": "होम",
  "blog.eyebrow": "The Glimpse Journal",
  "blog.title": "बालों की बातें,<br><em>जल्द आ रही हैं।</em>",
  "blog.lead": "झाँसी के लिए बालों की देखभाल, स्टाइलिंग और शादी के लुक पर आसान और सच्ची गाइड। हमारे पहले लेख जल्द आ रहे हैं।",
  "blog.badge": "पहले लेखों की तैयारी चल रही है",
  "blog.topics": "विषय के अनुसार देखें",
  "blog.soon": "जल्द आ रहा है",
  "blog.cat.care": "बालों की देखभाल के टिप्स",
  "blog.cat.trends": "हेयरस्टाइल ट्रेंड",
  "blog.cat.bridal": "ब्राइडल हेयर आइडियाज़",
  "blog.cat.treatments": "हेयर ट्रीटमेंट",
  "blog.cat.colour": "हेयर कलर गाइड",
  "blog.card.care.text": "स्वस्थ बालों के लिए रोज़ की आसान आदतें।",
  "blog.card.trends.text": "इस सीज़न लोग कौन से कट और स्टाइल पसंद कर रहे हैं।",
  "blog.card.bridal.text": "दुल्हन, दूल्हे और पूरे परिवार के लिए आइडियाज़।",
  "blog.card.treatments.text": "स्पा और रिपेयर ट्रीटमेंट क्या होते हैं, और किसके लिए सही हैं।",
  "blog.card.colour.text": "सही शेड चुनना, कलर की देखभाल और बदलाव की योजना।",
  "blog.noteTitle": "बालों से जुड़ा कोई सवाल है?",
  "blog.noteText": "हमारे लेख उन सवालों के जवाब देंगे जो मेहमान हमसे सबसे ज़्यादा पूछते हैं। तब तक, अपॉइंटमेंट बुक करें और सीधे हमसे पूछें।",

  /* Reviews & Feedback page + new home/nav text */
  "meta.fbTitle": "रिव्यू | Glimpse Salon by Shailja, झाँसी",
  "nav.reviews": "रिव्यू",
  "footer.tagline": "झाँसी का हेयर स्टूडियो &middot; कटिंग, कलर, स्टाइलिंग, ट्रीटमेंट और शादी",
  "footer.waUs": "WhatsApp करें",
  "exp.revKicker": "रिव्यू",
  "exp.revTitle": "आपके शब्द, आपके अंदाज़ में",
  "exp.revText": "कुछ सच्ची पंक्तियों में बताइए कि आपकी विज़िट कैसी लगी।",
  "exp.revGo": "फ़ीडबैक दें",
  "game.intro": "दो छोटे राउंड, जीतने के लिए 220 पॉइंट और अनलॉक करने के लिए तीन स्टाइल रिवॉर्ड। कोई साइन-अप नहीं।",
  "blog.topicLabel": "विषय",
  "blog.post.care1": "हर हफ़्ते की आसान हेयर-केयर रूटीन",
  "blog.post.care2": "झाँसी की गर्मी में बालों की हिफ़ाज़त",
  "blog.post.trends1": "व्यस्त हफ़्तों के लिए कम मेहनत वाले कट",
  "blog.post.trends2": "सॉफ़्ट लेयर्स और कर्टन बैंग्स: किस पर जँचते हैं",
  "blog.post.bridal1": "अपने ब्राइडल हेयर ट्रायल की तैयारी",
  "blog.post.bridal2": "हर रस्म के लिए गजरा, जूड़ा और चोटी",
  "blog.post.treat1": "हेयर स्पा या डीप कंडीशनिंग: क्या फ़र्क़ है?",
  "blog.post.treat2": "हेयर ट्रीटमेंट कितनी बार करवाना चाहिए?",
  "blog.post.colour1": "भारतीय स्किन टोन पर जँचने वाला शेड कैसे चुनें",
  "blog.post.colour2": "सैलून कलर को लंबे समय तक कैसे बनाए रखें",
  "fb.eyebrow": "रिव्यू",
  "fb.title": "आपका अनुभव,<br><em>आपके शब्द।</em>",
  "fb.sub": "हर विज़िट की एक कहानी होती है। हम आपकी कहानी सुनना चाहेंगे।",
  "fb.shareCta": "अपना अनुभव बताएँ",
  "fb.readCta": "रिव्यू कैसे दिखेंगे",
  "fb.revEyebrow": "मेहमानों के रिव्यू",
  "fb.revTitle": "असली शब्द,<br><em>जल्द ही।</em>",
  "fb.sampleNote": "सिर्फ़ सैंपल लेआउट। इस पेज पर कोई भी नाम, रेटिंग या टिप्पणी असली ग्राहकों की नहीं है।",
  "fb.shareEyebrow": "अपना अनुभव बताएँ",
  "fb.shareTitle": "हमें बताइए<br><em>कैसा लगा।</em>",
  "fb.shareText": "आपकी कुछ सच्ची पंक्तियाँ हमें हर मेहमान का और बेहतर ख़याल रखने में मदद करती हैं।",
  "fb.rating": "आपकी रेटिंग",
  "fb.star1": "1 स्टार",
  "fb.star2": "2 स्टार",
  "fb.star3": "3 स्टार",
  "fb.star4": "4 स्टार",
  "fb.star5": "5 स्टार",
  "fb.service": "कौन सी सेवा ली",
  "fb.choose": "सेवा चुनें",
  "fb.svcOther": "कुछ और",
  "fb.text": "आपका फ़ीडबैक",
  "fb.textPh": "आपको क्या अच्छा लगा? क्या और बेहतर हो सकता है?",
  "fb.textHint": "कम से कम 10 अक्षर।",
  "fb.email": "ईमेल पता",
  "fb.submit": "फ़ीडबैक भेजें",
  "fb.fineprint": "इस वेबसाइट में अभी सर्वर नहीं है, इसलिए फ़ीडबैक सिर्फ़ यहीं आपको दिखाया जाता है, सेव या प्रकाशित नहीं होता।",
  "fb.localNote": "<strong>कृपया ध्यान दें:</strong> आपका फ़ीडबैक सिर्फ़ इसी ब्राउज़र टैब में रहता है। रिव्यू सेव और प्रकाशित करने के लिए वेबसाइट बैकएंड चाहिए, जो इस वर्ज़न में अभी नहीं है।",
  "fb.again": "एक और लिखें",
  "fb.momentEyebrow": "अब आपकी बारी",
  "fb.momentTitle": "अपने Glimpse पल<br><em>के लिए तैयार?</em>",

  /* Final round */
  "cta.bookNow": "अभी बुक करें",
  "fb.statusText": "हम अपने पहले मेहमानों के रिव्यू इकट्ठा कर रहे हैं। असली रिव्यू यहाँ तभी दिखाए जाएँगे जब मेहमान उन्हें साझा करें और प्रकाशित करने की अनुमति दें। तब तक, नीचे के कार्ड सिर्फ़ यह दिखाते हैं कि रिव्यू कैसा दिखेगा।",
  "fb.layoutBadge": "सैंपल लेआउट, असली रिव्यू नहीं",
  "fb.layoutName": "मेहमान का नाम",
  "fb.layout.haircut": "हेयरकट के बारे में किसी मेहमान के शब्द, उनकी अनुमति से, यहाँ दिखेंगे।",
  "fb.layout.colour": "हेयर कलर के बारे में किसी मेहमान के शब्द, उनकी अनुमति से, यहाँ दिखेंगे।",
  "fb.layout.wedding": "वेडिंग एक्सपीरियंस के बारे में किसी मेहमान के शब्द, उनकी अनुमति से, यहाँ दिखेंगे।",
  "fb.ctaKicker": "हमारे यहाँ आए हैं?",
  "fb.ctaTitle": "अपना अनुभव साझा करने वाले पहले लोगों में शामिल हों",
  "form.modeLegend": "आप क्या बुक करना चाहते हैं?",
  "form.modeServices": "अलग-अलग सेवाएँ",
  "form.modeServicesHint": "एक या ज़्यादा चुनें",
  "form.modePackage": "सिग्नेचर पैकेज",
  "form.modePackageHint": "एक पूरी विज़िट, एक क़ीमत",
  "form.servicesLegend": "अपनी सेवाएँ चुनें",
  "form.packageLegend": "एक पैकेज चुनें",
  "thanks.step1": "अनुरोध तैयार",
  "thanks.step2": "इसे WhatsApp पर भेजें",
  "thanks.step3": "हम आपका समय पक्का करके जवाब देंगे",

  /* Game page */
  "game.eyebrow": "खेलें और जानें",
  "game.title": "अपना <em>स्टाइल खोजें।</em>",
  "game.score": "स्कोर",
  "game.progress": "प्रगति",
  "game.rewardsTitle": "आपके रिवॉर्ड",
  "game.reward50": "स्टाइल स्टार रिवॉर्ड",
  "game.reward100": "Glimpse ग्लो रिवॉर्ड",
  "game.reward200": "प्रीमियम म्यूज़ रिवॉर्ड",
  "game.disclaimer": "गेम रिवॉर्ड मज़े और शेखी बघारने के लिए बैज हैं। इस सीज़न के सैलून ऑफ़र के लिए, अपनी विज़िट पर हमसे पूछें।",
};

/* Text that only exists in JavaScript */
const STRINGS = {
  en: {
    "nav.open": "Open menu",
    "nav.close": "Close menu",
    "theme.toDark": "Switch to dark theme",
    "theme.toLight": "Switch to light theme",
    "ea.toggle": "Easy Access: text size, contrast and booking help",
    "cta.msg1": "Your new look starts here.",
    "cta.msg2": "Let's get you ready!",
    "err.nameEmpty": "Please enter your name.",
    "err.nameShort": "Please enter at least 2 characters.",
    "err.nameChars": "Please use letters only (spaces, dots and hyphens are fine).",
    "err.phoneEmpty": "Please enter your phone number.",
    "err.phoneBad": "Please enter a valid 10-digit Indian mobile number, e.g. 98765 43210.",
    "err.dateEmpty": "Please choose a preferred date.",
    "err.datePast": "Please choose today or a future date.",
    "err.timeEmpty": "Please choose a preferred time.",
    "err.timePast": "That time has already passed today. Please pick a later time.",
    "err.services": "Please choose at least one service.",
    "thanks.title": "Thank you, {name}.",
    "thanks.text": "It's lovely that you'd like to spend a little time on yourself. Your request for {date} at {time} is ready to send, and we hope it becomes a day you feel completely like you.",
    "thanks.demoVerified": "<strong>One last step:</strong> your request hasn't been sent yet. Tap <strong>Send on WhatsApp</strong> to share it with us, or call {phone}, and we'll confirm your slot.",
    "thanks.callUs": "<strong>One last step:</strong> your request hasn\'t been sent yet. Please call us to book your slot.",
    "sum.name": "Name",
    "sum.phone": "Phone",
    "sum.when": "Preferred",
    "sum.package": "Package",
    "sum.services": "Services",
    "sum.message": "Message",
    "sum.demoPrice": "package price",
    "wa.hello": "Hello Glimpse Salon, I'd like to book an appointment.",
    "err.package": "Please choose one package.",
    "err.summary1": "Please check 1 field: {list}.",
    "err.summaryN": "Please check {n} fields: {list}.",
    "music.play": "Play Music",
    "music.pause": "Pause Music",
    "music.playLabel": "Play soft background music",
    "music.pauseLabel": "Pause background music",
    "music.resumeHint": "Tap to continue the music",
    "music.error": "Music couldn't load",
    "fb.errName": "Please enter your name.",
    "fb.errRating": "Please choose a star rating.",
    "fb.errService": "Please choose the service you received.",
    "fb.errText": "Please write at least 10 characters.",
    "fb.errEmail": "Please check your email address, e.g. name@example.com.",
    "fb.thanksTitle": "Thank you, {name}!",
    "fb.thanksText": "Your {stars}-star feedback about {service} truly made our day.",
    "fb.thanksLow": "Thank you for being honest about {service}. Your {stars}-star feedback helps us do better.",
    "fb.ratingOf": "{n} of 5 stars",
    "fb.yourReview": "Your feedback (preview)",
  },
  hi: {
    "nav.open": "मेन्यू खोलें",
    "nav.close": "मेन्यू बंद करें",
    "theme.toDark": "डार्क थीम चालू करें",
    "theme.toLight": "लाइट थीम चालू करें",
    "ea.toggle": "आसान पहुँच: अक्षर का आकार, कॉन्ट्रास्ट और बुकिंग में मदद",
    "cta.msg1": "आपका नया लुक यहीं से शुरू होता है।",
    "cta.msg2": "चलिए, आपको तैयार करते हैं!",
    "err.nameEmpty": "कृपया अपना नाम लिखें।",
    "err.nameShort": "कृपया कम से कम 2 अक्षर लिखें।",
    "err.nameChars": "कृपया सिर्फ़ अक्षर लिखें (स्पेस, बिंदु और हाइफ़न चलेंगे)।",
    "err.phoneEmpty": "कृपया अपना फ़ोन नंबर लिखें।",
    "err.phoneBad": "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर लिखें, जैसे 98765 43210।",
    "err.dateEmpty": "कृपया अपनी पसंद की तारीख़ चुनें।",
    "err.datePast": "कृपया आज की या आगे की कोई तारीख़ चुनें।",
    "err.timeEmpty": "कृपया अपनी पसंद का समय चुनें।",
    "err.timePast": "आज का यह समय निकल चुका है। कृपया बाद का समय चुनें।",
    "err.services": "कृपया कम से कम एक सेवा चुनें।",
    "thanks.title": "धन्यवाद, {name}।",
    "thanks.text": "यह जानकर अच्छा लगा कि आप अपने लिए थोड़ा समय निकालना चाहती/चाहते हैं। {date} को {time} बजे के लिए आपका अनुरोध भेजने के लिए तैयार है। उम्मीद है वह दिन आपके लिए बहुत ख़ास हो।",
    "thanks.demoVerified": "<strong>बस एक क़दम और:</strong> आपका अनुरोध अभी भेजा नहीं गया है। इसे हमें भेजने के लिए <strong>WhatsApp पर भेजें</strong> दबाएँ, या {phone} पर कॉल करें, हम आपका समय पक्का कर देंगे।",
    "thanks.callUs": "<strong>बस एक क़दम और:</strong> आपका अनुरोध अभी भेजा नहीं गया है। अपना समय बुक करने के लिए कृपया हमें कॉल करें।",
    "sum.name": "नाम",
    "sum.phone": "फ़ोन",
    "sum.when": "पसंद का समय",
    "sum.package": "पैकेज",
    "sum.services": "सेवाएँ",
    "sum.message": "संदेश",
    "sum.demoPrice": "पैकेज क़ीमत",
    "wa.hello": "नमस्ते Glimpse Salon, मैं एक अपॉइंटमेंट बुक करना चाहती/चाहता हूँ।",
    "err.package": "कृपया एक पैकेज चुनें।",
    "err.summary1": "कृपया 1 जगह जाँचें: {list}।",
    "err.summaryN": "कृपया {n} जगहें जाँचें: {list}।",
    "music.play": "संगीत चलाएँ",
    "music.pause": "संगीत रोकें",
    "music.playLabel": "हल्का बैकग्राउंड संगीत चलाएँ",
    "music.pauseLabel": "बैकग्राउंड संगीत रोकें",
    "music.resumeHint": "संगीत जारी रखने के लिए टैप करें",
    "music.error": "संगीत लोड नहीं हो सका",
    "fb.errName": "कृपया अपना नाम लिखें।",
    "fb.errRating": "कृपया स्टार रेटिंग चुनें।",
    "fb.errService": "कृपया वह सेवा चुनें जो आपने ली।",
    "fb.errText": "कृपया कम से कम 10 अक्षर लिखें।",
    "fb.errEmail": "कृपया अपना ईमेल पता जाँचें, जैसे name@example.com।",
    "fb.thanksTitle": "धन्यवाद, {name}!",
    "fb.thanksText": "{service} पर आपके {stars}-स्टार फ़ीडबैक ने हमारा दिन बना दिया।",
    "fb.thanksLow": "{service} के बारे में ईमानदारी से बताने के लिए धन्यवाद। आपका {stars}-स्टार फ़ीडबैक हमें बेहतर बनने में मदद करता है।",
    "fb.ratingOf": "5 में से {n} स्टार",
    "fb.yourReview": "आपका फ़ीडबैक (प्रीव्यू)",
  },
};

/* ----------------------------------------------------------
   Engine
---------------------------------------------------------- */
window.GlimpseI18n = (function () {
  const STORE_KEY = "glimpse-lang";
  const original = new Map();   // element -> { html, attrs }
  let lang = "en";
  try { lang = localStorage.getItem(STORE_KEY) === "hi" ? "hi" : "en"; } catch (e) { /* storage blocked */ }

  function remember(el) {
    if (original.has(el)) return original.get(el);
    const rec = { html: el.innerHTML, attrs: {} };
    (el.dataset.i18nAttr || "").split(";").filter(Boolean).forEach((pair) => {
      const name = pair.split(":")[0].trim();
      rec.attrs[name] = el.getAttribute(name);
    });
    original.set(el, rec);
    return rec;
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      const rec = remember(el);
      const hi = HI[el.dataset.i18n];
      el.innerHTML = lang === "hi" && hi ? hi : rec.html;
    });
    scope.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const rec = remember(el);
      el.dataset.i18nAttr.split(";").filter(Boolean).forEach((pair) => {
        const [name, key] = pair.split(":").map((s) => s.trim());
        const hi = HI[key];
        const value = lang === "hi" && hi ? hi : rec.attrs[name];
        if (value !== null && value !== undefined) el.setAttribute(name, value);
      });
    });
    if (!root) {
      document.documentElement.lang = lang === "hi" ? "hi" : "en-IN";
      document.querySelectorAll(".lang-switch__btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      });
    }
  }

  function set(next) {
    lang = next === "hi" ? "hi" : "en";
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    apply();
    document.dispatchEvent(new CustomEvent("glimpse:lang", { detail: { lang } }));
  }

  /* t("err.nameEmpty") or t("thanks.title", { name: "Priya" }) */
  function t(key, vars) {
    const table = STRINGS[lang] || STRINGS.en;
    let s = table[key] !== undefined ? table[key] : (STRINGS.en[key] !== undefined ? STRINGS.en[key] : key);
    if (vars) Object.keys(vars).forEach((k) => { s = s.split(`{${k}}`).join(vars[k]); });
    return s;
  }

  /* Pages can register their own strings (used by the game) */
  function extend(more) {
    ["en", "hi"].forEach((l) => Object.assign(STRINGS[l], (more && more[l]) || {}));
    if (more && more.HI) Object.assign(HI, more.HI);
  }

  return { get lang() { return lang; }, apply, set, t, extend };
})();
