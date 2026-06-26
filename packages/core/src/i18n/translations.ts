/**
 * Internationalization (i18n) module
 * Provides default English translations and translation utilities
 * Supports 47 languages worldwide
 */

import type { Translations, TranslationKey } from '../types/index.js';

/**
 * Default English translations
 */
export const DEFAULT_TRANSLATIONS: Translations = {
  title: 'We value your privacy',
  description:
    'We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
  acceptAll: 'Accept All',
  rejectAll: 'Reject All',
  savePreferences: 'Save Preferences',
  managePreferences: 'Manage Preferences',
  necessary: 'Necessary',
  functional: 'Functional',
  analytics: 'Analytics',
  marketing: 'Marketing',
  social_media: 'Social Media',
  necessary_description:
    'Essential cookies required for the website to function properly. These cannot be disabled.',
  functional_description:
    'Cookies that enhance the functionality and personalization of the website.',
  analytics_description:
    'Cookies used to understand how visitors use the website to help improve it.',
  marketing_description:
    'Cookies used for marketing purposes, including tracking conversions and displaying ads.',
  social_media_description:
    'Cookies used by social media platforms to track your activity and show personalized content.',
  privacyPolicy: 'Privacy Policy',
  poweredBy: 'Powered by universal-cookie-consent',
  cookiePreferences: 'Cookie Preferences',
  readMore: 'Read More',
  close: 'Close',
  allowAll: 'Allow All',
  denyAll: 'Deny All',
  customise: 'Customise',
};

/**
 * Translations for 46 additional languages
 */
