/*
 * @file wui-format-0.8.js
 * @class WUIFormat
 * @version 0.8
 * @author Sergio E. Belmar V. (wuijs.project@gmail.com)
 * @copyright Sergio E. Belmar V. (wuijs.project@gmail.com)
 */

class WUIFormat {

	static version = "0.8";
	static #defaults = {
		number: {
			numberPrefix: "",
			numberSufix: "",
			thousandsSeparator: ",",
			decimalLength: "auto",
			decimalSeparator: "."
		},
		string: {
			emailListSeparator: ",",
			phoneLength: 10,
			phoneListSeparator: ",",
			urlListSeparator: ","
		},
		date: {
			utc: false,
			locale: "en-US",
			dateFormat: "yyyy-mm-dd",
			timeFormat: "hh:MM:ss",
			datetimeFormat: "yyyy-mm-dd hh:MM:ss",
			formatDelimiters: ["[", "]"]
		}
	};
	static #data = {
		tlds: ("" // http://data.iana.org/TLD/tlds-alpha-by-domain.txt, 20260602
				+ " AAA AARP ABB ABBOTT ABBVIE ABC ABLE ABOGADO ABUDHABI AC ACADEMY ACCENTURE ACCOUNTANT ACCOUNTANTS ACO ACTOR AD ADS ADULT AE AEG AERO AETNA AF AFL AFRICA AG AGAKHAN AGENCY AI AIG AIRBUS AIRFORCE AIRTEL AKDN AL ALIBABA ALIPAY ALLFINANZ ALLSTATE ALLY ALSACE ALSTOM AM AMAZON AMERICANEXPRESS AMERICANFAMILY AMEX AMFAM AMICA AMSTERDAM ANALYTICS ANDROID ANQUAN ANZ AO AOL APARTMENTS APP APPLE AQ AQUARELLE AR ARAB ARAMCO ARCHI ARMY ARPA ART ARTE AS ASDA ASIA ASSOCIATES AT ATHLETA ATTORNEY AU AUCTION AUDI AUDIBLE AUDIO AUSPOST AUTHOR AUTO AUTOS AW AWS AX AXA AZ AZURE"
				+ " BA BABY BAIDU BANAMEX BAND BANK BAR BARCELONA BARCLAYCARD BARCLAYS BAREFOOT BARGAINS BASEBALL BASKETBALL BAUHAUS BAYERN BB BBC BBT BBVA BCG BCN BD BE BEATS BEAUTY BEER BERLIN BEST BESTBUY BET BF BG BH BHARTI BI BIBLE BID BIKE BING BINGO BIO BIZ BJ BLACK BLACKFRIDAY BLOCKBUSTER BLOG BLOOMBERG BLUE BM BMS BMW BN BNPPARIBAS BO BOATS BOEHRINGER BOFA BOM BOND BOO BOOK BOOKING BOSCH BOSTIK BOSTON BOT BOUTIQUE BOX BR BRADESCO BRIDGESTONE BROADWAY BROKER BROTHER BRUSSELS BS BT BUILD BUILDERS BUSINESS BUY BUZZ BV BW BY BZ BZH"
				+ " CA CAB CAFE CAL CALL CALVINKLEIN CAM CAMERA CAMP CANON CAPETOWN CAPITAL CAPITALONE CAR CARAVAN CARDS CARE CAREER CAREERS CARS CASA CASE CASH CASINO CAT CATERING CATHOLIC CBA CBN CBRE CC CD CENTER CEO CERN CF CFA CFD CG CH CHANEL CHANNEL CHARITY CHASE CHAT CHEAP CHINTAI CHRISTMAS CHROME CHURCH CI CIPRIANI CIRCLE CISCO CITADEL CITI CITIC CITY CK CL CLAIMS CLEANING CLICK CLINIC CLINIQUE CLOTHING CLOUD CLUB CLUBMED CM CN CO COACH CODES COFFEE COLLEGE COLOGNE COM COMMBANK COMMUNITY COMPANY COMPARE COMPUTER COMSEC CONDOS CONSTRUCTION CONSULTING CONTACT CONTRACTORS COOKING COOL COOP CORSICA COUNTRY COUPON COUPONS COURSES CPA CR CREDIT CREDITCARD CREDITUNION CRICKET CROWN CRS CRUISE CRUISES CU CUISINELLA CV CW CX CY CYMRU CYOU CZ"
				+ " DAD DANCE DATA DATE DATING DATSUN DAY DCLK DDS DE DEAL DEALER DEALS DEGREE DELIVERY DELL DELOITTE DELTA DEMOCRAT DENTAL DENTIST DESI DESIGN DEV DHL DIAMONDS DIET DIGITAL DIRECT DIRECTORY DISCOUNT DISCOVER DISH DIY DJ DK DM DNP DO DOCS DOCTOR DOG DOMAINS DOT DOWNLOAD DRIVE DTV DUBAI DUPONT DURBAN DVAG DVR DZ"
				+ " EARTH EAT EC ECO EDEKA EDU EDUCATION EE EG EMAIL EMERCK ENERGY ENGINEER ENGINEERING ENTERPRISES EPSON EQUIPMENT ER ERICSSON ERNI ES ESQ ESTATE ET EU EUROVISION EUS EVENTS EXCHANGE EXPERT EXPOSED EXPRESS EXTRASPACE"
				+ " FAGE FAIL FAIRWINDS FAITH FAMILY FAN FANS FARM FARMERS FASHION FAST FEDEX FEEDBACK FERRARI FERRERO FI FIDELITY FIDO FILM FINAL FINANCE FINANCIAL FIRE FIRESTONE FIRMDALE FISH FISHING FIT FITNESS FJ FK FLICKR FLIGHTS FLIR FLORIST FLOWERS FLY FM FO FOO FOOD FOOTBALL FORD FOREX FORSALE FORUM FOUNDATION FOX FR FREE FRESENIUS FRL FROGANS FRONTIER FTR FUJITSU FUN FUND FURNITURE FUTBOL FYI"
				+ " GA GAL GALLERY GALLO GALLUP GAME GAMES GAP GARDEN GAY GB GBIZ GD GDN GE GEA GENT GENTING GEORGE GF GG GGEE GH GI GIFT GIFTS GIVES GIVING GL GLASS GLE GLOBAL GLOBO GM GMAIL GMBH GMO GMX GN GODADDY GOLD GOLDPOINT GOLF GOODYEAR GOOG GOOGLE GOP GOT GOV GP GQ GR GRAINGER GRAPHICS GRATIS GREEN GRIPE GROCERY GROUP GS GT GU GUCCI GUGE GUIDE GUITARS GURU GW GY"
				+ " HAIR HAMBURG HANGOUT HAUS HBO HDFC HDFCBANK HEALTH HEALTHCARE HELP HELSINKI HERE HERMES HIPHOP HISAMITSU HITACHI HIV HK HKT HM HN HOCKEY HOLDINGS HOLIDAY HOMEDEPOT HOMEGOODS HOMES HOMESENSE HONDA HORSE HOSPITAL HOST HOSTING HOT HOTELS HOTMAIL HOUSE HOW HR HSBC HT HU HUGHES HYATT HYUNDAI"
				+ " IBM ICBC ICE ICU ID IE IEEE IFM IKANO IL IM IMAMAT IMDB IMMO IMMOBILIEN IN INC INDUSTRIES INFINITI INFO ING INK INSTITUTE INSURANCE INSURE INT INTERNATIONAL INTUIT INVESTMENTS IO IPIRANGA IQ IR IRISH IS ISMAILI IST ISTANBUL IT ITAU ITV"
				+ " JAGUAR JAVA JCB JE JEEP JETZT JEWELRY JIO JLL JM JMP JNJ JO JOBS JOBURG JOT JOY JP JPMORGAN JPRS JUEGOS JUNIPER"
				+ " KAUFEN KDDI KE KERRYHOTELS KERRYPROPERTIES KFH KG KH KI KIA KIDS KIM KINDLE KITCHEN KIWI KM KN KOELN KOMATSU KOSHER KP KPMG KPN KR KRD KRED KUOKGROUP KW KY KYOTO KZ"
				+ " LA LACAIXA LAMBORGHINI LAMER LAND LANDROVER LANXESS LASALLE LAT LATINO LATROBE LAW LAWYER LB LC LDS LEASE LECLERC LEFRAK LEGAL LEGO LEXUS LGBT LI LIDL LIFE LIFEINSURANCE LIFESTYLE LIGHTING LIKE LILLY LIMITED LIMO LINCOLN LINK LIVE LIVING LK LLC LLP LOAN LOANS LOCKER LOCUS LOL LONDON LOTTE LOTTO LOVE LPL LPLFINANCIAL LR LS LT LTD LTDA LU LUNDBECK LUXE LUXURY LV LY"
				+ " MA MADRID MAIF MAISON MAKEUP MAN MANAGEMENT MANGO MAP MARKET MARKETING MARKETS MARRIOTT MARSHALLS MATTEL MBA MC MCKINSEY MD ME MED MEDIA MEET MELBOURNE MEME MEMORIAL MEN MENU MERCK MERCKMSD MG MH MIAMI MICROSOFT MIL MINI MINT MIT MITSUBISHI MK ML MLB MLS MM MMA MN MO MOBI MOBILE MODA MOE MOI MOM MONASH MONEY MONSTER MORMON MORTGAGE MOSCOW MOTO MOTORCYCLES MOV MOVIE MP MQ MR MS MSD MT MTN MTR MU MUSEUM MUSIC MV MW MX MY MZ"
				+ " NA NAB NAGOYA NAME NAVY NBA NC NE NEC NET NETBANK NETFLIX NETWORK NEUSTAR NEW NEWS NEXT NEXTDIRECT NEXUS NF NFL NG NGO NHK NI NICO NIKE NIKON NINJA NISSAN NISSAY NL NO NOKIA NORTON NOW NOWRUZ NOWTV NP NR NRA NRW NTT NU NYC NZ"
				+ " OBI OBSERVER OFFICE OKINAWA OLAYAN OLAYANGROUP OLLO OM OMEGA ONE ONG ONL ONLINE OOO OPEN ORACLE ORANGE ORG ORGANIC ORIGINS OSAKA OTSUKA OTT OVH"
				+ " PA PAGE PANASONIC PARIS PARS PARTNERS PARTS PARTY PAY PCCW PE PET PF PFIZER PG PH PHARMACY PHD PHILIPS PHONE PHOTO PHOTOGRAPHY PHOTOS PHYSIO PICS PICTET PICTURES PID PIN PING PINK PIONEER PIZZA PK PL PLACE PLAY PLAYSTATION PLUMBING PLUS PM PN PNC POHL POKER POLITIE PORN POST PR PRAXI PRESS PRIME PRO PROD PRODUCTIONS PROF PROGRESSIVE PROMO PROPERTIES PROPERTY PROTECTION PRU PRUDENTIAL PS PT PUB PW PWC PY"
				+ " QA QPON QUEBEC QUEST"
				+ " RACING RADIO RE READ REALESTATE REALTOR REALTY RECIPES RED REDUMBRELLA REHAB REISE REISEN REIT RELIANCE REN RENT RENTALS REPAIR REPORT REPUBLICAN REST RESTAURANT REVIEW REVIEWS REXROTH RICH RICHARDLI RICOH RIL RIO RIP RO ROCKS RODEO ROGERS ROOM RS RSVP RU RUGBY RUHR RUN RW RWE RYUKYU"
				+ " SA SAARLAND SAFE SAFETY SAKURA SALE SALON SAMSCLUB SAMSUNG SANDVIK SANDVIKCOROMANT SANOFI SAP SARL SAS SAVE SAXO SB SBI SBS SC SCB SCHAEFFLER SCHMIDT SCHOLARSHIPS SCHOOL SCHULE SCHWARZ SCIENCE SCOT SD SE SEARCH SEAT SECURE SECURITY SEEK SELECT SENER SERVICES SEVEN SEW SEX SEXY SFR SG SH SHANGRILA SHARP SHELL SHIA SHIKSHA SHOES SHOP SHOPPING SHOUJI SHOW SI SILK SINA SINGLES SITE SJ SK SKI SKIN SKY SKYPE SL SLING SM SMART SMILE SN SNCF SO SOCCER SOCIAL SOFTBANK SOFTWARE SOHU SOLAR SOLUTIONS SONG SONY SOY SPA SPACE SPORT SPOT SR SRL SS ST STADA STAPLES STAR STATEBANK STATEFARM STC STCGROUP STOCKHOLM STORAGE STORE STREAM STUDIO STUDY STYLE SU SUCKS SUPPLIES SUPPLY SUPPORT SURF SURGERY SUZUKI SV SWATCH SWISS SX SY SYDNEY SYSTEMS SZ"
				+ " TAB TAIPEI TALK TAOBAO TARGET TATAMOTORS TATAR TATTOO TAX TAXI TC TCI TD TDK TEAM TECH TECHNOLOGY TEL TEMASEK TENNIS TEVA TF TG TH THD THEATER THEATRE TIAA TICKETS TIENDA TIPS TIRES TIROL TJ TJMAXX TJX TK TKMAXX TL TM TMALL TN TO TODAY TOKYO TOOLS TOP TORAY TOSHIBA TOTAL TOURS TOWN TOYOTA TOYS TR TRADE TRADING TRAINING TRAVEL TRAVELERS TRAVELERSINSURANCE TRUST TRV TT TUBE TUI TUNES TUSHU TV TVS TW TZ"
				+ " UA UBANK UBS UG UK UNICOM UNIVERSITY UNO UOL UPS US UY UZ"
				+ " VA VACATIONS VANA VANGUARD VC VE VEGAS VENTURES VERISIGN VERSICHERUNG VET VG VI VIAJES VIDEO VIG VIKING VILLAS VIN VIP VIRGIN VISA VISION VIVA VIVO VLAANDEREN VN VODKA VOLVO VOTE VOTING VOTO VOYAGE VU"
				+ " WALES WALMART WALTER WANG WANGGOU WATCH WATCHES WEATHER WEATHERCHANNEL WEBCAM WEBER WEBSITE WED WEDDING WEIBO WEIR WF WHOSWHO WIEN WIKI WILLIAMHILL WIN WINDOWS WINE WINNERS WME WOODSIDE WORK WORKS WORLD WOW WS WTC WTF"
				+ " XBOX XEROX XIHUAN XIN XXX XYZ"
				+ " YACHTS YAHOO YAMAXUN YANDEX YE YODOBASHI YOGA YOKOHAMA YOU YOUTUBE YT YUN"
				+ " ZA ZAPPOS ZARA ZERO ZIP ZM ZONE ZUERICH ZW"
			).trim().toLowerCase().split(/\s+/),
		locales: ("" // https://gist.github.com/eddieoz/63d839c8a20ef508cfa4fa9562632a21 20250617
				+ " af af-ZA ar ar-AE ar-BH ar-DZ ar-EG ar-IQ ar-JO ar-KW ar-LB ar-LY ar-MA ar-OM ar-QA ar-SA ar-SY ar-TN ar-YE az az-AZ az-AZ"
				+ " be be-BY bg bg-BG bs-BA"
				+ " ca ca-ES cs cs-CZ cy cy-GB"
				+ " da da-DK de de-AT de-CH de-DE de-LI de-LU dv dv-MV"
				+ " el el-GR en en-AU en-BZ en-CA en-CB en-GB en-IE en-JM en-NZ en-PH en-TT en-US en-ZA en-ZW eo es es-AR es-BO es-CL es-CO es-CR es-DO es-EC es-ES es-ES es-GT es-HN es-MX es-NI es-PA es-PE es-PR es-PY es-SV es-UY es-VE et et-EE eu eu-ES"
				+ " fa fa-IR fi fi-FI fo fo-FO fr fr-BE fr-CA fr-CH fr-FR fr-LU fr-MC"
				+ " gl gl-ES gu gu-IN"
				+ " he he-IL hi hi-IN hr hr-BA hr-HR hu hu-HU hy hy-AM"
				+ " id id-ID is is-IS it it-CH it-IT"
				+ " ja ja-JP"
				+ " ka ka-GE kk kk-KZ kn kn-IN ko ko-KR kok kok-IN ky ky-KG"
				+ " lt lt-LT lv lv-LV"
				+ " mi mi-NZ mk mk-MK mn mn-MN mr mr-IN ms ms-BN ms-MY mt mt-MT"
				+ " nb nb-NO nl nl-BE nl-NL nn-NO ns ns-ZA"
				+ " pa pa-IN pl pl-PL ps ps-AR pt pt-BR pt-PT"
				+ " qu qu-BO qu-EC qu-PE"
				+ " ro ro-RO ru ru-RU"
				+ " sa sa-IN se se-FI se-FI se-FI se-NO se-NO se-NO se-SE se-SE se-SE sk sk-SK sl sl-SI sq sq-AL sr-BA sr-BA sr-SP sr-SP sv sv-FI sv-SE sw sw-KE syr syr-SY"
				+ " ta ta-IN te te-IN th th-TH tl tl-PH tn tn-ZA tr tr-TR tt tt-RU ts"
				+ " uk uk-UA ur ur-PK uz uz-UZ uz-UZ"
				+ " vi vi-VN"
				+ " xh xh-ZA"
				+ " zh zh-CN zh-HK zh-MO zh-SG zh-TW zu zu-ZA"
			).trim().toLowerCase().split(/\s+/)
	};

	static #initNumber() {
		Number.prototype.wuiDefaults = Object.assign({}, WUIFormat.#defaults.number);
		Number.prototype.wuiSetDefaults = function (options = {}) {
			Object.entries(this.wuiDefaults).forEach(([name, value]) => {
				if (name in options) {
					this.wuiDefaults[name] = options[name];
				}
			});
			return this;
		}
		Number.prototype.wuiToString = function (options = {}) {
			const defaults = structuredClone(this.wuiDefaults);
			Object.entries(defaults).forEach(([name, value]) => {
				if (!(name in options)) {
					options[name] = value;
				}
			});
			const prefix = options.numberPrefix;
			const thoSep = options.thousandsSeparator;
			const decSep = options.decimalSeparator;
			const sufix = options.numberSufix;
			let number = parseFloat(this);
			const symbol = number < 0 ? "-" : "";
			let decLen = options.decimalLength;
			let i, j;
			if (decLen.toString().match(/auto/i)) {
				decLen = number.toString().match(/\./) ? number.toString().replace(/^-*\d+\./, "").length : 0;
			}
			i = parseInt(number = Math.abs(+number || 0).toFixed(decLen)) + "";
			j = (j = i.length) > 3 ? j % 3 : 0;
			return prefix + symbol + (j ? i.toString().substr(0, j) + thoSep : "") + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thoSep) + (decLen ? decSep + Math.abs(number - i).toFixed(decLen).slice(2) : "") + sufix;
		}
		Number.prototype.wuiToSizeString = function (options = {}) {
			const size = Number(this);
			const units = ["B", "KB", "MB", "GB", "TB"];
			let exp = 0;
			while (exp < units.length - 1 && size >= Math.pow(1024, exp + 1)) {
				exp++;
			}
			return parseFloat(size / Math.pow(1024, exp)).wuiToString(Object.assign(options, { numberPrefix: "", numberSufix: "" })) + " " + units[exp];
		};
		Number.prototype.wuiToModule11 = function (codeTen) {
			const str = this.toString();
			let sum = 0, factor = 2;
			for (let i = str.length - 1; i >= 0; i--) {
				sum += Number(str.charAt(i)) * factor;
				factor = factor === 7 ? 2 : factor + 1;
			}
			const remainder = 11 - (sum % 11);
			if (remainder === 10 && typeof (codeTen) === "string") return codeTen.toUpperCase();
			if (remainder === 11) return "0";
			return remainder.toString();
		}
		Number.prototype.wuiToModule23 = function (map) {
			return map.charAt(this % 23);
		}
	}

	static #initString() {
		String.prototype.wuiDefaults = Object.assign({}, WUIFormat.#defaults.string);
		String.prototype.wuiSetDefaults = function (options = {}) {
			Object.entries(this.wuiDefaults).forEach(([name, value]) => {
				if (name in options) {
					this.wuiDefaults[name] = options[name];
				}
			});
			return this;
		}
		String.prototype.wuiValidateDate = function (format = "default") {
			const pattern = format === "default" ? this.wuiDefaults.dateFormat : format === "standard" ? "yyyy-mm-dd" : format;
			let valid = true;
			if (this === null || this === "") {
				valid = false;
			} else {
				const wrdValues = this.split(/\W+/),
					wrdFormats = pattern.split(/\W+/),
					sepValues = this.split(/\w+/),
					sepFormats = pattern.split(/\w+/);
				let i, f, v, e;
				if (wrdValues.length !== wrdFormats.length || sepValues.length !== sepFormats.length) {
					valid = false;
				} else {
					for (i in wrdFormats) {
						f = wrdFormats[i];
						v = wrdValues[i];
						e = !v.match(/\D/) ? parseInt(v) : 0;
						if ((f.match(/^(yyyy|yy|mm|m|dd|d)$/) && v.match(/\D/)) ||
							(f === "yyyy" && v.length !== 4) ||
							(f === "yy" && v.length !== 2) ||
							(f.match(/^(mm|m)$/) && (e < 1 || e > 12)) ||
							(f.match(/^(dd|d)$/) && (e < 1 || e > 31))) {
							valid = false;
						}
					}
					for (i in sepFormats) {
						f = sepFormats[i];
						v = sepValues[i];
						if (f !== v) {
							valid = false;
						}
					}
				}
			}
			return valid;
		}
		String.prototype.wuiValidateEmail = function () {
			if (this === null || this === "") return false;
			const tld = (this.toLowerCase().match(/(\w{2,18})$/) || [])[0];
			return /^\w[\w\-\.\~\+]*\@\w[\w\-\.]*\.\w{2,18}$/.test(this) && tld !== undefined && WUIFormat.#data.tlds.indexOf(tld) > -1 ? true : false;
		}
		String.prototype.wuiValidateEmailList = function (separator = this.wuiDefaults.emailListSeparator) {
			let valid = true;
			if (this === null || this === "") {
				valid = false;
			} else {
				const list = this.split(separator);
				for (let i in list) {
					if (!list[i].toString().trim().wuiValidateEmail()) {
						valid = false;
					}
				}
			}
			return valid;
		}
		String.prototype.wuiValidatePhone = function (length = this.wuiDefaults.phoneLength) {
			if (this === null || this === "") return false;
			return this.length === length && !(/\D/.test(this)) ? true : false;
		}
		String.prototype.wuiValidatePhoneList = function (length = this.wuiDefaults.phoneLength, separator = this.wuiDefaults.phoneListSeparator) {
			const list = this.split(separator);
			let valid = this !== null && this !== "";
			for (let i in list) {
				if (!list[i].toString().trim().wuiValidatePhone(length)) {
					valid = false;
				}
			}
			return valid;
		}
		String.prototype.wuiValidateUrl = function () {
			if (this === null || this === "") return false;
			const tld = (this.toLowerCase().match(/\b(https?:\/\/)?\w[\w\-\.]*\w\.([a-z]{2,18})(:\d+)*[\/\w\-\.\?\=\&]*\b/) || [])[2] || "";
			const regexp = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z¡-￿0-9]-*)*[a-z¡-￿0-9]+)(?:\.(?:[a-z¡-￿0-9]-*)*[a-z¡-￿0-9]+)*(?:\.(?:[a-z¡-￿]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
			return regexp.test(this) && tld !== "" && WUIFormat.#data.tlds.indexOf(tld) > -1 ? true : false;
		}
		String.prototype.wuiValidateUrlList = function (separator = this.wuiDefaults.urlListSeparator) {
			const list = this.split(separator);
			let valid = this !== null && this !== "";
			for (let i in list) {
				if (!list[i].toString().trim().wuiValidateUrl()) {
					valid = false;
				}
			}
			return valid;
		}
		String.prototype.wuiValidateIpv4 = function () {
			if (this === null || this === "") return false;
			return /\b(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/.test(this) ? true : false;
		}
		String.prototype.wuiValidateModule11 = function (codeTen) {
			if (!this || this.trim() === "" || !codeTen) return false;
			const value = this.trim().replace(/[\.-]/g, "");
			if (value.length < 2) return false;
			const number = value.slice(0, -1);
			const control = value.slice(-1).toUpperCase();
			if (!/^\d+$/.test(number)) return false;
			return (1 * number).wuiToModule11(codeTen) === control;
		}
		String.prototype.wuiValidateModule23 = function (map) {
			if (!this || this.trim() === "") return false;
			const value = this.trim().toUpperCase().replace(/[\.-]/g, "");
			if (!value) return false;
			const number = value.slice(0, -1);
			const control = value.slice(-1);
			if (!/^\d+$/.test(number) || !map.includes(control)) return false;
			return (1 * number).wuiToModule23(map) === control;
		}
		String.prototype.wuiValidateTin = function (countryCode) {
			const value = this.replace(/\./g, "").trim().toUpperCase();
			switch (countryCode) {
				case "CL": // RUN/RUT
					if (!/^\d+-[\dK]$/.test(value)) return false;
					return value.wuiValidateModule11("K");
				case "PY": // RUC
					return value.wuiValidateModule11("0");
				case "ES": // DNI/NIE
					if (!/^[0-9XYZ][0-9]{7}[A-Z]$/.test(value)) return false;
					return value
						.replace(/^X/, "0")
						.replace(/^Y/, "1")
						.replace(/^Z/, "2")
						.wuiValidateModule23("TRWAGMYFPDXBNJZSQVHLCKET");
				default:
					return false;
			}
		}
	}

	static #initDate() {
		Date.prototype.wuiDefaults = Object.assign({
			_daysNames: [],
			_monthsNames: []
		}, WUIFormat.#defaults.date);
		Date.prototype.wuiSetDefaults = function (options = {}) {
			const locale = this.wuiDefaults.locale;
			Object.entries(this.wuiDefaults).forEach(([name, value]) => {
				if (name in options) {
					this.wuiDefaults[name] = options[name];
				}
			});
			if (options.locale && options.locale !== locale) {
				Date.prototype.wuiLoadNames();
			}
			return this;
		}
		Date.prototype.wuiLoadNames = function (locale = this.wuiDefaults.locale) {
			if (WUIFormat.#data.locales.indexOf(locale.toLowerCase()) > -1) {
				let i;
				for (i = 0; i < 7; i++) {
					const name = new Date(2023, 0, i + 1).toLocaleString(locale, { weekday: "long" }); // 2023-01-01: sunday
					this.wuiDefaults._daysNames[i] = name.replace(/^\s*(\w)/, letter => letter.toUpperCase());
				}
				for (i = 0; i < 12; i++) {
					const name = new Date(2023, i, 1).toLocaleString(locale, { month: "long" });
					this.wuiDefaults._monthsNames[i] = name.replace(/^\s*(\w)/, letter => letter.toUpperCase());
				}
			}
		}
		Date.prototype.wuiLoad = function (value, format = "default", options = {}) {
			const defaults = structuredClone(this.wuiDefaults);
			Object.entries(defaults).forEach(([name, value]) => {
				if (!(name in options)) {
					options[name] = value;
				}
			});
			let string = "";
			switch (format.toLowerCase()) {
				case "default":
				case "datetime": string = options.datetimeFormat; break;
				case "numeric":
					string = "yyyy mm dd hh MM ss";
					value = value.toString().replace(/(\d{2})(\d{2})/g, "$1 $2 ").replace(/^(\d{2})\s(\d{2})/, "$1$2").trim();
					break;
				case "standard": string = "yyyy-mm-dd hh:MM:ss"; break;
				case "longtime":
					string = "yyyy-mm-dd T hh:MM:ss";
					value = value.replace("T", " T ");
					break;
				default: string = format; break;
			}
			const strings = string.split(/\W+/);
			const values = value.split(/\W+/);
			if (values.length === strings.length) {
				for (let i = 0; i < strings.length; i++) {
					const key = strings[i];
					let value = parseInt(values[i]);
					if (key.match(/^(yyyy|yy)$/)) {
						value = value + (key === "yy" ? 2000 : 0);
						if (options.utc) {
							this.setUTCFullYear(value);
						} else {
							this.setFullYear(value);
						}
					} else if (key.match(/^(mm|m)$/)) {
						value--;
						if (options.utc) {
							this.setUTCMonth(value);
						} else {
							this.setMonth(value);
						}
					} else if (key.match(/^(dd|d)$/)) {
						if (options.utc) {
							this.setUTCDate(value);
						} else {
							this.setDate(value);
						}
					} else if (key.match(/^(hh|h)$/)) {
						if (options.utc) {
							this.setUTCHours(value);
						} else {
							this.setHours(value);
						}
					} else if (key.match(/^(MM|M)$/)) {
						if (options.utc) {
							this.setUTCMinutes(value);
						} else {
							this.setMinutes(value);
						}
					} else if (key.match(/^(ss|s)$/)) {
						this.setSeconds(value);
					}
				}
			}
			return this;
		}
		Date.prototype.wuiToString = function (format = "default", options = {}) {
			if (isNaN(this)) return "invalid date";
			switch (format.toLowerCase()) {
				case "atom":
				case "rfc3339": return this.toISOString();
				case "cookie":
				case "rfc1123":
				case "rfc2616": return this.toUTCString();
			}
			const defaults = structuredClone(this.wuiDefaults);
			Object.entries(defaults).forEach(([name, value]) => {
				if (!(name in options)) {
					options[name] = value;
				}
			});
			if (format.match(/^(rfc1123|rfc2616)$/i)) {
				this.wuiLoadNames("en-US");
				options.utc = true;
			}
			const utc = options.utc || false;
			const year = utc ? this.getUTCFullYear() : this.getFullYear(),
				month = utc ? this.getUTCMonth() + 1 : this.getMonth() + 1,
				monthName = options._monthsNames[month - 1],
				day = utc ? this.getUTCDate() : this.getDate(),
				weekDay = utc ? this.getUTCDay() : this.getDay(),
				weekDayName = options._daysNames[weekDay],
				hour = utc ? this.getUTCHours() : this.getHours(),
				minute = utc ? this.getUTCMinutes() : this.getMinutes(),
				second = utc ? this.getUTCSeconds() : this.getSeconds(),
				milliseconds = utc ? this.getUTCMilliseconds() : this.getMilliseconds(),
				offset = utc ? 0 : -this.getTimezoneOffset(),
				timezone = (() => {
					const sign = offset >= 0 ? "+" : "-";
					const minutes = Math.abs(offset);
					return sign + String(Math.floor(minutes / 60)).padStart(2, "0") + String(minutes % 60).padStart(2, "0");
				})();
			const patterns = {
				"yyyy": year,
				"yy": year.toString().substring(2, 2),
				"mmmm": monthName,
				"mmm": monthName.substr(0, 3),
				"mm": ("0" + month).slice(-2),
				"m": month,
				"dd": ("0" + day).slice(-2),
				"d": day,
				"w": weekDay,
				"DDDD": weekDayName,
				"DDD": weekDayName.substr(0, 3),
				"DD": weekDayName.substr(0, 2),
				"D": weekDayName.substr(0, 1),
				"hh": ("0" + hour).slice(-2),
				"h": hour,
				"MM": ("0" + minute).slice(-2),
				"M": minute,
				"ss": ("0" + second).slice(-2),
				"s": second,
				"SSS": ("0" + milliseconds).slice(-3),
				"S": milliseconds,
				"zzz": timezone.replace(/(\d{2})$/, ":$1"),
				"zz": timezone,
				"z": offset
			};
			let string = "";
			switch (format.toLowerCase()) {
				case "default":
				case "datetime": string = options.datetimeFormat; break;
				case "date": string = options.dateFormat; break;
				case "time": string = options.timeFormat; break;
				case "numeric": string = "yyyy mm dd hh MM ss"; break;
				case "standard": string = "yyyy-mm-dd hh:MM:ss"; break;
				case "longtime": string = "yyyy-mm-dd T hh:MM:ss"; break;
				/*case "atom":
				case "rfc3339": string = "yyyy-mm-dd T hh:MM:ss.sss Z"; break;
				case "cookie":
				case "rfc1123":
				case "rfc2616": string = "DDD, dd mmm yyyy hh:MM:ss GMT"; break;*/
				case "rfc3501": string = "dd-mmm-yyyy hh:MM:ss tz"; break;
				default: string = format; break;
			}
			for (let key in patterns) {
				string = string.replace(new RegExp("\\b" + key + "\\b"), patterns[key]);
			}
			if (format.match(/^(numeric|longtime|atom|rfc3339)$/i)) {
				string.replace(/\s/g, "");
			} else {
				for (let i = 0; i < options.formatDelimiters.length; i++) {
					string = string.replace(new RegExp("\\" + options.formatDelimiters[i], "g"), "");
				}
			}
			return string;
		}
		Date.prototype.wuiDayName = function (day = this.getDay()) {
			return typeof (day) === "number" && day >= 0 && day <= 6 ? this.wuiDefaults._daysNames[day] : "error";
		}
		Date.prototype.wuiMonthName = function (month = this.getMonth()) {
			return typeof (month) === "number" && month >= 0 && month <= 11 ? this.wuiDefaults._monthsNames[month] : "error";
		}
	}

	static {
		WUIFormat.#initNumber();
		WUIFormat.#initString();
		WUIFormat.#initDate();
		Date.prototype.wuiLoadNames();
	}

	static numberToString(number, options) {
		return typeof (number) === "number" ? number.wuiToString(options) : "error";
	}

	static numberToSizeString(number) {
		return typeof (number) === "number" ? number.wuiToSizeString() : "error";
	}

	static numberToModule11(number, codeTen) {
		return typeof (number) === "number" && typeof (codeTen) === "string" ? number.wuiToModule11(codeTen) : "error";
	}

	static numberToModule23(number, map) {
		return typeof (number) === "number" ? number.wuiToModule23(map) : "error";
	}

	static dateToString(date, format, options) {
		return date instanceof Date ? date.wuiToString(format, options) : "error";
	}

	static validateDate(date, format) {
		return typeof (date) === "string" ? date.wuiValidateDate(format) : false;
	}

	static validateEmail(email) {
		return typeof (email) === "string" ? email.wuiValidateEmail() : false;
	}

	static validateEmailList(list, separator) {
		return typeof (list) === "string" ? list.wuiValidateEmailList(separator) : false;
	}

	static validatePhone(phone, length) {
		return typeof (phone) === "string" ? phone.wuiValidatePhone(length) : false;
	}

	static validatePhoneList(list, length, separator) {
		return typeof (list) === "string" ? list.wuiValidatePhoneList(length, separator) : false;
	}

	static validateUrl(url) {
		return typeof (url) === "string" ? url.wuiValidateUrl() : false;
	}

	static validateUrlList(list, separator) {
		return typeof (list) === "string" ? list.wuiValidateUrlList(separator) : false;
	}

	static validateIpv4(ipv4) {
		return typeof (ipv4) === "string" ? ipv4.wuiValidateIpv4() : false;
	}

	static validateModule11(number, codeTen) {
		return typeof (number) === "number" && typeof (codeTen) === "string" ? number.wuiValidateModule11(codeTen) : false;
	}

	static validateModule23(number, map) {
		return typeof (number) === "number" ? number.wuiValidateModule23(map) : false;
	}

	static validateTin(tin, countryCode) {
		return typeof (tin) === "string" ? tin.wuiValidateTin(countryCode) : false;
	}

	static loadDate(date, format) {
		return Date.prototype.wuiLoad(date, format);
	}

	/* compatibility: v0.7 */

	static {
		String.prototype.wuiValidateNid = function (countryCode) {
			return this.wuiValidateTin(countryCode);
		}
	}

	static validateNid(nid, countryCode) {
		return WUIFormat.validateTin(nid, countryCode);
	}
}
