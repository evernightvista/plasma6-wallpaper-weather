'use strict';
// 画面内文案（天气卡片、等待提示、预览标签、农历日期）的翻译表。
//
// 语言来源：宿主（host.js）注入的 window.__WWP_LANG（KDE 壁纸插件按系统语言传进来），
// 没有就用 navigator.language。支持 de / fr / ja / ko / zh_CN / zh_TW，其余语言回退英文。
// 用法：I18N.t('card.now')、I18N.date(11, 21)、I18N.wind(0, 3)、I18N.lunar(10, 13, false, false)
(function (root) {
  const T = {
    en: {
      'wx.clear': 'Clear', 'wx.mostlyClear': 'Mostly clear', 'wx.partlyCloudy': 'Partly cloudy', 'wx.overcast': 'Overcast',
      'wx.fog': 'Fog', 'wx.freezingFog': 'Freezing fog',
      'wx.lightDrizzle': 'Light drizzle', 'wx.drizzle': 'Drizzle', 'wx.heavyDrizzle': 'Heavy drizzle', 'wx.freezingDrizzle': 'Freezing drizzle',
      'wx.lightRain': 'Light rain', 'wx.rain': 'Rain', 'wx.heavyRain': 'Heavy rain', 'wx.freezingRain': 'Freezing rain', 'wx.heavyFreezingRain': 'Heavy freezing rain',
      'wx.lightSnow': 'Light snow', 'wx.snow': 'Snow', 'wx.heavySnow': 'Heavy snow', 'wx.snowGrains': 'Snow grains',
      'wx.rainShowers': 'Rain showers', 'wx.heavyRainShowers': 'Heavy rain showers', 'wx.violentRainShowers': 'Violent rain showers',
      'wx.snowShowers': 'Snow showers', 'wx.heavySnowShowers': 'Heavy snow showers',
      'wx.thunderstorm': 'Thunderstorm', 'wx.thunderstormHail': 'Thunderstorm with hail', 'wx.severeThunderstormHail': 'Severe thunderstorm with hail',
      'aqi.excellent': 'Excellent', 'aqi.good': 'Good', 'aqi.light': 'Lightly polluted', 'aqi.moderate': 'Moderately polluted',
      'aqi.heavy': 'Heavily polluted', 'aqi.severe': 'Severely polluted',
      'wind.calm': 'Calm', 'wind.format': '{dir} wind, level {n}',
      'card.now': 'Now', 'card.hour': '{h}:00', 'card.today': 'Today', 'card.tomorrow': 'Tomorrow',
      'card.updated': 'Updated {time}', 'card.currentLocation': 'Current location', 'card.preview': 'Preview · {label}',
      'card.air': 'Air {level} {value}', 'card.feels': 'Feels like {t}°', 'card.humidity': 'Humidity {v}%',
      'card.hiLo': 'High {hi}° Low {lo}°', 'card.sun': 'Sunrise {rise} · Sunset {set}',
      'card.loading': 'Getting the weather…', 'card.unavailable': 'Weather data is temporarily unavailable',
      'src.gps': 'GPS', 'src.ip': 'IP', 'src.manual': 'Manual',
      'preview.clear': 'Clear', 'preview.sunrise': 'Sunrise', 'preview.sunset': 'Sunset', 'preview.night': 'Clear night',
      'preview.partly': 'Partly cloudy', 'preview.cloudy': 'Overcast', 'preview.fog': 'Fog', 'preview.drizzle': 'Drizzle',
      'preview.rain': 'Rain', 'preview.heavy': 'Heavy rain', 'preview.thunder': 'Thunderstorm', 'preview.snow': 'Snow',
      'preview.rainbow': 'Rainbow', 'preview.cny': 'Spring Festival', 'preview.lantern': 'Lantern Festival',
      'preview.dragon': 'Dragon Boat Festival', 'preview.midautumn': 'Mid-Autumn Festival', 'preview.national': 'National Day',
      'preview.newyear': "New Year's Eve", 'preview.xmas': 'Christmas', 'preview.halloween': 'Halloween', 'preview.easter': 'Easter',
      'preview.dayDemo': 'one-day fast-forward',
      'date.format': '{d} {mon}',
    },
    de: {
      'wx.clear': 'Klar', 'wx.mostlyClear': 'Überwiegend klar', 'wx.partlyCloudy': 'Teilweise bewölkt', 'wx.overcast': 'Bedeckt',
      'wx.fog': 'Nebel', 'wx.freezingFog': 'Gefrierender Nebel',
      'wx.lightDrizzle': 'Leichter Nieselregen', 'wx.drizzle': 'Nieselregen', 'wx.heavyDrizzle': 'Starker Nieselregen', 'wx.freezingDrizzle': 'Gefrierender Nieselregen',
      'wx.lightRain': 'Leichter Regen', 'wx.rain': 'Regen', 'wx.heavyRain': 'Starker Regen', 'wx.freezingRain': 'Gefrierender Regen', 'wx.heavyFreezingRain': 'Starker gefrierender Regen',
      'wx.lightSnow': 'Leichter Schneefall', 'wx.snow': 'Schneefall', 'wx.heavySnow': 'Starker Schneefall', 'wx.snowGrains': 'Schneegriesel',
      'wx.rainShowers': 'Regenschauer', 'wx.heavyRainShowers': 'Starke Regenschauer', 'wx.violentRainShowers': 'Heftige Regenschauer',
      'wx.snowShowers': 'Schneeschauer', 'wx.heavySnowShowers': 'Starke Schneeschauer',
      'wx.thunderstorm': 'Gewitter', 'wx.thunderstormHail': 'Gewitter mit Hagel', 'wx.severeThunderstormHail': 'Schweres Gewitter mit Hagel',
      'aqi.excellent': 'Sehr gut', 'aqi.good': 'Gut', 'aqi.light': 'Leicht belastet', 'aqi.moderate': 'Mäßig belastet',
      'aqi.heavy': 'Stark belastet', 'aqi.severe': 'Sehr stark belastet',
      'wind.calm': 'Windstill', 'wind.format': '{dir}wind, Stärke {n}',
      'card.now': 'Jetzt', 'card.hour': '{h} Uhr', 'card.today': 'Heute', 'card.tomorrow': 'Morgen',
      'card.updated': 'Aktualisiert {time}', 'card.currentLocation': 'Aktueller Standort', 'card.preview': 'Vorschau · {label}',
      'card.air': 'Luft {level} {value}', 'card.feels': 'Gefühlt {t}°', 'card.humidity': 'Feuchte {v}%',
      'card.hiLo': 'Höchst {hi}° Tiefst {lo}°', 'card.sun': 'Aufgang {rise} · Untergang {set}',
      'card.loading': 'Wetter wird geladen…', 'card.unavailable': 'Wetterdaten sind vorübergehend nicht verfügbar',
      'src.gps': 'GPS', 'src.ip': 'IP', 'src.manual': 'Manuell',
      'preview.clear': 'Klar', 'preview.sunrise': 'Sonnenaufgang', 'preview.sunset': 'Sonnenuntergang', 'preview.night': 'Klare Nacht',
      'preview.partly': 'Teilweise bewölkt', 'preview.cloudy': 'Bedeckt', 'preview.fog': 'Nebel', 'preview.drizzle': 'Nieselregen',
      'preview.rain': 'Regen', 'preview.heavy': 'Starkregen', 'preview.thunder': 'Gewitter', 'preview.snow': 'Schneefall',
      'preview.rainbow': 'Regenbogen', 'preview.cny': 'Chinesisches Neujahrsfest', 'preview.lantern': 'Laternenfest',
      'preview.dragon': 'Drachenbootfest', 'preview.midautumn': 'Mondfest', 'preview.national': 'Nationalfeiertag (China)',
      'preview.newyear': 'Silvester', 'preview.xmas': 'Weihnachten', 'preview.halloween': 'Halloween', 'preview.easter': 'Ostern',
      'preview.dayDemo': 'Zeitraffer',
      'date.format': '{d}. {mon}',
    },
    fr: {
      'wx.clear': 'Dégagé', 'wx.mostlyClear': 'Plutôt dégagé', 'wx.partlyCloudy': 'Partiellement nuageux', 'wx.overcast': 'Couvert',
      'wx.fog': 'Brouillard', 'wx.freezingFog': 'Brouillard givrant',
      'wx.lightDrizzle': 'Bruine légère', 'wx.drizzle': 'Bruine', 'wx.heavyDrizzle': 'Bruine forte', 'wx.freezingDrizzle': 'Bruine verglaçante',
      'wx.lightRain': 'Pluie faible', 'wx.rain': 'Pluie', 'wx.heavyRain': 'Forte pluie', 'wx.freezingRain': 'Pluie verglaçante', 'wx.heavyFreezingRain': 'Forte pluie verglaçante',
      'wx.lightSnow': 'Neige faible', 'wx.snow': 'Neige', 'wx.heavySnow': 'Forte neige', 'wx.snowGrains': 'Grains de neige',
      'wx.rainShowers': 'Averses de pluie', 'wx.heavyRainShowers': 'Fortes averses de pluie', 'wx.violentRainShowers': 'Averses violentes',
      'wx.snowShowers': 'Averses de neige', 'wx.heavySnowShowers': 'Fortes averses de neige',
      'wx.thunderstorm': 'Orage', 'wx.thunderstormHail': 'Orage avec grêle', 'wx.severeThunderstormHail': 'Orage violent avec grêle',
      'aqi.excellent': 'Excellent', 'aqi.good': 'Bon', 'aqi.light': 'Pollution légère', 'aqi.moderate': 'Pollution modérée',
      'aqi.heavy': 'Pollution forte', 'aqi.severe': 'Pollution très forte',
      'wind.calm': 'Calme', 'wind.format': 'Vent {dir}, force {n}',
      'card.now': 'Maint.', 'card.hour': '{h} h', 'card.today': 'Auj.', 'card.tomorrow': 'Demain',
      'card.updated': 'Mis à jour à {time}', 'card.currentLocation': 'Position actuelle', 'card.preview': 'Aperçu · {label}',
      'card.air': 'Air {level} {value}', 'card.feels': 'Ressenti {t}°', 'card.humidity': 'Humidité {v}%',
      'card.hiLo': 'Max {hi}° Min {lo}°', 'card.sun': 'Lever {rise} · Coucher {set}',
      'card.loading': 'Récupération de la météo…', 'card.unavailable': 'Données météo temporairement indisponibles',
      'src.gps': 'GPS', 'src.ip': 'IP', 'src.manual': 'Manuel',
      'preview.clear': 'Dégagé', 'preview.sunrise': 'Lever du soleil', 'preview.sunset': 'Coucher du soleil', 'preview.night': 'Nuit claire',
      'preview.partly': 'Partiellement nuageux', 'preview.cloudy': 'Couvert', 'preview.fog': 'Brouillard', 'preview.drizzle': 'Bruine',
      'preview.rain': 'Pluie', 'preview.heavy': 'Forte pluie', 'preview.thunder': 'Orage', 'preview.snow': 'Neige',
      'preview.rainbow': 'Arc-en-ciel', 'preview.cny': 'Nouvel An chinois', 'preview.lantern': 'Fête des lanternes',
      'preview.dragon': 'Fête des bateaux-dragons', 'preview.midautumn': 'Fête de la mi-automne', 'preview.national': 'Fête nationale',
      'preview.newyear': 'Saint-Sylvestre', 'preview.xmas': 'Noël', 'preview.halloween': 'Halloween', 'preview.easter': 'Pâques',
      'preview.dayDemo': 'Journée en accéléré',
      'date.format': '{d} {mon}',
    },
    ja: {
      'wx.clear': '晴れ', 'wx.mostlyClear': 'おおむね晴れ', 'wx.partlyCloudy': '晴れ時々曇り', 'wx.overcast': '曇り',
      'wx.fog': '霧', 'wx.freezingFog': '着氷性の霧',
      'wx.lightDrizzle': '弱い霧雨', 'wx.drizzle': '霧雨', 'wx.heavyDrizzle': '強い霧雨', 'wx.freezingDrizzle': '着氷性の霧雨',
      'wx.lightRain': '弱い雨', 'wx.rain': '雨', 'wx.heavyRain': '強い雨', 'wx.freezingRain': '着氷性の雨', 'wx.heavyFreezingRain': '強い着氷性の雨',
      'wx.lightSnow': '弱い雪', 'wx.snow': '雪', 'wx.heavySnow': '強い雪', 'wx.snowGrains': '霧雪',
      'wx.rainShowers': 'にわか雨', 'wx.heavyRainShowers': '強いにわか雨', 'wx.violentRainShowers': '激しいにわか雨',
      'wx.snowShowers': 'にわか雪', 'wx.heavySnowShowers': '強いにわか雪',
      'wx.thunderstorm': '雷雨', 'wx.thunderstormHail': '雷雨とひょう', 'wx.severeThunderstormHail': '激しい雷雨とひょう',
      'aqi.excellent': '優', 'aqi.good': '良', 'aqi.light': '軽度汚染', 'aqi.moderate': '中度汚染',
      'aqi.heavy': '重度汚染', 'aqi.severe': '深刻汚染',
      'wind.calm': '無風', 'wind.format': '{dir}の風 風力{n}',
      'card.now': '現在', 'card.hour': '{h}時', 'card.today': '今日', 'card.tomorrow': '明日',
      'card.updated': '{time} 更新', 'card.currentLocation': '現在地', 'card.preview': 'プレビュー · {label}',
      'card.air': '空気 {level} {value}', 'card.feels': '体感 {t}°', 'card.humidity': '湿度 {v}%',
      'card.hiLo': '最高 {hi}° 最低 {lo}°', 'card.sun': '日の出 {rise} · 日の入り {set}',
      'card.loading': '天気を取得しています…', 'card.unavailable': '天気データを表示できません',
      'src.gps': 'GPS', 'src.ip': 'IP', 'src.manual': '手動',
      'preview.clear': '晴れ', 'preview.sunrise': '日の出', 'preview.sunset': '日の入り', 'preview.night': '晴れた夜',
      'preview.partly': '晴れ時々曇り', 'preview.cloudy': '曇り', 'preview.fog': '霧', 'preview.drizzle': '霧雨',
      'preview.rain': '雨', 'preview.heavy': '大雨', 'preview.thunder': '雷雨', 'preview.snow': '雪',
      'preview.rainbow': '虹', 'preview.cny': '春節', 'preview.lantern': '元宵節',
      'preview.dragon': '端午節', 'preview.midautumn': '中秋節', 'preview.national': '国慶節',
      'preview.newyear': '大みそか', 'preview.xmas': 'クリスマス', 'preview.halloween': 'ハロウィン', 'preview.easter': 'イースター',
      'preview.dayDemo': '1 日の早送り',
      'date.format': '{m}月{d}日',
    },
    ko: {
      'wx.clear': '맑음', 'wx.mostlyClear': '대체로 맑음', 'wx.partlyCloudy': '부분적으로 흐림', 'wx.overcast': '흐림',
      'wx.fog': '안개', 'wx.freezingFog': '착빙 안개',
      'wx.lightDrizzle': '약한 이슬비', 'wx.drizzle': '이슬비', 'wx.heavyDrizzle': '강한 이슬비', 'wx.freezingDrizzle': '어는 이슬비',
      'wx.lightRain': '약한 비', 'wx.rain': '비', 'wx.heavyRain': '강한 비', 'wx.freezingRain': '어는 비', 'wx.heavyFreezingRain': '강한 어는 비',
      'wx.lightSnow': '약한 눈', 'wx.snow': '눈', 'wx.heavySnow': '많은 눈', 'wx.snowGrains': '싸락눈',
      'wx.rainShowers': '소나기', 'wx.heavyRainShowers': '강한 소나기', 'wx.violentRainShowers': '매우 강한 소나기',
      'wx.snowShowers': '눈 소나기', 'wx.heavySnowShowers': '강한 눈 소나기',
      'wx.thunderstorm': '뇌우', 'wx.thunderstormHail': '우박을 동반한 뇌우', 'wx.severeThunderstormHail': '강한 우박 동반 뇌우',
      'aqi.excellent': '최상', 'aqi.good': '좋음', 'aqi.light': '경미한 오염', 'aqi.moderate': '보통 오염',
      'aqi.heavy': '심한 오염', 'aqi.severe': '매우 심한 오염',
      'wind.calm': '무풍', 'wind.format': '{dir}풍 {n}단계',
      'card.now': '지금', 'card.hour': '{h}시', 'card.today': '오늘', 'card.tomorrow': '내일',
      'card.updated': '{time} 업데이트', 'card.currentLocation': '현재 위치', 'card.preview': '미리 보기 · {label}',
      'card.air': '대기 {level} {value}', 'card.feels': '체감 {t}°', 'card.humidity': '습도 {v}%',
      'card.hiLo': '최고 {hi}° 최저 {lo}°', 'card.sun': '일출 {rise} · 일몰 {set}',
      'card.loading': '날씨를 가져오는 중…', 'card.unavailable': '날씨 데이터를 표시할 수 없습니다',
      'src.gps': 'GPS', 'src.ip': 'IP', 'src.manual': '수동',
      'preview.clear': '맑음', 'preview.sunrise': '일출', 'preview.sunset': '일몰', 'preview.night': '맑은 밤',
      'preview.partly': '부분적으로 흐림', 'preview.cloudy': '흐림', 'preview.fog': '안개', 'preview.drizzle': '이슬비',
      'preview.rain': '비', 'preview.heavy': '폭우', 'preview.thunder': '뇌우', 'preview.snow': '눈',
      'preview.rainbow': '무지개', 'preview.cny': '춘절', 'preview.lantern': '정월 대보름',
      'preview.dragon': '단오절', 'preview.midautumn': '추석', 'preview.national': '국경절',
      'preview.newyear': '섣달그믐', 'preview.xmas': '크리스마스', 'preview.halloween': '핼러윈', 'preview.easter': '부활절',
      'preview.dayDemo': '하루 빨리 감기',
      'date.format': '{m}월 {d}일',
    },
    zh_CN: {
      'wx.clear': '晴', 'wx.mostlyClear': '晴间多云', 'wx.partlyCloudy': '多云', 'wx.overcast': '阴',
      'wx.fog': '雾', 'wx.freezingFog': '冻雾',
      'wx.lightDrizzle': '小毛毛雨', 'wx.drizzle': '毛毛雨', 'wx.heavyDrizzle': '大毛毛雨', 'wx.freezingDrizzle': '冻毛毛雨',
      'wx.lightRain': '小雨', 'wx.rain': '中雨', 'wx.heavyRain': '大雨', 'wx.freezingRain': '冻雨', 'wx.heavyFreezingRain': '强冻雨',
      'wx.lightSnow': '小雪', 'wx.snow': '中雪', 'wx.heavySnow': '大雪', 'wx.snowGrains': '米雪',
      'wx.rainShowers': '阵雨', 'wx.heavyRainShowers': '强阵雨', 'wx.violentRainShowers': '暴雨',
      'wx.snowShowers': '阵雪', 'wx.heavySnowShowers': '强阵雪',
      'wx.thunderstorm': '雷阵雨', 'wx.thunderstormHail': '雷阵雨伴冰雹', 'wx.severeThunderstormHail': '强雷暴伴冰雹',
      'aqi.excellent': '优', 'aqi.good': '良', 'aqi.light': '轻度污染', 'aqi.moderate': '中度污染',
      'aqi.heavy': '重度污染', 'aqi.severe': '严重污染',
      'wind.calm': '无风', 'wind.format': '{dir}风 {n}级',
      'card.now': '现在', 'card.hour': '{h}时', 'card.today': '今天', 'card.tomorrow': '明天',
      'card.updated': '{time} 更新', 'card.currentLocation': '当前位置', 'card.preview': '预览 · {label}',
      'card.air': '空气 {level} {value}', 'card.feels': '体感 {t}°', 'card.humidity': '湿度 {v}%',
      'card.hiLo': '最高 {hi}° 最低 {lo}°', 'card.sun': '日出 {rise} · 日落 {set}',
      'card.loading': '正在获取天气…', 'card.unavailable': '天气数据暂时无法显示',
      'src.gps': '定位', 'src.ip': 'IP 定位', 'src.manual': '手动',
      'preview.clear': '晴天', 'preview.sunrise': '日出', 'preview.sunset': '日落', 'preview.night': '晴夜',
      'preview.partly': '多云', 'preview.cloudy': '阴天', 'preview.fog': '雾', 'preview.drizzle': '毛毛雨',
      'preview.rain': '中雨', 'preview.heavy': '暴雨', 'preview.thunder': '雷阵雨', 'preview.snow': '雪',
      'preview.rainbow': '雨后彩虹', 'preview.cny': '春节', 'preview.lantern': '元宵节',
      'preview.dragon': '端午节', 'preview.midautumn': '中秋节', 'preview.national': '国庆节',
      'preview.newyear': '跨年', 'preview.xmas': '圣诞节', 'preview.halloween': '万圣节', 'preview.easter': '复活节',
      'preview.dayDemo': '一天快进',
      'date.format': '{m}月{d}日',
    },
    zh_TW: {
      'wx.clear': '晴', 'wx.mostlyClear': '晴時多雲', 'wx.partlyCloudy': '多雲', 'wx.overcast': '陰',
      'wx.fog': '霧', 'wx.freezingFog': '凍霧',
      'wx.lightDrizzle': '小毛毛雨', 'wx.drizzle': '毛毛雨', 'wx.heavyDrizzle': '大毛毛雨', 'wx.freezingDrizzle': '凍毛毛雨',
      'wx.lightRain': '小雨', 'wx.rain': '中雨', 'wx.heavyRain': '大雨', 'wx.freezingRain': '凍雨', 'wx.heavyFreezingRain': '強凍雨',
      'wx.lightSnow': '小雪', 'wx.snow': '中雪', 'wx.heavySnow': '大雪', 'wx.snowGrains': '米雪',
      'wx.rainShowers': '陣雨', 'wx.heavyRainShowers': '強陣雨', 'wx.violentRainShowers': '豪雨',
      'wx.snowShowers': '陣雪', 'wx.heavySnowShowers': '強陣雪',
      'wx.thunderstorm': '雷陣雨', 'wx.thunderstormHail': '雷陣雨伴冰雹', 'wx.severeThunderstormHail': '強雷暴伴冰雹',
      'aqi.excellent': '優', 'aqi.good': '良', 'aqi.light': '輕度污染', 'aqi.moderate': '中度污染',
      'aqi.heavy': '重度污染', 'aqi.severe': '嚴重污染',
      'wind.calm': '無風', 'wind.format': '{dir}風 {n}級',
      'card.now': '現在', 'card.hour': '{h}時', 'card.today': '今天', 'card.tomorrow': '明天',
      'card.updated': '{time} 更新', 'card.currentLocation': '目前位置', 'card.preview': '預覽 · {label}',
      'card.air': '空氣 {level} {value}', 'card.feels': '體感 {t}°', 'card.humidity': '濕度 {v}%',
      'card.hiLo': '最高 {hi}° 最低 {lo}°', 'card.sun': '日出 {rise} · 日落 {set}',
      'card.loading': '正在取得天氣…', 'card.unavailable': '天氣資料暫時無法顯示',
      'src.gps': '定位', 'src.ip': 'IP 定位', 'src.manual': '手動',
      'preview.clear': '晴天', 'preview.sunrise': '日出', 'preview.sunset': '日落', 'preview.night': '晴夜',
      'preview.partly': '多雲', 'preview.cloudy': '陰天', 'preview.fog': '霧', 'preview.drizzle': '毛毛雨',
      'preview.rain': '中雨', 'preview.heavy': '豪雨', 'preview.thunder': '雷陣雨', 'preview.snow': '雪',
      'preview.rainbow': '雨後彩虹', 'preview.cny': '春節', 'preview.lantern': '元宵節',
      'preview.dragon': '端午節', 'preview.midautumn': '中秋節', 'preview.national': '國慶日',
      'preview.newyear': '跨年', 'preview.xmas': '聖誕節', 'preview.halloween': '萬聖節', 'preview.easter': '復活節',
      'preview.dayDemo': '一天快轉',
      'date.format': '{m}月{d}日',
    },
  };

  const MONTHS = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
    fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  };
  const WEEK_SHORT = {
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    fr: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
    ja: ['日', '月', '火', '水', '木', '金', '土'],
    ko: ['일', '월', '화', '수', '목', '금', '토'],
    zh_CN: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    zh_TW: ['週日', '週一', '週二', '週三', '週四', '週五', '週六'],
  };
  const WEEK_LONG = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    ja: ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'],
    ko: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
    zh_CN: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    zh_TW: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  };
  const DIRS = {
    en: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    de: ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'],
    fr: ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'],
    ja: ['北', '北東', '東', '南東', '南', '南西', '西', '北西'],
    ko: ['북', '북동', '동', '남동', '남', '남서', '서', '북서'],
    zh_CN: ['北', '东北', '东', '东南', '南', '西南', '西', '西北'],
    zh_TW: ['北', '東北', '東', '東南', '南', '西南', '西', '西北'],
  };
  const CN_MON = {
    zh_CN: ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'],
    zh_TW: ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '臘'],
  };
  const CN_TEN = ['初', '十', '廿', '三'];
  const CN_ONE = ['十', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

  function norm(tag) {
    const s = String(tag || '').replace('_', '-').toLowerCase();
    if (s.indexOf('zh') === 0) return /tw|hk|hant|mo/.test(s) ? 'zh_TW' : 'zh_CN';
    if (s.indexOf('de') === 0) return 'de';
    if (s.indexOf('fr') === 0) return 'fr';
    if (s.indexOf('ja') === 0) return 'ja';
    if (s.indexOf('ko') === 0) return 'ko';
    return 'en';
  }
  const HTML_LANG = { en: 'en', de: 'de', fr: 'fr', ja: 'ja', ko: 'ko', zh_CN: 'zh-CN', zh_TW: 'zh-TW' };

  const guess = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';
  let lang = norm(root.__WWP_LANG || guess);

  function t(key, vars) {
    const table = T[lang] || T.en;
    let s = table[key] != null ? table[key] : T.en[key] != null ? T.en[key] : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] == null ? m : vars[k]);
    return s;
  }
  function date(m, d) {
    return t('date.format', { m: m, d: d, mon: (MONTHS[lang] || MONTHS.en)[m - 1] });
  }
  function weekday(i, long) {
    return (long ? WEEK_LONG : WEEK_SHORT)[lang][i] || '';
  }
  function wind(i, level) {
    return level <= 0 ? t('wind.calm') : t('wind.format', { dir: DIRS[lang][i], n: level });
  }
  function lunar(m, d, leap, standalone) {
    if (lang === 'zh_CN' || lang === 'zh_TW') {
      const day = d === 10 ? '初十' : d === 20 ? '二十' : d === 30 ? '三十' : CN_TEN[Math.floor(d / 10)] + CN_ONE[d % 10];
      return (standalone ? (lang === 'zh_TW' ? '農曆' : '农历') : '') + (leap ? (lang === 'zh_TW' ? '閏' : '闰') : '')
        + CN_MON[lang][m - 1] + '月' + day;
    }
    if (lang === 'ja') return '旧暦' + (leap ? '閏' : '') + m + '月' + d + '日';
    if (lang === 'ko') return '음력 ' + (leap ? '윤' : '') + m + '월 ' + d + '일';
    if (lang === 'de') return (standalone ? 'Mondkalender ' : 'Mond ') + d + '.' + m + '.';
    if (lang === 'fr') return (standalone ? 'Calendrier lunaire ' : 'Lune ') + d + '/' + m;
    return 'Lunar ' + m + '/' + d;
  }
  function setLang(tag) {
    lang = norm(tag);
    if (typeof document !== 'undefined' && document.documentElement) document.documentElement.lang = HTML_LANG[lang];
    if (root.WW_FONT) root.WW_FONT.apply(lang);   // 换语言后重新决定要不要用 MiSans
  }

  setLang(lang);

  root.I18N = {
    t, date, weekday, wind, lunar, setLang,
    air: (level, value) => t('card.air', { level: level, value: value }),
    feels: v => t('card.feels', { t: v }),
    humidity: v => t('card.humidity', { v: v }),
    hiLo: (hi, lo) => t('card.hiLo', { hi: hi, lo: lo }),
    sun: (rise, set) => t('card.sun', { rise: rise, set: set }),
    hour: h => t('card.hour', { h: h }),
    updated: time => t('card.updated', { time: time }),
    preview: label => t('card.preview', { label: label }),
    get lang() { return lang; },
  };
})(typeof window !== 'undefined' ? window : globalThis);