export const LANGUAGE_TRANSLATIONS: Record<string, Translations> = {
  // German
  de: {
    title: 'Cookie-Einwilligung',
    description:
      'Wir verwenden Cookies, um Ihr Browsing-Erlebnis zu verbessern, personalisierte Anzeigen oder Inhalte bereitzustellen und unseren Datenverkehr zu analysieren. Wenn Sie auf "Alle akzeptieren" klicken, stimmen Sie unserer Verwendung von Cookies zu.',
    acceptAll: 'Alle akzeptieren',
    rejectAll: 'Alle ablehnen',
    savePreferences: 'Einstellungen speichern',
    managePreferences: 'Einstellungen verwalten',
    necessary: 'Notwendig',
    functional: 'Funktional',
    analytics: 'Analytik',
    marketing: 'Marketing',
    social_media: 'Soziale Medien',
    necessary_description:
      'Wesentliche Cookies, die für die ordnungsgemäße Funktionsfähigkeit der Website erforderlich sind. Diese können nicht deaktiviert werden.',
    functional_description:
      'Cookies, die die Funktionalität und Personalisierung der Website verbessern.',
    analytics_description:
      'Cookies zur Analyse des Besucherverhaltens und zur Verbesserung der Website.',
    marketing_description:
      'Cookies für Marketingzwecke, einschließlich Konversionsverfolgung und Anzeigenplatzierung.',
    social_media_description:
      'Cookies sozialer Medienplattformen zur Verfolgung Ihrer Aktivitäten und zur Anzeige personalisierter Inhalte.',
    privacyPolicy: 'Datenschutzrichtlinie',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie-Einstellungen',
    readMore: 'Mehr erfahren',
    close: 'Schließen',
    allowAll: 'Alle erlauben',
    denyAll: 'Alle ablehnen',
    customise: 'Anpassen',
  },

  // French
  fr: {
    title: 'Consentement des Cookies',
    description:
      'Nous utilisons des cookies pour améliorer votre expérience de navigation, vous servir des publicités ou du contenu personnalisés et analyser notre trafic. En cliquant sur "Accepter tout", vous consentez à notre utilisation de cookies.',
    acceptAll: 'Accepter tout',
    rejectAll: 'Rejeter tout',
    savePreferences: 'Enregistrer les préférences',
    managePreferences: 'Gérer les préférences',
    necessary: 'Nécessaire',
    functional: 'Fonctionnel',
    analytics: 'Analytique',
    marketing: 'Marketing',
    social_media: 'Médias sociaux',
    necessary_description:
      'Cookies essentiels nécessaires au bon fonctionnement du site Web. Ils ne peuvent pas être désactivés.',
    functional_description:
      'Cookies qui améliorent les fonctionnalités et la personnalisation du site Web.',
    analytics_description:
      'Cookies utilisés pour comprendre comment les visiteurs utilisent le site Web et l\'améliorer.',
    marketing_description:
      'Cookies utilisés à des fins marketing, y compris le suivi des conversions et l\'affichage des publicités.',
    social_media_description:
      'Cookies des plateformes de médias sociaux pour suivre votre activité et afficher du contenu personnalisé.',
    privacyPolicy: 'Politique de confidentialité',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Préférences des cookies',
    readMore: 'En savoir plus',
    close: 'Fermer',
    allowAll: 'Tout autoriser',
    denyAll: 'Tout refuser',
    customise: 'Personnaliser',
  },

  // Spanish
  es: {
    title: 'Consentimiento de Cookies',
    description:
      'Utilizamos cookies para mejorar su experiencia de navegación, servirle anuncios o contenido personalizado y analizar nuestro tráfico. Al hacer clic en "Aceptar todo", usted consiente nuestro uso de cookies.',
    acceptAll: 'Aceptar todo',
    rejectAll: 'Rechazar todo',
    savePreferences: 'Guardar preferencias',
    managePreferences: 'Gestionar preferencias',
    necessary: 'Necesario',
    functional: 'Funcional',
    analytics: 'Analítica',
    marketing: 'Marketing',
    social_media: 'Redes sociales',
    necessary_description:
      'Cookies esenciales necesarias para que el sitio web funcione correctamente. No se pueden desactivar.',
    functional_description:
      'Cookies que mejoran la funcionalidad y personalización del sitio web.',
    analytics_description:
      'Cookies utilizadas para comprender cómo utilizan los visitantes el sitio web y ayudar a mejorarlo.',
    marketing_description:
      'Cookies utilizadas para fines de marketing, incluyendo seguimiento de conversiones y visualización de anuncios.',
    social_media_description:
      'Cookies de plataformas de redes sociales para rastrear su actividad y mostrar contenido personalizado.',
    privacyPolicy: 'Política de privacidad',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferencias de cookies',
    readMore: 'Más información',
    close: 'Cerrar',
    allowAll: 'Permitir todo',
    denyAll: 'Rechazar todo',
    customise: 'Personalizar',
  },

  // Italian
  it: {
    title: 'Consenso ai Cookie',
    description:
      'Utilizziamo i cookie per migliorare la tua esperienza di navigazione, fornirti annunci o contenuti personalizzati e analizzare il nostro traffico. Facendo clic su "Accetta tutto", accetti il nostro utilizzo dei cookie.',
    acceptAll: 'Accetta tutto',
    rejectAll: 'Rifiuta tutto',
    savePreferences: 'Salva preferenze',
    managePreferences: 'Gestisci preferenze',
    necessary: 'Necessari',
    functional: 'Funzionali',
    analytics: 'Analitiche',
    marketing: 'Marketing',
    social_media: 'Social Media',
    necessary_description:
      'Cookie essenziali necessari per il corretto funzionamento del sito web. Non possono essere disabilitati.',
    functional_description:
      'Cookie che migliorano la funzionalità e la personalizzazione del sito web.',
    analytics_description:
      'Cookie utilizzati per comprendere come i visitatori utilizzano il sito web e aiutare a migliorarlo.',
    marketing_description:
      'Cookie utilizzati per scopi di marketing, incluso il monitoraggio delle conversioni e la visualizzazione degli annunci.',
    social_media_description:
      'Cookie delle piattaforme di social media per tracciare la tua attività e mostrare contenuti personalizzati.',
    privacyPolicy: 'Informativa sulla privacy',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferenze cookie',
    readMore: 'Leggi di più',
    close: 'Chiudi',
    allowAll: 'Consenti tutto',
    denyAll: 'Nega tutto',
    customise: 'Personalizza',
  },

  // Portuguese (Brazil)
  pt: {
    title: 'Consentimento de Cookies',
    description:
      'Usamos cookies para aprimorar sua experiência de navegação, servir anúncios ou conteúdo personalizado e analisar nosso tráfego. Ao clicar em "Aceitar tudo", você consente nosso uso de cookies.',
    acceptAll: 'Aceitar tudo',
    rejectAll: 'Rejeitar tudo',
    savePreferences: 'Salvar preferências',
    managePreferences: 'Gerenciar preferências',
    necessary: 'Necessário',
    functional: 'Funcional',
    analytics: 'Análise',
    marketing: 'Marketing',
    social_media: 'Mídia social',
    necessary_description:
      'Cookies essenciais necessários para o funcionamento adequado do site. Não podem ser desativados.',
    functional_description:
      'Cookies que melhoram a funcionalidade e personalização do site.',
    analytics_description:
      'Cookies usados para entender como os visitantes usam o site e ajudar a melhorá-lo.',
    marketing_description:
      'Cookies usados para fins de marketing, incluindo rastreamento de conversões e exibição de anúncios.',
    social_media_description:
      'Cookies de plataformas de mídia social para rastrear sua atividade e mostrar conteúdo personalizado.',
    privacyPolicy: 'Política de privacidade',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferências de cookies',
    readMore: 'Saiba mais',
    close: 'Fechar',
    allowAll: 'Permitir tudo',
    denyAll: 'Negar tudo',
    customise: 'Personalizar',
  },

  // Portuguese (Portugal)
  'pt-PT': {
    title: 'Consentimento de Cookies',
    description:
      'Utilizamos cookies para melhorar a sua experiência de navegação, fornecer publicidades ou conteúdo personalizado e analisar o nosso tráfego. Ao clicar em "Aceitar Tudo", você consente o nosso uso de cookies.',
    acceptAll: 'Aceitar Tudo',
    rejectAll: 'Rejeitar Tudo',
    savePreferences: 'Guardar Preferências',
    managePreferences: 'Gerir Preferências',
    necessary: 'Necessários',
    functional: 'Funcionais',
    analytics: 'Análise',
    marketing: 'Marketing',
    social_media: 'Redes Sociais',
    necessary_description:
      'Cookies essenciais necessários para o funcionamento correto do website. Não podem ser desativados.',
    functional_description:
      'Cookies que melhoram a funcionalidade e personalização do website.',
    analytics_description:
      'Cookies utilizados para compreender como os visitantes utilizam o website e ajudar a melhorá-lo.',
    marketing_description:
      'Cookies utilizados para fins de marketing, incluindo rastreamento de conversões e exibição de anúncios.',
    social_media_description:
      'Cookies de plataformas de redes sociais para rastrear a sua atividade e mostrar conteúdo personalizado.',
    privacyPolicy: 'Política de Privacidade',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferências de Cookies',
    readMore: 'Ler Mais',
    close: 'Fechar',
    allowAll: 'Permitir Tudo',
    denyAll: 'Recusar Tudo',
    customise: 'Personalizar',
  },

  // Japanese
  ja: {
    title: 'クッキー同意',
    description:
      'ブラウジング体験を向上させ、パーソナライズされた広告またはコンテンツを提供し、トラフィックを分析するためにクッキーを使用しています。「すべて受け入れる」をクリックすることで、クッキーの使用に同意します。',
    acceptAll: 'すべて受け入れる',
    rejectAll: 'すべて拒否',
    savePreferences: '設定を保存',
    managePreferences: '設定を管理',
    necessary: '必須',
    functional: '機能的',
    analytics: 'アナリティクス',
    marketing: 'マーケティング',
    social_media: 'ソーシャルメディア',
    necessary_description:
      'ウェブサイトが正常に機能するために必要な不可欠なクッキー。これらは無効にできません。',
    functional_description:
      'ウェブサイトの機能とパーソナライズを向上させるクッキー。',
    analytics_description:
      '訪問者がウェブサイトをどのように使用しているかを理解し、改善するために使用されるクッキー。',
    marketing_description:
      'コンバージョン追跡と広告表示を含むマーケティング目的で使用されるクッキー。',
    social_media_description:
      'ソーシャルメディアプラットフォームがあなたのアクティビティを追跡し、パーソナライズされたコンテンツを表示するためのクッキー。',
    privacyPolicy: 'プライバシーポリシー',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'クッキーの設定',
    readMore: '詳細を読む',
    close: '閉じる',
    allowAll: 'すべて許可',
    denyAll: 'すべて拒否',
    customise: 'カスタマイズ',
  },

  // Chinese (Simplified)
  zh: {
    title: 'Cookie 同意',
    description:
      '我们使用 Cookie 来改进您的浏览体验、提供个性化的广告或内容并分析我们的流量。 点击"全部接受"即表示您同意我们使用 Cookie。',
    acceptAll: '全部接受',
    rejectAll: '全部拒绝',
    savePreferences: '保存偏好设置',
    managePreferences: '管理偏好设置',
    necessary: '必要',
    functional: '功能性',
    analytics: '分析',
    marketing: '营销',
    social_media: '社交媒体',
    necessary_description:
      '网站正常运行所需的基本 Cookie，无法禁用。',
    functional_description:
      '增强网站功能和个性化的 Cookie。',
    analytics_description:
      '用于了解访问者如何使用网站并帮助改进网站的 Cookie。',
    marketing_description:
      '用于营销目的的 Cookie，包括转化追踪和广告显示。',
    social_media_description:
      '社交媒体平台用于追踪您的活动和显示个性化内容的 Cookie。',
    privacyPolicy: '隐私政策',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie 偏好设置',
    readMore: '了解详情',
    close: '关闭',
    allowAll: '全部允许',
    denyAll: '全部拒绝',
    customise: '自定义',
  },

  // Chinese (Traditional)
  'zh-TW': {
    title: 'Cookie 同意',
    description:
      '我們使用 Cookie 來改善您的瀏覽體驗、提供個性化的廣告或內容並分析我們的流量。 點擊「全部接受」即表示您同意我們使用 Cookie。',
    acceptAll: '全部接受',
    rejectAll: '全部拒絕',
    savePreferences: '保存偏好設定',
    managePreferences: '管理偏好設定',
    necessary: '必要',
    functional: '功能性',
    analytics: '分析',
    marketing: '行銷',
    social_media: '社群媒體',
    necessary_description:
      '網站正常運行所需的基本 Cookie，無法停用。',
    functional_description:
      '增強網站功能和個性化的 Cookie。',
    analytics_description:
      '用於了解訪問者如何使用網站並幫助改進網站的 Cookie。',
    marketing_description:
      '用於行銷目的的 Cookie，包括轉換追蹤和廣告顯示。',
    social_media_description:
      '社群媒體平台用於追蹤您的活動和顯示個性化內容的 Cookie。',
    privacyPolicy: '隱私政策',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie 偏好設定',
    readMore: '瞭解詳情',
    close: '關閉',
    allowAll: '全部允許',
    denyAll: '全部拒絕',
    customise: '自訂',
  },

  // Korean
  ko: {
    title: '쿠키 동의',
    description:
      '당사는 쿠키를 사용하여 브라우징 경험을 향상시키고, 맞춤형 광고 또는 콘텐츠를 제공하며, 트래픽을 분석합니다. "모두 수락"을 클릭하면 쿠키 사용에 동의하는 것입니다.',
    acceptAll: '모두 수락',
    rejectAll: '모두 거부',
    savePreferences: '환경설정 저장',
    managePreferences: '환경설정 관리',
    necessary: '필수',
    functional: '기능적',
    analytics: '분석',
    marketing: '마케팅',
    social_media: '소셜 미디어',
    necessary_description:
      '웹사이트가 제대로 작동하는 데 필요한 필수 쿠키입니다. 비활성화할 수 없습니다.',
    functional_description:
      '웹사이트의 기능과 개인화를 향상시키는 쿠키입니다.',
    analytics_description:
      '방문자가 웹사이트를 어떻게 사용하는지 이해하고 개선하기 위해 사용되는 쿠키입니다.',
    marketing_description:
      '전환 추적 및 광고 표시를 포함한 마케팅 목적으로 사용되는 쿠키입니다.',
    social_media_description:
      '소셜 미디어 플랫폼이 귀하의 활동을 추적하고 개인화된 콘텐츠를 표시하기 위한 쿠키입니다.',
    privacyPolicy: '개인정보 보호정책',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: '쿠키 환경설정',
    readMore: '자세히 보기',
    close: '닫기',
    allowAll: '모두 허용',
    denyAll: '모두 거부',
    customise: '맞춤 설정',
  },

  // Arabic
  ar: {
    title: 'موافقة ملفات تعريف الارتباط',
    description:
      'نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح الخاصة بك وتقديم إعلانات أو محتوى مخصص وتحليل حركة المرور الخاصة بنا. بالنقر على "قبول الكل"، فإنك توافق على استخدامنا لملفات تعريف الارتباط.',
    acceptAll: 'قبول الكل',
    rejectAll: 'رفض الكل',
    savePreferences: 'حفظ التفضيلات',
    managePreferences: 'إدارة التفضيلات',
    necessary: 'ضروري',
    functional: 'وظيفي',
    analytics: 'تحليلات',
    marketing: 'تسويق',
    social_media: 'وسائط اجتماعية',
    necessary_description:
      'ملفات تعريف ارتباط ضرورية مطلوبة لعمل موقع الويب بشكل صحيح. لا يمكن تعطيلها.',
    functional_description:
      'ملفات تعريف ارتباط تعزز وظائف الموقع وتخصيصه.',
    analytics_description:
      'ملفات تعريف ارتباط تستخدم لفهم كيفية استخدام الزوار للموقع والمساعدة في تحسينه.',
    marketing_description:
      'ملفات تعريف ارتباط تستخدم لأغراض التسويق، بما في ذلك تتبع التحويلات وعرض الإعلانات.',
    social_media_description:
      'ملفات تعريف ارتباط من منصات وسائط اجتماعية لتتبع نشاطك وعرض محتوى مخصص.',
    privacyPolicy: 'سياسة الخصوصية',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'تفضيلات ملفات تعريف الارتباط',
    readMore: 'اقرأ المزيد',
    close: 'إغلاق',
    allowAll: 'السماح بالكل',
    denyAll: 'رفض الكل',
    customise: 'تخصيص',
  },

  // Hindi
  hi: {
    title: 'कुकी सहमति',
    description:
      'हम आपके ब्राउजिंग अनुभव को बेहतर बनाने, व्यक्तिगत विज्ञापन या सामग्री प्रदान करने और हमारे ट्रैफिक का विश्लेषण करने के लिए कुकीज़ का उपयोग करते हैं। "सभी स्वीकार करें" पर क्लिक करके, आप हमारे कुकीज़ के उपयोग के लिए सहमति देते हैं।',
    acceptAll: 'सभी स्वीकार करें',
    rejectAll: 'सभी अस्वीकार करें',
    savePreferences: 'वरीयताएं सहेजें',
    managePreferences: 'वरीयताओं का प्रबंधन करें',
    necessary: 'आवश्यक',
    functional: 'कार्यात्मक',
    analytics: 'विश्लेषण',
    marketing: 'विपणन',
    social_media: 'सोशल मीडिया',
    necessary_description:
      'वेबसाइट के सही ढंग से काम करने के लिए आवश्यक आवश्यक कुकीज़। इन्हें अक्षम नहीं किया जा सकता।',
    functional_description:
      'वेबसाइट की कार्यक्षमता और व्यक्तिगतकरण को बढ़ाने वाली कुकीज़।',
    analytics_description:
      'आगंतुकों द्वारा वेबसाइट के उपयोग को समझने और इसे बेहतर बनाने में सहायता के लिए उपयोग की जाने वाली कुकीज़।',
    marketing_description:
      'विपणन उद्देश्यों के लिए उपयोग की जाने वाली कुकीज़, जिनमें रूपांतरण ट्रैकिंग और विज्ञापन प्रदर्शन शामिल हैं।',
    social_media_description:
      'आपकी गतिविधि को ट्रैक करने और व्यक्तिगत सामग्री दिखाने के लिए सोशल मीडिया प्लेटफॉर्म द्वारा उपयोग की जाने वाली कुकीज़।',
    privacyPolicy: 'गोपनीयता नीति',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'कुकी वरीयताएं',
    readMore: 'और पढ़ें',
    close: 'बंद करें',
    allowAll: 'सभी की अनुमति दें',
    denyAll: 'सभी को अस्वीकार करें',
    customise: 'अनुकूलित करें',
  },

  // Bengali
  bn: {
    title: 'কুকি সম্মতি',
    description:
      'আমরা আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে, ব্যক্তিগতকৃত বিজ্ঞাপন বা সামগ্রী সরবরাহ করতে এবং আমাদের ট্রাফিক বিশ্লেষণ করতে কুকি ব্যবহার করি। "সব গ্রহণ করুন" ক্লিক করে, আপনি আমাদের কুকি ব্যবহারের জন্য সম্মতি দিচ্ছেন।',
    acceptAll: 'সব গ্রহণ করুন',
    rejectAll: 'সব প্রত্যাখ্যান করুন',
    savePreferences: 'পছন্দগুলি সংরক্ষণ করুন',
    managePreferences: 'পছন্দগুলি পরিচালনা করুন',
    necessary: 'প্রয়োজনীয়',
    functional: 'কার্যকরী',
    analytics: 'বিশ্লেষণ',
    marketing: 'বিপণন',
    social_media: 'সোশ্যাল মিডিয়া',
    necessary_description:
      'ওয়েবসাইটটি সঠিকভাবে কাজ করার জন্য প্রয়োজনীয় অপরিহার্য কুকি। এগুলি অক্ষম করা যায় না।',
    functional_description:
      'ওয়েবসাইটের কার্যকারিতা এবং ব্যক্তিগতকরণ উন্নত করে এমন কুকি।',
    analytics_description:
      'দর্শনার্থীরা ওয়েবসাইটটি কীভাবে ব্যবহার করেন তা বোঝার এবং উন্নত করতে সাহায্য করার জন্য ব্যবহৃত কুকি।',
    marketing_description:
      'বিপণন উদ্দেশ্যে ব্যবহৃত কুকি, যার মধ্যে রূপান্তর ট্র্যাকিং এবং বিজ্ঞাপন প্রদর্শন অন্তর্ভুক্ত।',
    social_media_description:
      'আপনার কার্যকলাপ ট্র্যাক করতে এবং ব্যক্তিগতকৃত সামগ্রী প্রদর্শন করতে সোশ্যাল মিডিয়া প্ল্যাটফর্ম দ্বারা ব্যবহৃত কুকি।',
    privacyPolicy: 'গোপনীয়তা নীতি',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'কুকি পছন্দগুলি',
    readMore: 'আরও পড়ুন',
    close: 'বন্ধ করুন',
    allowAll: 'সব অনুমতি দিন',
    denyAll: 'সব অস্বীকার করুন',
    customise: 'কাস্টমাইজ',
  },

  // Russian
  ru: {
    title: 'Согласие на использование файлов cookie',
    description:
      'Мы используем файлы cookie для улучшения вашего опыта просмотра, показа персонализированной рекламы или контента и анализа нашего трафика. Нажав кнопку "Принять все", вы даете согласие на использование файлов cookie.',
    acceptAll: 'Принять все',
    rejectAll: 'Отклонить все',
    savePreferences: 'Сохранить настройки',
    managePreferences: 'Управлять настройками',
    necessary: 'Необходимые',
    functional: 'Функциональные',
    analytics: 'Аналитика',
    marketing: 'Маркетинг',
    social_media: 'Социальные сети',
    necessary_description:
      'Необходимые файлы cookie, необходимые для правильной работы веб-сайта. Они не могут быть отключены.',
    functional_description:
      'Файлы cookie, которые улучшают функциональность и персонализацию веб-сайта.',
    analytics_description:
      'Файлы cookie, используемые для понимания того, как посетители используют веб-сайт, и помощи в его улучшении.',
    marketing_description:
      'Файлы cookie, используемые в целях маркетинга, включая отслеживание конверсий и отображение объявлений.',
    social_media_description:
      'Файлы cookie от платформ социальных сетей для отслеживания вашей активности и отображения персонализированного контента.',
    privacyPolicy: 'Политика конфиденциальности',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Параметры файлов cookie',
    readMore: 'Узнать больше',
    close: 'Закрыть',
    allowAll: 'Разрешить все',
    denyAll: 'Запретить все',
    customise: 'Настроить',
  },

  // Ukrainian
  uk: {
    title: 'Згода на використання файлів cookie',
    description:
      'Ми використовуємо файли cookie для покращення вашого досвіду перегляду, показу персоналізованої реклами або вмісту та аналізу нашого трафіку. Натиснувши кнопку "Прийняти все", ви даєте згоду на використання файлів cookie.',
    acceptAll: 'Прийняти все',
    rejectAll: 'Відхилити все',
    savePreferences: 'Зберегти параметри',
    managePreferences: 'Керувати параметрами',
    necessary: 'Необхідні',
    functional: 'Функціональні',
    analytics: 'Аналітика',
    marketing: 'Маркетинг',
    social_media: 'Соціальні мережі',
    necessary_description:
      'Необхідні файли cookie, необхідні для правильної роботи веб-сайту. Їх не можна вимкнути.',
    functional_description:
      'Файли cookie, які покращують функціональність і персоналізацію веб-сайту.',
    analytics_description:
      'Файли cookie, які використовуються для розуміння того, як відвідувачі використовують веб-сайт, і допомагають його покращити.',
    marketing_description:
      'Файли cookie, які використовуються в цілях маркетингу, включаючи відстеження конверсій та відображення реклами.',
    social_media_description:
      'Файли cookie від платформ соціальних мереж для відстеження вашої активності та показу персоналізованого вмісту.',
    privacyPolicy: 'Політика конфіденціальності',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Параметри файлів cookie',
    readMore: 'Дізнатися більше',
    close: 'Закрити',
    allowAll: 'Дозволити все',
    denyAll: 'Заборонити все',
    customise: 'Налаштувати',
  },

  // Polish
  pl: {
    title: 'Zgoda na pliki cookie',
    description:
      'Używamy plików cookie, aby ulepszać Twoją obsługę przeglądania, wyświetlać spersonalizowane reklamy lub zawartość i analizować nasz ruch. Klikając "Zaakceptuj wszystko", wyrażasz zgodę na używanie plików cookie.',
    acceptAll: 'Zaakceptuj wszystko',
    rejectAll: 'Odrzuć wszystko',
    savePreferences: 'Zapisz preferencje',
    managePreferences: 'Zarządzaj preferencjami',
    necessary: 'Niezbędne',
    functional: 'Funkcjonalne',
    analytics: 'Analityka',
    marketing: 'Marketing',
    social_media: 'Media społecznościowe',
    necessary_description:
      'Niezbędne pliki cookie wymagane do prawidłowego działania witryny. Nie można ich wyłączyć.',
    functional_description:
      'Pliki cookie, które ulepszają funkcjonalność i personalizację witryny.',
    analytics_description:
      'Pliki cookie używane do zrozumienia, w jaki sposób odwiedzający korzystają z witryny i pomocy w jej ulepszeniu.',
    marketing_description:
      'Pliki cookie używane do celów marketingowych, w tym śledzenia konwersji i wyświetlania reklam.',
    social_media_description:
      'Pliki cookie od platform mediów społecznościowych do śledzenia Twojej aktywności i wyświetlania spersonalizowanej zawartości.',
    privacyPolicy: 'Polityka prywatności',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferencje plików cookie',
    readMore: 'Czytaj więcej',
    close: 'Zamknij',
    allowAll: 'Zezwól na wszystko',
    denyAll: 'Odrzuć wszystko',
    customise: 'Dostosuj',
  },

  // Dutch
  nl: {
    title: 'Cookie-toestemming',
    description:
      'We gebruiken cookies om uw browse-ervaring te verbeteren, gepersonaliseerde advertenties of inhoud weer te geven en ons verkeer te analyseren. Door op "Alles accepteren" te klikken, gaat u akkoord met ons gebruik van cookies.',
    acceptAll: 'Alles accepteren',
    rejectAll: 'Alles afwijzen',
    savePreferences: 'Voorkeuren opslaan',
    managePreferences: 'Voorkeuren beheren',
    necessary: 'Noodzakelijk',
    functional: 'Functioneel',
    analytics: 'Analytische gegevens',
    marketing: 'Marketing',
    social_media: 'Sociale media',
    necessary_description:
      'Essentiële cookies die nodig zijn voor het correct functioneren van de website. Deze kunnen niet worden uitgeschakeld.',
    functional_description:
      'Cookies die de functionaliteit en personalisatie van de website verbeteren.',
    analytics_description:
      'Cookies die gebruikt worden om te begrijpen hoe bezoekers de website gebruiken en deze te verbeteren.',
    marketing_description:
      'Cookies die voor marketingdoeleinden worden gebruikt, inclusief conversietracking en advertentieweergave.',
    social_media_description:
      'Cookies van sociale-mediaplatforms om uw activiteit bij te houden en gepersonaliseerde inhoud weer te geven.',
    privacyPolicy: 'Privacybeleid',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie-voorkeuren',
    readMore: 'Meer informatie',
    close: 'Sluiten',
    allowAll: 'Alles toestaan',
    denyAll: 'Alles weigeren',
    customise: 'Aanpassen',
  },

  // Swedish
  sv: {
    title: 'Godkännande av kakor',
    description:
      'Vi använder kakor för att förbättra din surfupplevelse, visa personaliserade annonser eller innehål och analysera vår trafik. Genom att klicka på "Godkänn alla" godkänner du vår användning av kakor.',
    acceptAll: 'Godkänn alla',
    rejectAll: 'Avslå alla',
    savePreferences: 'Spara inställningar',
    managePreferences: 'Hantera inställningar',
    necessary: 'Nödvändig',
    functional: 'Funktionell',
    analytics: 'Analys',
    marketing: 'Marknadsföring',
    social_media: 'Sociala medier',
    necessary_description:
      'Nödvändiga kakor som krävs för att webbplatsen ska fungera korrekt. Dessa kan inte inaktiveras.',
    functional_description:
      'Kakor som förbättrar funktionaliteten och personaliseringen av webbplatsen.',
    analytics_description:
      'Kakor som används för att förstå hur besökare använder webbplatsen och hjälpa till att förbättra den.',
    marketing_description:
      'Kakor som används för marknadsföringssyften, inklusive konverseringsspårning och annonsvisning.',
    social_media_description:
      'Kakor från sociala medieplattformar för att spåra din aktivitet och visa personaliserat innehål.',
    privacyPolicy: 'Sekretesspolicy',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Kakinställningar',
    readMore: 'Läs mer',
    close: 'Stäng',
    allowAll: 'Tillåt alla',
    denyAll: 'Neka alla',
    customise: 'Anpassa',
  },

  // Danish
  da: {
    title: 'Cookie-samtykke',
    description:
      'Vi bruger cookies til at forbedre din browseroplevelse, vise personaliserede annoncer eller indhold og analysere vores trafik. Ved at klikke på "Accepter alle", samtykker du til vores brug af cookies.',
    acceptAll: 'Accepter alle',
    rejectAll: 'Afvis alle',
    savePreferences: 'Gem indstillinger',
    managePreferences: 'Håndter indstillinger',
    necessary: 'Nødvendige',
    functional: 'Funktionel',
    analytics: 'Analytik',
    marketing: 'Marketing',
    social_media: 'Sociale medier',
    necessary_description:
      'Essentielle cookies kræves for, at webstedet fungerer korrekt. Disse kan ikke deaktiveres.',
    functional_description:
      'Cookies, der forbedrer funktionaliteten og personaliseringen af webstedet.',
    analytics_description:
      'Cookies, der bruges til at forstå, hvordan besøgende bruger webstedet, og hjælper med at forbedre det.',
    marketing_description:
      'Cookies, der bruges til markedsføringsformål, herunder konverseringssporing og annoncevisning.',
    social_media_description:
      'Cookies fra sociale medieplatforme til at spore din aktivitet og vise personaliseret indhold.',
    privacyPolicy: 'Privatlivspolitik',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie-indstillinger',
    readMore: 'Læs mere',
    close: 'Luk',
    allowAll: 'Tillad alle',
    denyAll: 'Afvis alle',
    customise: 'Tilpas',
  },

  // Norwegian
  no: {
    title: 'Godkjenning av informasjonskapsler',
    description:
      'Vi bruker informasjonskapsler for å forbedre nettlesingsopplevelsen din, vise personalisert reklame eller innhold og analysere trafikken vår. Ved å klikke på "Godta alle", godtar du vår bruk av informasjonskapsler.',
    acceptAll: 'Godta alle',
    rejectAll: 'Avslå alle',
    savePreferences: 'Lagre innstillinger',
    managePreferences: 'Administrer innstillinger',
    necessary: 'Nødvendig',
    functional: 'Funksjonell',
    analytics: 'Analyser',
    marketing: 'Markedsføring',
    social_media: 'Sosiale medier',
    necessary_description:
      'Nødvendige informasjonskapsler som kreves for at nettsiden skal fungere riktig. Disse kan ikke deaktiveres.',
    functional_description:
      'Informasjonskapsler som forbedrer funksjonaliteten og personaliseringen av nettsiden.',
    analytics_description:
      'Informasjonskapsler som brukes til å forstå hvordan besøkende bruker nettsiden og hjelpe til med å forbedre den.',
    marketing_description:
      'Informasjonskapsler som brukes til markedsføringsformål, inkludert konverteringssporing og annonsering.',
    social_media_description:
      'Informasjonskapsler fra sosiale medier-plattformer for å spore aktiviteten din og vise personalisert innhold.',
    privacyPolicy: 'Personvernpolicy',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Innstillinger for informasjonskapsler',
    readMore: 'Les mer',
    close: 'Lukk',
    allowAll: 'Tillat alle',
    denyAll: 'Avslå alle',
    customise: 'Tilpass',
  },

  // Finnish
  fi: {
    title: 'Evästeiden hyväksyntä',
    description:
      'Käytämme evästeitä parantaaksemme selauskokemustasi, näyttäaksemme personoituja mainoksia tai sisältöä ja analysoidaksemme liikennettä. Napsauttamalla "Hyväksy kaikki", hyväksyt evästeiden käytön.',
    acceptAll: 'Hyväksy kaikki',
    rejectAll: 'Hylkää kaikki',
    savePreferences: 'Tallenna asetukset',
    managePreferences: 'Hallitse asetuksia',
    necessary: 'Välttämätön',
    functional: 'Toiminnallinen',
    analytics: 'Analytiikka',
    marketing: 'Markkinointi',
    social_media: 'Sosiaaliset mediat',
    necessary_description:
      'Välttämättömiä evästeitä, jotka vaaditaan sivuston asianmukaiselle toiminnalle. Näitä ei voi poistaa käytöstä.',
    functional_description:
      'Evästeet, jotka parantavat sivuston toiminnallisuutta ja personointia.',
    analytics_description:
      'Evästeet, joita käytetään ymmärtämään, miten vierailijat käyttävät sivustoa ja auttavat sen parantamisessa.',
    marketing_description:
      'Evästeet, joita käytetään markkinointitarkoituksiin, mukaan lukien konversioiden seuranta ja mainosten näyttäminen.',
    social_media_description:
      'Sosiaalisen median alustojen evästeet aktiviteetin seuraamiseksi ja personoidun sisällön näyttämiseksi.',
    privacyPolicy: 'Tietosuojakäytäntö',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Evästeiden asetukset',
    readMore: 'Lue lisää',
    close: 'Sulje',
    allowAll: 'Salli kaikki',
    denyAll: 'Kiellä kaikki',
    customise: 'Mukauta',
  },

  // Czech
  cs: {
    title: 'Souhlas se soubory cookie',
    description:
      'Používáme soubory cookie, abychom zlepšili vaši zkušenost s procházením, servírovali vám personalizované reklamy nebo obsah a analyzovali naš provoz. Kliknutím na "Přijmout vše" souhlasíte s naším používáním souborů cookie.',
    acceptAll: 'Přijmout vše',
    rejectAll: 'Odmítnout vše',
    savePreferences: 'Uložit předvolby',
    managePreferences: 'Spravovat předvolby',
    necessary: 'Nezbytné',
    functional: 'Funkční',
    analytics: 'Analytika',
    marketing: 'Marketing',
    social_media: 'Sociální média',
    necessary_description:
      'Nezbytné soubory cookie nutné pro správné fungování webu. Tyto nelze zakázat.',
    functional_description:
      'Soubory cookie, které zlepšují funkcionalitu a personalizaci webu.',
    analytics_description:
      'Soubory cookie používané k pochopení, jak návštěvníci web používají, a pomoci s jeho zlepšováním.',
    marketing_description:
      'Soubory cookie používané pro účely marketingu, včetně sledování konverzí a zobrazování reklam.',
    social_media_description:
      'Soubory cookie od platforem sociálních médií k sledování vaší aktivity a zobrazování personalizovaného obsahu.',
    privacyPolicy: 'Zásady ochrany osobních údajů',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Předvolby souborů cookie',
    readMore: 'Přečtěte si více',
    close: 'Zavřít',
    allowAll: 'Povolit vše',
    denyAll: 'Zakázat vše',
    customise: 'Přizpůsobit',
  },

  // Slovak
  sk: {
    title: 'Súhlas so súbormi cookie',
    description:
      'Používame súbory cookie na zlepšenie vášho zážitku z prehliadania, zobrazovanie personalizovaných reklám alebo obsahu a analýzu nášho provozu. Kliknutím na "Prijať všetky" súhlasíte s našim používaním súborov cookie.',
    acceptAll: 'Prijať všetky',
    rejectAll: 'Odmietnuť všetky',
    savePreferences: 'Uložiť predvoľby',
    managePreferences: 'Spravovať predvoľby',
    necessary: 'Nevyhnutné',
    functional: 'Funkčné',
    analytics: 'Analytika',
    marketing: 'Marketing',
    social_media: 'Sociálne médiá',
    necessary_description:
      'Nevyhnutné súbory cookie potrebné na správne fungovanie webovej stránky. Tieto nemôžu byť zakázané.',
    functional_description:
      'Súbory cookie, ktoré zlepšujú funkcionalitu a personalizáciu webovej stránky.',
    analytics_description:
      'Súbory cookie používané na pochopenie, ako návštevníci webovú stránku používajú, a na jej zlepšovanie.',
    marketing_description:
      'Súbory cookie používané na marketingové účely, vrátane sledovania konverzií a zobrazenia reklám.',
    social_media_description:
      'Súbory cookie z platforiem sociálnych médií na sledovanie vašej aktivity a zobrazovanie personalizovaného obsahu.',
    privacyPolicy: 'Politika ochrany osobných údajov',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Predvoľby súborov cookie',
    readMore: 'Čítajte viac',
    close: 'Zatvoriť',
    allowAll: 'Povoliť všetky',
    denyAll: 'Odmietnuť všetky',
    customise: 'Prispôsobiť',
  },

  // Hungarian
  hu: {
    title: 'Sütik elfogadása',
    description:
      'Sütiket használunk a böngészési élmény javítása, személyre szabott hirdetések vagy tartalom megjelenítése, valamint forgalmunk elemzése céljából. A "Mindet elfogad" gombra kattintva hozzájárul a sütik használatához.',
    acceptAll: 'Mindet elfogad',
    rejectAll: 'Mindet elutasít',
    savePreferences: 'Beállítások mentése',
    managePreferences: 'Beállítások kezelése',
    necessary: 'Szükséges',
    functional: 'Funkcionális',
    analytics: 'Elemzés',
    marketing: 'Marketing',
    social_media: 'Közösségi média',
    necessary_description:
      'A webhely megfelelő működéséhez szükséges szükséges sütik. Ezek nem kapcsolhatók ki.',
    functional_description:
      'Sütik, amelyek javítják a webhely funkcionalitását és személyre szabottságát.',
    analytics_description:
      'Sütik, amelyek arra szolgálnak, hogy megértsék, hogyan használják a látogatók a webhelyet, és javítsák azt.',
    marketing_description:
      'Marketing célokra használt sütik, beleértve az átváltás követését és a hirdetések megjelenítését.',
    social_media_description:
      'Közösségi média platformok sütik a tevékenység követésére és a személyre szabott tartalom megjelenítésére.',
    privacyPolicy: 'Adatvédelmi irányelvek',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Sütik beállításai',
    readMore: 'További információ',
    close: 'Bezárás',
    allowAll: 'Mindet engedélyez',
    denyAll: 'Mindet tilt',
    customise: 'Testreszabás',
  },

  // Romanian
  ro: {
    title: 'Consimțământ pentru cookie-uri',
    description:
      'Folosim cookie-uri pentru a îmbunătăți experiența dvs. de navigare, a afișa reclame sau conținut personalizat și pentru a analiza traficul nostru. Făcând clic pe "Acceptă tot", consimțiți utilizarea cookie-urilor.',
    acceptAll: 'Acceptă tot',
    rejectAll: 'Refuză tot',
    savePreferences: 'Salvează preferințele',
    managePreferences: 'Gestionează preferințele',
    necessary: 'Necesare',
    functional: 'Funcțional',
    analytics: 'Analitică',
    marketing: 'Marketing',
    social_media: 'Rețele sociale',
    necessary_description:
      'Cookie-uri esențiale necesare pentru funcționarea corectă a site-ului. Acestea nu pot fi dezactivate.',
    functional_description:
      'Cookie-uri care îmbunătățesc funcționalitatea și personalizarea site-ului.',
    analytics_description:
      'Cookie-uri utilizate pentru a înțelege cum vizitatorii folosesc site-ul și a ajuta la îmbunătățirea acestuia.',
    marketing_description:
      'Cookie-uri utilizate în scopuri de marketing, inclusiv urmărirea conversiilor și afișarea reclamelor.',
    social_media_description:
      'Cookie-uri din platformele de rețele sociale pentru a urmări activitatea dvs. și afișarea conținutului personalizat.',
    privacyPolicy: 'Politica de confidențialitate',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferințele cookie-urilor',
    readMore: 'Citeste mai mult',
    close: 'Închide',
    allowAll: 'Permiteți tot',
    denyAll: 'Refuzați tot',
    customise: 'Personalizare',
  },

  // Bulgarian
  bg: {
    title: 'Съгласие за бисквитки',
    description:
      'Ние използваме бисквитки за подобряване на вашето преживяване при сърфиране, показване на персонализирани реклами или съдържание и анализ на нашия трафик. Като кликнете на "Приеми всички", вие се съгласявате с нашето използване на бисквитки.',
    acceptAll: 'Приеми всички',
    rejectAll: 'Отхвърли всички',
    savePreferences: 'Запази предпочитанията',
    managePreferences: 'Управлявай предпочитанията',
    necessary: 'Необходимо',
    functional: 'Функционално',
    analytics: 'Аналитика',
    marketing: 'Маркетинг',
    social_media: 'Социални медии',
    necessary_description:
      'Необходими бисквитки, необходими за правилното функциониране на уебсайта. Те не могат да бъдат деактивирани.',
    functional_description:
      'Бисквитки, които подобряват функционалността и персонализацията на уебсайта.',
    analytics_description:
      'Бисквитки, използвани за разбиране как посетителите използват уебсайта и помощ при подобряването му.',
    marketing_description:
      'Бисквитки, използвани в маркетингови цели, включително проследяване на преобразуванията и показване на реклами.',
    social_media_description:
      'Бисквитки от платформи на социалните медии за проследяване на вашата дейност и показване на персонализирано съдържание.',
    privacyPolicy: 'Политика за поверителност',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Предпочитания на бисквитките',
    readMore: 'Прочетете повече',
    close: 'Затвори',
    allowAll: 'Разреши всички',
    denyAll: 'Отхвърли всички',
    customise: 'Персонализиране',
  },

  // Croatian
  hr: {
    title: 'Pristanak na kolačiće',
    description:
      'Koristimo kolačiće da poboljšamo vaše iskustvo pregledavanja, prikazujemo personalizirane oglase ili sadržaj i analiziramo naš promet. Klikom na "Prihvati sve", pristajete na našu upotrebu kolačića.',
    acceptAll: 'Prihvati sve',
    rejectAll: 'Odbij sve',
    savePreferences: 'Spremi preference',
    managePreferences: 'Upravljaj preferencama',
    necessary: 'Potrebni',
    functional: 'Funkcionalni',
    analytics: 'Analitika',
    marketing: 'Marketing',
    social_media: 'Društvene mreže',
    necessary_description:
      'Potrebni kolačići potrebni za pravilno funkcioniranje web stranice. Ne mogu se onemogućiti.',
    functional_description:
      'Kolačići koji poboljšavaju funkcionalnost i personalizaciju web stranice.',
    analytics_description:
      'Kolačići koji se koriste za razumijevanje kako posjetitelji koriste web stranicu i pomoć u njenoj poboljšanju.',
    marketing_description:
      'Kolačići koji se koriste u marketinške svrhe, uključujući praćenje konverzija i prikaz oglasa.',
    social_media_description:
      'Kolačići s platformi društvenih mreža za praćenje vaše aktivnosti i prikaz personaliziranog sadržaja.',
    privacyPolicy: 'Politika privatnosti',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preference kolačića',
    readMore: 'Pročitaj više',
    close: 'Zatvoriti',
    allowAll: 'Dozvoli sve',
    denyAll: 'Odbij sve',
    customise: 'Prilagodi',
  },

  // Slovenian
  sl: {
    title: 'Soglasje za piškotke',
    description:
      'Uporabljamo piškotke za izboljšanje vašega izkušnje brskanja, prikaz personaliziranih oglasov ali vsebine in analizo našega prometa. Z klikanjem na "Sprejmi vse" se strinjate z našo uporabo piškotkov.',
    acceptAll: 'Sprejmi vse',
    rejectAll: 'Zavrni vse',
    savePreferences: 'Shrani nastavitve',
    managePreferences: 'Upravljaj nastavitve',
    necessary: 'Potrebni',
    functional: 'Funkcionalni',
    analytics: 'Analitika',
    marketing: 'Marketing',
    social_media: 'Družabna omrežja',
    necessary_description:
      'Potrebni piškotki, potrebni za pravilno delovanje spletnega mesta. Te ni mogoče onemogočiti.',
    functional_description:
      'Piškotki, ki izboljšajo funkcionalnost in personalizacijo spletnega mesta.',
    analytics_description:
      'Piškotki, uporabljeni za razumevanje, kako obiskovalci uporabljajo spletno mesto in pomoč pri njenem izboljšanju.',
    marketing_description:
      'Piškotki, uporabljeni za tržne namene, vključno s spremljanjem pretvorb in prikazom oglasov.',
    social_media_description:
      'Piškotki iz platform družabnih omrežij za spremljanje vaše aktivnosti in prikaz osebne vsebine.',
    privacyPolicy: 'Politika zasebnosti',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Nastavitve piškotkov',
    readMore: 'Preberi več',
    close: 'Zapri',
    allowAll: 'Dovoli vse',
    denyAll: 'Zavrni vse',
    customise: 'Prilagodi',
  },

  // Greek
  el: {
    title: 'Αποδοχή Cookies',
    description:
      'Χρησιμοποιούμε cookies για να βελτιώσουμε την εμπειρία περιήγησής σας, να σας εξυπηρετήσουμε με εξατομικευμένες διαφημίσεις ή περιεχόμενο και να αναλύσουμε την κίνησή μας. Κάνοντας κλικ στο "Αποδοχή όλων", συμφωνείτε με την χρήση μας των cookies.',
    acceptAll: 'Αποδοχή όλων',
    rejectAll: 'Απόρριψη όλων',
    savePreferences: 'Αποθήκευση προτιμήσεων',
    managePreferences: 'Διαχείριση προτιμήσεων',
    necessary: 'Απαραίτητα',
    functional: 'Λειτουργικά',
    analytics: 'Αναλυτικά',
    marketing: 'Μάρκετινγκ',
    social_media: 'Μέσα κοινωνικής δικτύωσης',
    necessary_description:
      'Απαραίτητα cookies που απαιτούνται για τη σωστή λειτουργία του ιστότοπου. Δεν μπορούν να απενεργοποιηθούν.',
    functional_description:
      'Cookies που βελτιώνουν τη λειτουργικότητα και την εξατομίκευση του ιστότοπου.',
    analytics_description:
      'Cookies που χρησιμοποιούνται για την κατανόηση του τρόπου χρήσης του ιστότοπου από τους επισκέπτες και την βοήθεια στη βελτίωσή του.',
    marketing_description:
      'Cookies που χρησιμοποιούνται για σκοπούς μάρκετινγκ, συμπεριλαμβανομένης της παρακολούθησης μετατροπών και της εμφάνισης διαφημίσεων.',
    social_media_description:
      'Cookies από πλατφόρμες μέσων κοινωνικής δικτύωσης για την παρακολούθηση της δραστηριότητάς σας και την εμφάνιση εξατομικευμένου περιεχομένου.',
    privacyPolicy: 'Πολιτική Απορρήτου',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Προτιμήσεις Cookies',
    readMore: 'Διαβάστε περισσότερα',
    close: 'Κλείσιμο',
    allowAll: 'Επιτρέπεται όλα',
    denyAll: 'Άρνηση όλων',
    customise: 'Προσαρμογή',
  },

  // Turkish
  tr: {
    title: 'Çerez Onayı',
    description:
      'Göz atma deneyiminizi iyileştirmek, kişiselleştirilmiş reklamlar veya içerik sunmak ve trafiğimizi analiz etmek için çerezleri kullanırız. "Tümünü Kabul Et" seçeneğine tıklayarak çerez kullanımımıza onay verirsiniz.',
    acceptAll: 'Tümünü Kabul Et',
    rejectAll: 'Tümünü Reddet',
    savePreferences: 'Tercihleri Kaydet',
    managePreferences: 'Tercihleri Yönet',
    necessary: 'Gerekli',
    functional: 'İşlevsel',
    analytics: 'Analitik',
    marketing: 'Pazarlama',
    social_media: 'Sosyal Medya',
    necessary_description:
      'Web sitesinin düzgün çalışması için gerekli olan gerekli çerezler. Bunlar devre dışı bırakılamaz.',
    functional_description:
      'Web sitesinin işlevselliğini ve kişiselleştirilmesini artıran çerezler.',
    analytics_description:
      'Ziyaretçilerin web sitesini nasıl kullandığını anlamak ve iyileştirmeye yardımcı olmak için kullanılan çerezler.',
    marketing_description:
      'Pazarlama amaçları için kullanılan çerezler, dönüşüm izleme ve reklam gösterimi dahil.',
    social_media_description:
      'Aktivitenizi izlemek ve kişiselleştirilmiş içerik göstermek için sosyal medya platformlarından gelen çerezler.',
    privacyPolicy: 'Gizlilik Politikası',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Çerez Tercihleri',
    readMore: 'Daha Fazla Bilgi',
    close: 'Kapat',
    allowAll: 'Tümüne İzin Ver',
    denyAll: 'Tümünü Reddet',
    customise: 'Özelleştir',
  },

  // Thai
  th: {
    title: 'ยินยอม Cookie',
    description:
      'เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์การท่องเว็บ แสดงโฆษณาหรือเนื้อหาที่เป็นอัตราส่วน และวิเคราะห์ปริมาณการรับส่งข้อมูล โดยการคลิก "ยอมรับทั้งหมด" คุณยินยอมให้ใช้คุกกี้ของเรา',
    acceptAll: 'ยอมรับทั้งหมด',
    rejectAll: 'ปฏิเสธทั้งหมด',
    savePreferences: 'บันทึกการตั้งค่า',
    managePreferences: 'จัดการการตั้งค่า',
    necessary: 'จำเป็น',
    functional: 'ใช้งานได้',
    analytics: 'การวิเคราะห์',
    marketing: 'การตลาด',
    social_media: 'สื่อสังคม',
    necessary_description:
      'คุกกี้ที่จำเป็นสำหรับการทำงานของเว็บไซต์อย่างถูกต้อง ไม่สามารถปิดใช้งานได้',
    functional_description:
      'คุกกี้ที่ปรับปรุงฟังก์ชันและการปรับแต่งของเว็บไซต์',
    analytics_description:
      'คุกกี้ที่ใช้เพื่อทำความเข้าใจว่าผู้เยี่ยมชมใช้เว็บไซต์อย่างไร และช่วยในการปรับปรุง',
    marketing_description:
      'คุกกี้ที่ใช้เพื่อวัตถุประสงค์การตลาด รวมถึงการติดตามการแปลงและการแสดงโฆษณา',
    social_media_description:
      'คุกกี้จากแพลตฟอร์มสื่อสังคมเพื่อติดตามกิจกรรมของคุณและแสดงเนื้อหาที่เป็นอัตราส่วน',
    privacyPolicy: 'นโยบายความเป็นส่วนตัว',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'การตั้งค่า Cookie',
    readMore: 'อ่านเพิ่มเติม',
    close: 'ปิด',
    allowAll: 'อนุญาตทั้งหมด',
    denyAll: 'ปฏิเสธทั้งหมด',
    customise: 'ปรับแต่ง',
  },

  // Vietnamese
  vi: {
    title: 'Chấp Thuận Cookie',
    description:
      'Chúng tôi sử dụng cookie để cải thiện trải nghiệm duyệt web của bạn, cung cấp quảng cáo hoặc nội dung được cá nhân hóa và phân tích lưu lượng của chúng tôi. Bằng cách nhấp vào "Chấp thuận tất cả", bạn đồng ý với việc sử dụng cookie của chúng tôi.',
    acceptAll: 'Chấp thuận tất cả',
    rejectAll: 'Từ chối tất cả',
    savePreferences: 'Lưu tùy chọn',
    managePreferences: 'Quản lý tùy chọn',
    necessary: 'Cần thiết',
    functional: 'Chức năng',
    analytics: 'Phân tích',
    marketing: 'Tiếp thị',
    social_media: 'Phương tiện truyền thông xã hội',
    necessary_description:
      'Cookie cần thiết được yêu cầu để trang web hoạt động chính xác. Không thể tắt các cookie này.',
    functional_description:
      'Cookie cải thiện chức năng và cá nhân hóa của trang web.',
    analytics_description:
      'Cookie được sử dụng để hiểu cách khách truy cập sử dụng trang web và giúp cải thiện nó.',
    marketing_description:
      'Cookie được sử dụng cho các mục đích tiếp thị, bao gồm theo dõi chuyển đổi và hiển thị quảng cáo.',
    social_media_description:
      'Cookie từ các nền tảng phương tiện truyền thông xã hội để theo dõi hoạt động của bạn và hiển thị nội dung được cá nhân hóa.',
    privacyPolicy: 'Chính sách bảo mật',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Tùy chọn Cookie',
    readMore: 'Đọc thêm',
    close: 'Đóng',
    allowAll: 'Cho phép tất cả',
    denyAll: 'Từ chối tất cả',
    customise: 'Tùy chỉnh',
  },

  // Indonesian
  id: {
    title: 'Persetujuan Cookie',
    description:
      'Kami menggunakan cookie untuk meningkatkan pengalaman browsing Anda, menampilkan iklan atau konten yang dipersonalisasi, dan menganalisis lalu lintas kami. Dengan mengklik "Terima Semua", Anda menyetujui penggunaan cookie kami.',
    acceptAll: 'Terima Semua',
    rejectAll: 'Tolak Semua',
    savePreferences: 'Simpan Preferensi',
    managePreferences: 'Kelola Preferensi',
    necessary: 'Diperlukan',
    functional: 'Fungsional',
    analytics: 'Analitik',
    marketing: 'Pemasaran',
    social_media: 'Media Sosial',
    necessary_description:
      'Cookie penting yang diperlukan untuk website berfungsi dengan baik. Ini tidak dapat dinonaktifkan.',
    functional_description:
      'Cookie yang meningkatkan fungsionalitas dan personalisasi website.',
    analytics_description:
      'Cookie yang digunakan untuk memahami bagaimana pengunjung menggunakan website dan membantu meningkatkannya.',
    marketing_description:
      'Cookie yang digunakan untuk tujuan pemasaran, termasuk pelacakan konversi dan penampilan iklan.',
    social_media_description:
      'Cookie dari platform media sosial untuk melacak aktivitas Anda dan menampilkan konten yang dipersonalisasi.',
    privacyPolicy: 'Kebijakan Privasi',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferensi Cookie',
    readMore: 'Baca Selengkapnya',
    close: 'Tutup',
    allowAll: 'Izinkan Semua',
    denyAll: 'Tolak Semua',
    customise: 'Sesuaikan',
  },

  // Malay
  ms: {
    title: 'Persetujuan Kuki',
    description:
      'Kami menggunakan kuki untuk meningkatkan pengalaman melayar Anda, menyajikan iklan atau kandungan yang dipersonalisasi, dan menganalisis traffic kami. Dengan mengklik "Terima Semua", anda bersetuju dengan penggunaan kuki kami.',
    acceptAll: 'Terima Semua',
    rejectAll: 'Tolak Semua',
    savePreferences: 'Simpan Pilihan',
    managePreferences: 'Urus Pilihan',
    necessary: 'Diperlukan',
    functional: 'Berfungsi',
    analytics: 'Analitik',
    marketing: 'Pemasaran',
    social_media: 'Media Sosial',
    necessary_description:
      'Kuki penting yang diperlukan untuk laman web berfungsi dengan betul. Ini tidak boleh dilumpuhkan.',
    functional_description:
      'Kuki yang meningkatkan fungsionaliti dan personalisasi laman web.',
    analytics_description:
      'Kuki yang digunakan untuk memahami bagaimana pengunjung menggunakan laman web dan membantu meningkatkannya.',
    marketing_description:
      'Kuki yang digunakan untuk tujuan pemasaran, termasuk penjejakan penukaran dan paparan iklan.',
    social_media_description:
      'Kuki dari platform media sosial untuk menjejak aktiviti anda dan memaparkan kandungan yang dipersonalisasi.',
    privacyPolicy: 'Dasar Privasi',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Pilihan Kuki',
    readMore: 'Baca Selengkapnya',
    close: 'Tutup',
    allowAll: 'Benarkan Semua',
    denyAll: 'Tolak Semua',
    customise: 'Sesuaikan',
  },

  // Filipino/Tagalog
  tl: {
    title: 'Pahintulot sa Cookie',
    description:
      'Gumagamit kami ng cookies upang mapahusay ang iyong karanasan sa paghahanap, magbigay ng personalized na ads o content, at suriin ang aming trapiko. Sa pamamagitan ng pagclick sa "Tanggapin Lahat", sumasang-ayon ka sa aming paggamit ng cookies.',
    acceptAll: 'Tanggapin Lahat',
    rejectAll: 'Tanggihan Lahat',
    savePreferences: 'Magsave ng Preference',
    managePreferences: 'Pamahalaan ang Preference',
    necessary: 'Kailangan',
    functional: 'Functional',
    analytics: 'Analytics',
    marketing: 'Marketing',
    social_media: 'Social Media',
    necessary_description:
      'Essential cookies na kailangan para sa website na gumana nang maayos. Hindi maaaring i-disable.',
    functional_description:
      'Cookies na nagpapahusay sa functionality at personalization ng website.',
    analytics_description:
      'Cookies na ginagamit upang maunawaan kung paano gumagamit ang mga bisita sa website at tumulong na mapabuti ito.',
    marketing_description:
      'Cookies na ginagamit para sa marketing purposes, kabilang ang conversion tracking at ad display.',
    social_media_description:
      'Cookies mula sa social media platforms upang subaybayan ang iyong aktibidad at ipakita ang personalized content.',
    privacyPolicy: 'Privacy Policy',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookie Preferences',
    readMore: 'Basahin Pa',
    close: 'Isara',
    allowAll: 'Payagan Lahat',
    denyAll: 'Tanggihan Lahat',
    customise: 'I-customize',
  },

  // Hebrew
  he: {
    title: 'הסכמה לעוגיות',
    description:
      'אנו משתמשים בעוגיות כדי לשפר את חוויית הגלישה שלך, להציג מודעות או תוכן מותאם אישית ולנתח את התנועה שלנו. על ידי לחיצה על "קבל הכל", אתה מסכים לשימוש שלנו בעוגיות.',
    acceptAll: 'קבל הכל',
    rejectAll: 'דחה הכל',
    savePreferences: 'שמור העדפות',
    managePreferences: 'נהל העדפות',
    necessary: 'הכרחי',
    functional: 'פונקציונלי',
    analytics: 'ניתוח',
    marketing: 'שיווק',
    social_media: 'מדיה חברתית',
    necessary_description:
      'עוגיות חיוניות הנדרשות לתפקוד נכון של האתר. לא ניתן להשבית אלה.',
    functional_description:
      'עוגיות המשפרות את הפונקציונליות וההתאמה האישית של האתר.',
    analytics_description:
      'עוגיות המשמשות להבנת אופן שימוש המבקרים באתר ועזרה בשיפורו.',
    marketing_description:
      'עוגיות המשמשות לצרכי שיווק, כולל מעקב המרות וצגון מודעות.',
    social_media_description:
      'עוגיות מפלטפורמות מדיה חברתית לעקוב אחר הפעילות שלך ולהציג תוכן מותאם אישית.',
    privacyPolicy: 'מדיניות הפרטיות',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'העדפות עוגיות',
    readMore: 'קרא עוד',
    close: 'סגור',
    allowAll: 'אפשר הכל',
    denyAll: 'דחה הכל',
    customise: 'התאמה אישית',
  },

  // Persian/Farsi
  fa: {
    title: 'رضایت کوکی',
    description:
      'ما از کوکی ها برای بهتر کردن تجربه مرور شما، نمایش تبلیغات یا محتوای شخصی و تجزیه و تحلیل ترافیک خود استفاده می کنیم. با کلیک کردن بر روی "پذیرش همه"، با استفاده ما از کوکی ها موافقت می کنید.',
    acceptAll: 'پذیرش همه',
    rejectAll: 'رد کردن همه',
    savePreferences: 'ذخیره تنظیمات',
    managePreferences: 'مدیریت تنظیمات',
    necessary: 'ضروری',
    functional: 'کاربردی',
    analytics: 'تجزیه و تحلیل',
    marketing: 'بازاریابی',
    social_media: 'رسانه های اجتماعی',
    necessary_description:
      'کوکی های ضروری مورد نیاز برای عملکرد صحیح وب سایت. اینها نمی تواند غیرفعال شوند.',
    functional_description:
      'کوکی هایی که عملکرد و شخصی سازی وب سایت را بهبود می بخشند.',
    analytics_description:
      'کوکی هایی که برای درک چگونگی استفاده بازدید کنندگان از وب سایت و کمک به بهتر شدن آن استفاده می شوند.',
    marketing_description:
      'کوکی هایی که برای اهداف بازاریابی استفاده می شوند، از جمله ردیابی تبدیل و نمایش تبلیغات.',
    social_media_description:
      'کوکی های پلتفرم های رسانه های اجتماعی برای ردیابی فعالیت شما و نمایش محتوای شخصی.',
    privacyPolicy: 'سیاست حریم خصوصی',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'تنظیمات کوکی',
    readMore: 'بیشتر بخوانید',
    close: 'بستن',
    allowAll: 'اجازه دادن به همه',
    denyAll: 'رد کردن همه',
    customise: 'سفارشی',
  },

  // Urdu
  ur: {
    title: 'کوکی کی رضامندی',
    description:
      'ہم آپ کی براؤزنگ کے تجربے کو بہتر بنانے، ذاتی نوعیت کے اشتہارات یا مواد فراہم کرنے اور ہماری ٹریفک کا تجزیہ کرنے کے لیے کوکیز استعمال کرتے ہیں۔ "تمام کو قبول کریں" پر کلک کرنے سے، آپ ہماری کوکیز کے استعمال پر رضامند ہیں۔',
    acceptAll: 'تمام کو قبول کریں',
    rejectAll: 'تمام کو مسترد کریں',
    savePreferences: 'ترجیحات کو محفوظ کریں',
    managePreferences: 'ترجیحات کو سنبھالیں',
    necessary: 'ضروری',
    functional: 'فعال',
    analytics: 'تجزیاتی',
    marketing: 'تسویق',
    social_media: 'سوشل میڈیا',
    necessary_description:
      'ضروری کوکیز جو ویب سائٹ کے صحیح طریقے سے کام کرنے کے لیے درکار ہیں۔ یہ غیر فعال نہیں کیے جا سکتے۔',
    functional_description:
      'کوکیز جو ویب سائٹ کی فعالیت اور ذاتی نوعیت میں اضافہ کرتے ہیں۔',
    analytics_description:
      'کوکیز جو یہ سمجھنے کے لیے استعمال کی جاتی ہیں کہ زائرین ویب سائٹ کو کیسے استعمال کرتے ہیں اور اسے بہتر بنانے میں مدد کرتے ہیں۔',
    marketing_description:
      'کوکیز جو تسویق کے مقاصد کے لیے استعمال کی جاتی ہیں، بشمول تبدیلی کی تفتیش اور اشتہار کی نمائش۔',
    social_media_description:
      'سوشل میڈیا پلیٹ فارمز سے کوکیز آپ کی سرگرمی کو ٹریک کرنے اور ذاتی نوعیت کے مواد کو ظاہر کرنے کے لیے۔',
    privacyPolicy: 'رازداری کی پالیسی',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'کوکی کی ترجیحات',
    readMore: 'مزید پڑھیں',
    close: 'بند کریں',
    allowAll: 'تمام کو اجازت دیں',
    denyAll: 'تمام کو مسترد کریں',
    customise: 'حسب ضرورت',
  },

  // Swahili
  sw: {
    title: 'Idhini ya Kuki',
    description:
      'Tunatumia kuki za kuboresha uzoefu wako wa kuvinjari, kusambaza matangazo au maudhui yaliyohusu sisi binafsi, na kuchambua trafiki yetu. Kwa kubofya "Kubali Zote", unakubali matumizi yetu ya kuki.',
    acceptAll: 'Kubali Zote',
    rejectAll: 'Kataa Zote',
    savePreferences: 'Hifadhi Mapendeleo',
    managePreferences: 'Dhibiti Mapendeleo',
    necessary: 'Muhimu',
    functional: 'Kazi',
    analytics: 'Uchambuzi',
    marketing: 'Uuzaji',
    social_media: 'Mitandao ya Kijamii',
    necessary_description:
      'Kuki muhimu zinazohitajika kwa toleo kulingana na sahihi. Hizi haziwezi kusambazwa.',
    functional_description:
      'Kuki zinazoboresha utendaji na kubinafsisha toleo.',
    analytics_description:
      'Kuki zinazotumiwa kuelewa jinsi wageni wanavyotumia toleo na kusaidia kuiboresha.',
    marketing_description:
      'Kuki zinazotumiwa kwa madhumuni ya uuzaji, pamoja na ufuatiliaji wa ubadilisho na uonyeshaji wa matangazo.',
    social_media_description:
      'Kuki kutoka kwa mitandao ya kijamii kufuatilia shughuli zako na kuonyesha maudhui yaliyohusu sisi binafsi.',
    privacyPolicy: 'Sera ya Faragha',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Mapendeleo ya Kuki',
    readMore: 'Soma Zaidi',
    close: 'Funga',
    allowAll: 'Ruhusu Zote',
    denyAll: 'Kataa Zote',
    customise: 'Binafsisha',
  },

  // Afrikaans
  af: {
    title: 'Koeksie-toestemming',
    description:
      'Ons gebruik koeksies om jou blaaiervaring te verbeter, persoonlike advertensies of inhoud te bedien en ons verkeer te ontleed. Deur op "Alles aanvaar" te klik, gee jy toestemming vir ons gebruik van koeksies.',
    acceptAll: 'Alles aanvaar',
    rejectAll: 'Alles weier',
    savePreferences: 'Voorkeure stoor',
    managePreferences: 'Voorkeure bestuur',
    necessary: 'Nodig',
    functional: 'Funksioneel',
    analytics: 'Analitieka',
    marketing: 'Bemarking',
    social_media: 'Sosiale media',
    necessary_description:
      'Noodsaaklike koeksies wat nodig is vir die webtuiste om behoorlik te werk. Dit kan nie deaktiveer word nie.',
    functional_description:
      'Koeksies wat die funksionaliteit en persoonlikmaking van die webtuiste verbeter.',
    analytics_description:
      'Koeksies wat gebruik word om te verstaan hoe besoekers die webtuiste gebruik en dit te verbeter.',
    marketing_description:
      'Koeksies wat vir bemarkingsdoeleinde gebruik word, insluitend omskakelingopspooring en advertensievertoning.',
    social_media_description:
      'Koeksies van sosiale mediaplatforms om jou aktiwiteit op te spoor en persoonlike inhoud te vertoon.',
    privacyPolicy: 'Privaatheidsbeleid',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Koeksie-voorkeure',
    readMore: 'Lees meer',
    close: 'Sluit',
    allowAll: 'Alles toegelaat',
    denyAll: 'Alles weier',
    customise: 'Pasmaak',
  },

  // Catalan
  ca: {
    title: 'Consentiment de Galetes',
    description:
      'Utilitzem galetes per a millorar la vostra experiència de navegació, servir publicitat o contingut personalitzat i analitzar el nostre trànsit. En fer clic a "Acceptar tot", consentiu el nostre ús de galetes.',
    acceptAll: 'Acceptar tot',
    rejectAll: 'Rebutjar tot',
    savePreferences: 'Desar preferències',
    managePreferences: 'Gestionar preferències',
    necessary: 'Necessari',
    functional: 'Funcional',
    analytics: 'Analítica',
    marketing: 'Màrqueting',
    social_media: 'Xarxes socials',
    necessary_description:
      'Galetes essencials necessàries per al funcionament correcte del lloc web. Aquestes no es poden desactivar.',
    functional_description:
      'Galetes que milloren la funcionalitat i la personalització del lloc web.',
    analytics_description:
      'Galetes utilitzades per a comprendre com els visitants utilitzen el lloc web i ajudar a millorar-lo.',
    marketing_description:
      'Galetes utilitzades per a fins de màrqueting, inclòs el seguiment de conversions i la visualització de publicitat.',
    social_media_description:
      'Galetes de plataformes de xarxes socials per rastrejar la vostra activitat i mostrar contingut personalitzat.',
    privacyPolicy: 'Política de privacitat',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferències de galetes',
    readMore: 'Més informació',
    close: 'Tancar',
    allowAll: 'Permetre tot',
    denyAll: 'Rebutjar tot',
    customise: 'Personalitzar',
  },

  // Basque
  eu: {
    title: 'Cookien Onespena',
    description:
      'Gaiak erabiltzen ditugu zure nabigazio esperientzia hobetzeko, aldatutako iragarkiak edo edukia zerbitzatzeko eta gure trafikoa aztertzeko. "Guztia Onartu" sakatuz, gure cookie erabilera onartzen duzu.',
    acceptAll: 'Guztia Onartu',
    rejectAll: 'Guztia Ukatu',
    savePreferences: 'Hobespenak Gorde',
    managePreferences: 'Hobespenak Kudeatu',
    necessary: 'Beharrezkoa',
    functional: 'Funtzionala',
    analytics: 'Analitika',
    marketing: 'Marketing',
    social_media: 'Sare Sozialak',
    necessary_description:
      'Webguneak behar bezala funtzionatzeko beharrezkoak diren gaiak. Ezin da desgaitu.',
    functional_description:
      'Webgunearen funtzionalitatea eta pertsonalizazioa hobetzen duten gaiak.',
    analytics_description:
      'Bisitariek webgunea nola erabiltzen duten ulertzeko eta hobetzeko erabiltzen diren gaiak.',
    marketing_description:
      'Marketing helburuetarako erabiltzen diren gaiak, bilakaetaren jarraipena eta iragarkien bistaratze barne.',
    social_media_description:
      'Sare sozialeko plataformaren gaiak zure jarduera jarraitzeko eta pertsonalizatutako edukia bistaratzeko.',
    privacyPolicy: 'Pribatutasun Politika',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Cookien Hobespenak',
    readMore: 'Irakurri Gehiago',
    close: 'Itxi',
    allowAll: 'Baimendu Guztia',
    denyAll: 'Ukatu Guztia',
    customise: 'Pertsonalizatu',
  },

  // Galician
  gl: {
    title: 'Consentimento de Cookies',
    description:
      'Usamos cookies para mellorar a túa experiencia de navegación, servir anuncios ou contido personalizado e analizar o noso tráfico. Ao facer clic en "Aceptar todo", consentes o noso uso de cookies.',
    acceptAll: 'Aceptar todo',
    rejectAll: 'Rexeitar todo',
    savePreferences: 'Gardar preferencias',
    managePreferences: 'Xestionar preferencias',
    necessary: 'Necesario',
    functional: 'Funcional',
    analytics: 'Analítica',
    marketing: 'Marketing',
    social_media: 'Redes sociais',
    necessary_description:
      'Cookies esenciais necesarias para o funcionamento correcto do sitio web. Non se pode desactivar.',
    functional_description:
      'Cookies que melloran a funcionalidade e a personalización do sitio web.',
    analytics_description:
      'Cookies usadas para comprender como usan os visitantes o sitio web e axudar a mellorar.',
    marketing_description:
      'Cookies usadas para fins de marketing, incluíndo o seguimento de conversións e a visualización de anuncios.',
    social_media_description:
      'Cookies das plataformas de redes sociais para rastrexar a túa actividade e mostrar contido personalizado.',
    privacyPolicy: 'Política de privacidade',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Preferencias de Cookies',
    readMore: 'Ler máis',
    close: 'Pechar',
    allowAll: 'Permitir todo',
    denyAll: 'Rexeitar todo',
    customise: 'Personalizar',
  },

  // Lithuanian
  lt: {
    title: 'Slapukų sutikimas',
    description:
      'Naudojame slapukus, kad pagerinti jūsų naršymo patirtį, rodytume suasmenintus skelbimus ar turinį ir analizuotume mūsų srautą. Spustelėję "Sutikti su visais", sutinkate su mūsų slapukų naudojimu.',
    acceptAll: 'Sutikti su visais',
    rejectAll: 'Atmesti visus',
    savePreferences: 'Išsaugoti nustatymus',
    managePreferences: 'Valdyti nustatymus',
    necessary: 'Būtina',
    functional: 'Funkcinis',
    analytics: 'Analitika',
    marketing: 'Rinkodarė',
    social_media: 'Socialinė žiniasklaida',
    necessary_description:
      'Būtini slapukai, reikalingi tinklalapyje tinkamai veikti. Jų negalima išjungti.',
    functional_description:
      'Slapukai, patobulina svetainės funkcionalumą ir suasmeninimą.',
    analytics_description:
      'Slapukai, naudojami norint suprasti, kaip lankytojai naudoja svetainę, ir padėti ją patobulinti.',
    marketing_description:
      'Slapukai, naudojami rinkodaros tikslais, įskaitant konversijų sekimą ir skelbimų rodymo.',
    social_media_description:
      'Socialinės žiniasklaidos platformų slapukai jūsų veiklai stebėti ir suasmeninintam turiniui rodyti.',
    privacyPolicy: 'Privatumo politika',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Slapukų nustatymai',
    readMore: 'Daugiau',
    close: 'Uždaryti',
    allowAll: 'Leisti visiems',
    denyAll: 'Atmesti visus',
    customise: 'Tinkinti',
  },

  // Latvian
  lv: {
    title: 'Sīkdatņu piekrišana',
    description:
      'Mēs izmantojam sīkdatnes, lai uzlabotu jūsu pārlūkošanas pieredzi, rādītu personalizētus reklāmas vai saturu un analizētu mūsu satiksmi. Noklikšķinot uz "Pieņemt visu", jūs piekrītat mūsu sīkdatņu izmantošanai.',
    acceptAll: 'Pieņemt visu',
    rejectAll: 'Noraidīt visu',
    savePreferences: 'Saglabāt preferences',
    managePreferences: 'Pārvaldīt preferences',
    necessary: 'Nepieciešams',
    functional: 'Funkcionāls',
    analytics: 'Analitika',
    marketing: 'Mārketings',
    social_media: 'Sociālie mediji',
    necessary_description:
      'Nepieciešamās sīkdatnes, kas nepieciešamas tīmekļa vietnes pareizai darbībai. Tās nevar atspējot.',
    functional_description:
      'Sīkdatnes, kas uzlabo tīmekļa vietnes funkcionalitāti un personalizāciju.',
    analytics_description:
      'Sīkdatnes, kas tiek izmantotas, lai saprastu, kā apmeklētāji izmanto tīmekļa vietni, un palīdzētu to uzlabot.',
    marketing_description:
      'Sīkdatnes, kas tiek izmantotas mārketinga nolūkiem, ieskaitant konversiju izsekošanu un reklāmu parādīšanu.',
    social_media_description:
      'Sīkdatnes no sociālo mediju platformām jūsu aktivitātes izsekošanai un personalizēta satura parādīšanai.',
    privacyPolicy: 'Privātuma politika',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Sīkdatņu preferences',
    readMore: 'Lasīt vairāk',
    close: 'Aizvērt',
    allowAll: 'Atļaut visu',
    denyAll: 'Noraidīt visu',
    customise: 'Pielāgot',
  },

  // Estonian
  et: {
    title: 'Küpsiste nõusolek',
    description:
      'Kasutame küpsiseid, et parandada teie sirvimiskogemust, serveerida personaliseeritud reklaam- või sisu ja analüüsida meie liiklust. Klõpsates "Nõus kõik", nõustute meie küpsiste kasutamisega.',
    acceptAll: 'Nõus kõik',
    rejectAll: 'Keeldu kõik',
    savePreferences: 'Salvesta eelistused',
    managePreferences: 'Hallitse eelistusi',
    necessary: 'Vajalik',
    functional: 'Funktsionaalne',
    analytics: 'Analüütika',
    marketing: 'Turundus',
    social_media: 'Sotsiaalmeedia',
    necessary_description:
      'Vajalikud küpsised, mis on vajalikud veebisaidi õigeks toimimiseks. Neid ei saa keelata.',
    functional_description:
      'Küpsised, mis parandavad veebisaidi funktsionaalsust ja isikupärastamist.',
    analytics_description:
      'Küpsised, mida kasutatakse selleks, et mõista, kuidas külastajad veebisaiti kasutavad, ja aidata seda parandada.',
    marketing_description:
      'Küpsised, mida kasutatakse turundusotstarbeliselt, sealhulgas konversiooni jälgimine ja kuulutuste kuvamine.',
    social_media_description:
      'Sotsiaalmeedia platvormide küpsised teie tegevuse jälgimiseks ja personaliseeritud sisu kuvamiseks.',
    privacyPolicy: 'Privaatsuspoliitika',
    poweredBy: 'Powered by universal-cookie-consent',
    cookiePreferences: 'Küpsiste eelistused',
    readMore: 'Lugege rohkem',
    close: 'Sule',
    allowAll: 'Luba kõik',
    denyAll: 'Keeldu kõik',
    customise: 'Kohanda',
  },
};

/**
 * Translation manager for handling multilingual support
 */
export class TranslationManager {
  private translations: Map<string, Translations> = new Map();
  private currentLanguage: string = 'en';

  /**
   * Creates a translation manager
   *
   * @param defaultLanguage Default language code (default: 'en')
   */
  constructor(defaultLanguage: string = 'en') {
    this.currentLanguage = defaultLanguage;

    // Register built-in translations
    this.register('en', DEFAULT_TRANSLATIONS);

    for (const [lang, trans] of Object.entries(LANGUAGE_TRANSLATIONS)) {
      this.register(lang, trans);
    }
  }

  /**
   * Registers a new language/translation set
   *
   * @param language Language code
   * @param translations Translation object
   */
  public register(language: string, translations: Translations): void {
    this.translations.set(language, translations);
  }

  /**
   * Sets the current language
   *
   * @param language Language code
   */
  public setLanguage(language: string): void {
    if (this.translations.has(language)) {
      this.currentLanguage = language;
    }
  }

  /**
   * Gets the current language
   *
   * @returns Current language code
   */
  public getLanguage(): string {
    return this.currentLanguage;
  }

  /**
   * Gets a translation by key
   *
   * @param key Translation key
   * @param language Optional language code (uses current if not provided)
   * @returns Translated string
   */
  public t(key: TranslationKey, language?: string): string {
    const lang = language || this.currentLanguage;
    const trans = this.translations.get(lang) || this.translations.get('en');

    if (!trans) {
      return key;
    }

    return trans[key] || DEFAULT_TRANSLATIONS[key] || key;
  }

  /**
   * Gets all translations for a language
   *
   * @param language Language code
   * @returns Translation object or default
   */
  public getTranslations(language?: string): Translations {
    const lang = language || this.currentLanguage;
    return this.translations.get(lang) || DEFAULT_TRANSLATIONS;
  }

  /**
   * Gets all registered languages
   *
   * @returns Array of language codes
   */
  public getAvailableLanguages(): string[] {
    return Array.from(this.translations.keys());
  }
}

/**
 * Global translation manager instance
 */
let translationManager: TranslationManager | null = null;

/**
 * Gets or creates the global translation manager
 *
 * @returns Global translation manager
 */
export function getTranslationManager(): TranslationManager {
  if (!translationManager) {
    translationManager = new TranslationManager();
  }

  return translationManager;
}

/**
 * Helper function to get a translation
 *
 * @param key Translation key
 * @param language Optional language code
 * @returns Translated string
 */
export function t(key: TranslationKey, language?: string): string {
  return getTranslationManager().t(key, language);
}
