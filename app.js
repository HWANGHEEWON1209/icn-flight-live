const ROUTES = [{"id":"인천-LAX-KE015/016-OZ","region":"미주","section":"미주","origin":"인천","dest":"로스앤젤레스","iata":"LAX","flight":"KE015/016","kind":"OZ","oldFlight":"OZ202/201","note":"구 OZ202/201","nums":["015","016","15","16","201","202"]},{"id":"인천-LAX-KE019/020-OZ","region":"미주","section":"미주","origin":"인천","dest":"로스앤젤레스","iata":"LAX","flight":"KE019/020","kind":"OZ","oldFlight":"OZ204/203","note":"구 OZ204/203","nums":["019","020","19","20","203","204"]},{"id":"인천-LAX-KE011/012-KE","region":"미주","section":"미주","origin":"인천","dest":"로스앤젤레스","iata":"LAX","flight":"KE011/012","kind":"KE","oldFlight":"","note":"","nums":["011","012","11","12"]},{"id":"인천-LAX-KE017/018-KE","region":"미주","section":"미주","origin":"인천","dest":"로스앤젤레스","iata":"LAX","flight":"KE017/018","kind":"KE","oldFlight":"","note":"","nums":["017","018","17","18"]},{"id":"인천-JFK-KE083/084-OZ","region":"미주","section":"미주","origin":"인천","dest":"뉴욕/존 F. 케네디","iata":"JFK","flight":"KE083/084","kind":"OZ","oldFlight":"OZ222/221","note":"구 OZ222/221","nums":["083","084","221","222","83","84"]},{"id":"인천-JFK-KE087/088-OZ","region":"미주","section":"미주","origin":"인천","dest":"뉴욕/존 F. 케네디","iata":"JFK","flight":"KE087/088","kind":"OZ","oldFlight":"OZ224/223","note":"구 OZ224/223","nums":["087","088","223","224","87","88"]},{"id":"인천-JFK-KE081/082-KE","region":"미주","section":"미주","origin":"인천","dest":"뉴욕/존 F. 케네디","iata":"JFK","flight":"KE081/082","kind":"KE","oldFlight":"","note":"","nums":["081","082","81","82"]},{"id":"인천-JFK-KE085/086-KE","region":"미주","section":"미주","origin":"인천","dest":"뉴욕/존 F. 케네디","iata":"JFK","flight":"KE085/086","kind":"KE","oldFlight":"","note":"","nums":["085","086","85","86"]},{"id":"인천-SFO-KE027/028-OZ","region":"미주","section":"미주","origin":"인천","dest":"샌프란시스코","iata":"SFO","flight":"KE027/028","kind":"OZ","oldFlight":"OZ212/211","note":"구 OZ212/211","nums":["027","028","211","212","27","28"]},{"id":"인천-SFO-KE023/024-KE","region":"미주","section":"미주","origin":"인천","dest":"샌프란시스코","iata":"SFO","flight":"KE023/024","kind":"KE","oldFlight":"","note":"","nums":["023","024","23","24"]},{"id":"인천-SEA-KE041/042-KE","region":"미주","section":"미주","origin":"인천","dest":"시애틀","iata":"SEA","flight":"KE041/042","kind":"KE","oldFlight":"","note":"","nums":["041","042","41","42"]},{"id":"인천-SEA-KE047/048-KE","region":"미주","section":"미주","origin":"인천","dest":"시애틀","iata":"SEA","flight":"KE047/048","kind":"KE","oldFlight":"","note":"","nums":["047","048","47","48"]},{"id":"인천-DFW-KE031/032-KE","region":"미주","section":"미주","origin":"인천","dest":"댈러스/포트워스","iata":"DFW","flight":"KE031/032","kind":"KE","oldFlight":"","note":"","nums":["031","032","31","32"]},{"id":"인천-ORD-KE037/038-KE","region":"미주","section":"미주","origin":"인천","dest":"시카고","iata":"ORD","flight":"KE037/038","kind":"KE","oldFlight":"","note":"","nums":["037","038","37","38"]},{"id":"인천-ATL-KE033/034-KE","region":"미주","section":"미주","origin":"인천","dest":"애틀랜타","iata":"ATL","flight":"KE033/034","kind":"KE","oldFlight":"","note":"","nums":["033","034","33","34"]},{"id":"인천-ATL-KE035/036-KE","region":"미주","section":"미주","origin":"인천","dest":"애틀랜타","iata":"ATL","flight":"KE035/036","kind":"KE","oldFlight":"","note":"","nums":["035","036","35","36"]},{"id":"인천-LAS-KE005/006-KE","region":"미주","section":"미주","origin":"인천","dest":"라스베이거스","iata":"LAS","flight":"KE005/006","kind":"KE","oldFlight":"","note":"","nums":["005","006","5","6"]},{"id":"인천-IAD-KE093/094-KE","region":"미주","section":"미주","origin":"인천","dest":"워싱턴 D.C.","iata":"IAD","flight":"KE093/094","kind":"KE","oldFlight":"","note":"","nums":["093","094","93","94"]},{"id":"인천-IAD-KE095/096-KE","region":"미주","section":"미주","origin":"인천","dest":"워싱턴 D.C.","iata":"IAD","flight":"KE095/096","kind":"KE","oldFlight":"","note":"하계 '27.05.10~ 증편","nums":["095","096","95","96"]},{"id":"인천-BOS-KE091/092-KE","region":"미주","section":"미주","origin":"인천","dest":"보스턴","iata":"BOS","flight":"KE091/092","kind":"KE","oldFlight":"","note":"","nums":["091","092","91","92"]},{"id":"인천-HNL-KE051/052-KE","region":"미주","section":"미주","origin":"인천","dest":"호놀룰루","iata":"HNL","flight":"KE051/052","kind":"KE","oldFlight":"","note":"","nums":["051","052","51","52"]},{"id":"인천-HNL-KE053/054-KE","region":"미주","section":"미주","origin":"인천","dest":"호놀룰루","iata":"HNL","flight":"KE053/054","kind":"KE","oldFlight":"","note":"","nums":["053","054","53","54"]},{"id":"인천-YVR-KE071/072-KE","region":"미주","section":"미주","origin":"인천","dest":"밴쿠버","iata":"YVR","flight":"KE071/072","kind":"KE","oldFlight":"","note":"","nums":["071","072","71","72"]},{"id":"인천-YVR-KE075/076-KE","region":"미주","section":"미주","origin":"인천","dest":"밴쿠버","iata":"YVR","flight":"KE075/076","kind":"KE","oldFlight":"","note":"","nums":["075","076","75","76"]},{"id":"인천-YYZ-KE077/078-KE","region":"미주","section":"미주","origin":"인천","dest":"토론토","iata":"YYZ","flight":"KE077/078","kind":"KE","oldFlight":"","note":"","nums":["077","078","77","78"]},{"id":"인천-CDG-KE903/904-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"파리","iata":"CDG","flight":"KE903/904","kind":"OZ","oldFlight":"OZ501/502","note":"구 OZ501/502 · 월·수·금·토","nums":["501","502","903","904"]},{"id":"인천-CDG-KE901/902-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"파리","iata":"CDG","flight":"KE901/902","kind":"OZ","oldFlight":"OZ501/502","note":"구 OZ501/502 · 매일","nums":["501","502","901","902"]},{"id":"인천-LHR-KE909/910-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"런던/히스로","iata":"LHR","flight":"KE909/910","kind":"OZ","oldFlight":"OZ521/522","note":"구 OZ521/522 · 주 7→14회 증편","nums":["521","522","909","910"]},{"id":"인천-FRA-KE945/946-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"프랑크푸르트","iata":"FRA","flight":"KE945/946","kind":"OZ","oldFlight":"OZ541/542","note":"구 OZ541/542","nums":["541","542","945","946"]},{"id":"인천-FCO-KE931/932-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"로마","iata":"FCO","flight":"KE931/932","kind":"OZ","oldFlight":"OZ561/562","note":"구 OZ561/562","nums":["561","562","931","932"]},{"id":"인천-MXP-KE927/928-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"밀라노","iata":"MXP","flight":"KE927/928","kind":"OZ","oldFlight":"OZ581/582","note":"구 OZ581/582","nums":["581","582","927","928"]},{"id":"인천-BCN-KE915/916-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"바르셀로나","iata":"BCN","flight":"KE915/916","kind":"OZ","oldFlight":"OZ511/512","note":"구 OZ511/512","nums":["511","512","915","916"]},{"id":"인천-IST-KE955/956-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"이스탄불","iata":"IST","flight":"KE955/956","kind":"OZ","oldFlight":"OZ551/552","note":"구 OZ551/552 · 매일","nums":["551","552","955","956"]},{"id":"인천-IST-KE953/954-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"이스탄불","iata":"IST","flight":"KE953/954","kind":"OZ","oldFlight":"OZ551/552","note":"구 OZ551/552 · 하계 '27.03.28~ 수·금·토","nums":["551","552","953","954"]},{"id":"인천-PRG-KE969/970-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"프라하","iata":"PRG","flight":"KE969/970","kind":"OZ","oldFlight":"OZ545/546","note":"구 OZ545/546","nums":["545","546","969","970"]},{"id":"인천-BUD-KE963/964-OZ","region":"유럽","section":"유럽","origin":"인천","dest":"부다페스트","iata":"BUD","flight":"KE963/964","kind":"OZ","oldFlight":"OZ547/548","note":"구 OZ547/548 · 하계 '27.03.28~10.30","nums":["547","548","963","964"]},{"id":"인천-CDG-KE901/902-KE","region":"유럽","section":"유럽","origin":"인천","dest":"파리","iata":"CDG","flight":"KE901/902","kind":"KE","oldFlight":"OZ501/502","note":"자체편 · 매일","nums":["501","502","901","902"]},{"id":"인천-LHR-KE907/908-KE","region":"유럽","section":"유럽","origin":"인천","dest":"런던/히스로","iata":"LHR","flight":"KE907/908","kind":"KE","oldFlight":"","note":"","nums":["907","908"]},{"id":"인천-MAD-KE913/914-KE","region":"유럽","section":"유럽","origin":"인천","dest":"마드리드","iata":"MAD","flight":"KE913/914","kind":"KE","oldFlight":"","note":"","nums":["913","914"]},{"id":"인천-ZRH-KE941/942-KE","region":"유럽","section":"유럽","origin":"인천","dest":"취리히","iata":"ZRH","flight":"KE941/942","kind":"KE","oldFlight":"","note":"하계 운항","nums":["941","942"]},{"id":"인천-LIS-KE921/922-KE","region":"유럽","section":"유럽","origin":"인천","dest":"리스본","iata":"LIS","flight":"KE921/922","kind":"KE","oldFlight":"","note":"","nums":["921","922"]},{"id":"인천-AMS-KE925/926-KE","region":"유럽","section":"유럽","origin":"인천","dest":"암스테르담","iata":"AMS","flight":"KE925/926","kind":"KE","oldFlight":"","note":"","nums":["925","926"]},{"id":"인천-VIE-KE937/938-KE","region":"유럽","section":"유럽","origin":"인천","dest":"비엔나","iata":"VIE","flight":"KE937/938","kind":"KE","oldFlight":"","note":"","nums":["937","938"]},{"id":"인천-BUD-KE963/964-KE","region":"유럽","section":"유럽","origin":"인천","dest":"부다페스트","iata":"BUD","flight":"KE963/964","kind":"KE","oldFlight":"OZ547/548","note":"동계 자체편 (하계는 구 OZ547/548 합산)","nums":["547","548","963","964"]},{"id":"인천-SYD-KE401/402-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"시드니","iata":"SYD","flight":"KE401/402","kind":"KE","oldFlight":"","note":"동계 자체편 ('27.03.27까지)","nums":["401","402"]},{"id":"인천-SYD-KE403/404-OZ","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"시드니","iata":"SYD","flight":"KE403/404","kind":"OZ","oldFlight":"OZ601/602","note":"구 OZ601/602 · '26.12.17~'27.03.27","nums":["403","404","601","602"]},{"id":"인천-SYD-KE401/402-OZ","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"시드니","iata":"SYD","flight":"KE401/402","kind":"OZ","oldFlight":"OZ601/602","note":"구 OZ601/602 · 하계 '27.03.28~'27.10.30","nums":["401","402","601","602"]},{"id":"인천-BNE-KE407/408-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"브리즈번","iata":"BNE","flight":"KE407/408","kind":"KE","oldFlight":"","note":"","nums":["407","408"]},{"id":"인천-MEL-KE409/410-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"멜버른","iata":"MEL","flight":"KE409/410","kind":"KE","oldFlight":"","note":"동계 운항 ('26.12.18~'27.03.14)","nums":["409","410"]},{"id":"인천-AKL-KE411/412-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"오클랜드","iata":"AKL","flight":"KE411/412","kind":"KE","oldFlight":"","note":"","nums":["411","412"]},{"id":"인천-GUM-KE415/416-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"괌","iata":"GUM","flight":"KE415/416","kind":"KE","oldFlight":"","note":"","nums":["415","416"]},{"id":"인천-GUM-KE417/418-KE","region":"대양주·괌","section":"대양주 · 괌","origin":"인천","dest":"괌","iata":"GUM","flight":"KE417/418","kind":"KE","oldFlight":"","note":"","nums":["417","418"]},{"id":"인천-UBN-KE2045/2046-OZ","region":"몽골·중앙아","section":"몽골 · 중앙아시아","origin":"인천","dest":"울란바타르","iata":"UBN","flight":"KE2045/2046","kind":"OZ","oldFlight":"OZ567/568","note":"구 OZ567/568","nums":["2045","2046","567","568"]},{"id":"인천-UBN-KE2043/2044-KE","region":"몽골·중앙아","section":"몽골 · 중앙아시아","origin":"인천","dest":"울란바타르","iata":"UBN","flight":"KE2043/2044","kind":"KE","oldFlight":"","note":"","nums":["2043","2044"]},{"id":"인천-TAS-KE991/992-OZ","region":"몽골·중앙아","section":"몽골 · 중앙아시아","origin":"인천","dest":"타슈켄트","iata":"TAS","flight":"KE991/992","kind":"OZ","oldFlight":"OZ573/574","note":"구 OZ573/574 · 하계 '27.03.28~10.30","nums":["573","574","991","992"]},{"id":"인천-ALA-KE989/990-OZ","region":"몽골·중앙아","section":"몽골 · 중앙아시아","origin":"인천","dest":"알마티","iata":"ALA","flight":"KE989/990","kind":"OZ","oldFlight":"OZ577/578","note":"구 OZ577/578 · 하계 '27.03.28~10.30","nums":["577","578","989","990"]},{"id":"인천-BKK-KE661/662-OZ","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE661/662","kind":"OZ","oldFlight":"OZ743/744","note":"구 OZ743/744","nums":["661","662","743","744"]},{"id":"인천-BKK-KE667/668-OZ","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE667/668","kind":"OZ","oldFlight":"OZ741/742","note":"구 OZ741/742","nums":["667","668","741","742"]},{"id":"인천-BKK-KE651/652-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE651/652","kind":"KE","oldFlight":"","note":"","nums":["651","652"]},{"id":"인천-BKK-KE653/654-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE653/654","kind":"KE","oldFlight":"","note":"","nums":["653","654"]},{"id":"인천-BKK-KE657/658-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE657/658","kind":"KE","oldFlight":"","note":"","nums":["657","658"]},{"id":"인천-BKK-KE659/660-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"방콕","iata":"BKK","flight":"KE659/660","kind":"KE","oldFlight":"","note":"","nums":["659","660"]},{"id":"인천-CNX-KE683/684-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"치앙마이","iata":"CNX","flight":"KE683/684","kind":"KE","oldFlight":"","note":"동계 운항","nums":["683","684"]},{"id":"인천-HKT-KE675/676-OZ","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"푸껫","iata":"HKT","flight":"KE675/676","kind":"OZ","oldFlight":"OZ747/748","note":"구 OZ747/748","nums":["675","676","747","748"]},{"id":"인천-HKT-KE677/678-KE","region":"동남아","section":"태국 (인천 출발)","origin":"인천","dest":"푸껫","iata":"HKT","flight":"KE677/678","kind":"KE","oldFlight":"","note":"","nums":["677","678"]},{"id":"인천-HAN-KE445/446-OZ","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"하노이","iata":"HAN","flight":"KE445/446","kind":"OZ","oldFlight":"OZ729/730","note":"구 OZ729/730","nums":["445","446","729","730"]},{"id":"인천-HAN-KE449/450-OZ","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"하노이","iata":"HAN","flight":"KE449/450","kind":"OZ","oldFlight":"OZ733/734","note":"구 OZ733/734","nums":["449","450","733","734"]},{"id":"인천-HAN-KE441/442-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"하노이","iata":"HAN","flight":"KE441/442","kind":"KE","oldFlight":"","note":"","nums":["441","442"]},{"id":"인천-HAN-KE447/448-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"하노이","iata":"HAN","flight":"KE447/448","kind":"KE","oldFlight":"","note":"","nums":["447","448"]},{"id":"인천-SGN-KE469/470-OZ","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"호찌민","iata":"SGN","flight":"KE469/470","kind":"OZ","oldFlight":"OZ731/732","note":"구 OZ731/732","nums":["469","470","731","732"]},{"id":"인천-SGN-KE477/478-OZ","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"호찌민","iata":"SGN","flight":"KE477/478","kind":"OZ","oldFlight":"OZ735/736","note":"구 OZ735/736","nums":["477","478","735","736"]},{"id":"인천-SGN-KE471/472-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"호찌민","iata":"SGN","flight":"KE471/472","kind":"KE","oldFlight":"","note":"","nums":["471","472"]},{"id":"인천-SGN-KE475/476-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"호찌민","iata":"SGN","flight":"KE475/476","kind":"KE","oldFlight":"","note":"","nums":["475","476"]},{"id":"인천-SGN-KE479/480-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"호찌민","iata":"SGN","flight":"KE479/480","kind":"KE","oldFlight":"","note":"","nums":["479","480"]},{"id":"인천-DAD-KE457/458-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"다낭","iata":"DAD","flight":"KE457/458","kind":"KE","oldFlight":"","note":"","nums":["457","458"]},{"id":"인천-DAD-KE459/460-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"다낭","iata":"DAD","flight":"KE459/460","kind":"KE","oldFlight":"","note":"","nums":["459","460"]},{"id":"인천-CXR-KE467/468-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"나트랑","iata":"CXR","flight":"KE467/468","kind":"KE","oldFlight":"","note":"","nums":["467","468"]},{"id":"인천-PQC-KE485/486-KE","region":"동남아","section":"베트남 (인천 출발)","origin":"인천","dest":"푸꾸옥","iata":"PQC","flight":"KE485/486","kind":"KE","oldFlight":"","note":"","nums":["485","486"]},{"id":"부산-DAD-KE2093/2094-KE","region":"동남아","section":"부산 출발","origin":"부산","dest":"다낭","iata":"DAD","flight":"KE2093/2094","kind":"KE","oldFlight":"","note":"","nums":["2093","2094"]},{"id":"인천-CEB-KE601/602-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"세부","iata":"CEB","flight":"KE601/602","kind":"KE","oldFlight":"","note":"","nums":["601","602"]},{"id":"인천-MNL-KE615/616-OZ","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE615/616","kind":"OZ","oldFlight":"OZ701/702","note":"구 OZ701/702","nums":["615","616","701","702"]},{"id":"인천-MNL-KE629/630-OZ","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE629/630","kind":"OZ","oldFlight":"OZ703/704","note":"구 OZ703/704","nums":["629","630","703","704"]},{"id":"인천-MNL-KE619/620-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE619/620","kind":"KE","oldFlight":"","note":"","nums":["619","620"]},{"id":"인천-MNL-KE621/622-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE621/622","kind":"KE","oldFlight":"","note":"","nums":["621","622"]},{"id":"인천-MNL-KE623/624-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE623/624","kind":"KE","oldFlight":"","note":"","nums":["623","624"]},{"id":"인천-MNL-KE625/626-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"마닐라","iata":"MNL","flight":"KE625/626","kind":"KE","oldFlight":"","note":"","nums":["625","626"]},{"id":"인천-CRK-KE605/606-OZ","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"클락","iata":"CRK","flight":"KE605/606","kind":"OZ","oldFlight":"OZ707/708","note":"구 OZ707/708","nums":["605","606","707","708"]},{"id":"인천-SIN-KE641/642-OZ","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"싱가포르","iata":"SIN","flight":"KE641/642","kind":"OZ","oldFlight":"OZ751/752","note":"구 OZ751/752","nums":["641","642","751","752"]},{"id":"인천-SIN-KE643/644-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"싱가포르","iata":"SIN","flight":"KE643/644","kind":"KE","oldFlight":"","note":"","nums":["643","644"]},{"id":"인천-SIN-KE645/646-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"싱가포르","iata":"SIN","flight":"KE645/646","kind":"KE","oldFlight":"","note":"","nums":["645","646"]},{"id":"인천-SIN-KE647/648-KE","region":"동남아","section":"필리핀 · 싱가포르 (인천 출발)","origin":"인천","dest":"싱가포르","iata":"SIN","flight":"KE647/648","kind":"KE","oldFlight":"","note":"","nums":["647","648"]},{"id":"인천-CGK-KE435/436-OZ","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"자카르타","iata":"CGK","flight":"KE435/436","kind":"OZ","oldFlight":"OZ761/762","note":"구 OZ761/762","nums":["435","436","761","762"]},{"id":"인천-CGK-KE437/438-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"자카르타","iata":"CGK","flight":"KE437/438","kind":"KE","oldFlight":"","note":"","nums":["437","438"]},{"id":"인천-DPS-KE431/432-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"발리/덴파사르","iata":"DPS","flight":"KE431/432","kind":"KE","oldFlight":"","note":"","nums":["431","432"]},{"id":"인천-DPS-KE433/434-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"발리/덴파사르","iata":"DPS","flight":"KE433/434","kind":"KE","oldFlight":"","note":"","nums":["433","434"]},{"id":"인천-KUL-KE427/428-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"쿠알라룸푸르","iata":"KUL","flight":"KE427/428","kind":"KE","oldFlight":"","note":"","nums":["427","428"]},{"id":"인천-KTI-KE691/692-OZ","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"프놈펜","iata":"KTI","flight":"KE691/692","kind":"OZ","oldFlight":"OZ739/740","note":"구 OZ739/740","nums":["691","692","739","740"]},{"id":"인천-KTI-KE689/690-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"프놈펜","iata":"KTI","flight":"KE689/690","kind":"KE","oldFlight":"","note":"","nums":["689","690"]},{"id":"인천-RGN-KE491/492-KE","region":"동남아","section":"인도네시아 · 말레이시아 · 캄보디아 · 미얀마 (인천 출발)","origin":"인천","dest":"양곤","iata":"RGN","flight":"KE491/492","kind":"KE","oldFlight":"","note":"화요일만 운항 (주 1회)","nums":["491","492"]},{"id":"인천-KTM-KE695/696-KE","region":"동남아","section":"서남아 (인천 출발)","origin":"인천","dest":"카트만두","iata":"KTM","flight":"KE695/696","kind":"KE","oldFlight":"","note":"","nums":["695","696"]},{"id":"인천-DEL-KE497/498-KE","region":"동남아","section":"서남아 (인천 출발)","origin":"인천","dest":"델리","iata":"DEL","flight":"KE497/498","kind":"KE","oldFlight":"","note":"","nums":["497","498"]},{"id":"인천-NRT-KE701/702-OZ","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE701/702","kind":"OZ","oldFlight":"OZ102/101","note":"구 OZ102/101","nums":["101","102","701","702"]},{"id":"인천-NRT-KE715/716-OZ","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE715/716","kind":"OZ","oldFlight":"OZ106/105","note":"구 OZ106/105","nums":["105","106","715","716"]},{"id":"인천-NRT-KE717/718-OZ","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE717/718","kind":"OZ","oldFlight":"OZ108/107","note":"구 OZ108/107","nums":["107","108","717","718"]},{"id":"인천-NRT-KE709/710-OZ","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE709/710","kind":"OZ","oldFlight":"OZ104/103","note":"구 OZ104/103 · 하계 '27.03.28~10.30","nums":["103","104","709","710"]},{"id":"인천-NRT-KE703/704-KE","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE703/704","kind":"KE","oldFlight":"","note":"","nums":["703","704"]},{"id":"인천-NRT-KE705/706-KE","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE705/706","kind":"KE","oldFlight":"","note":"","nums":["705","706"]},{"id":"인천-NRT-KE707/708-KE","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE707/708","kind":"KE","oldFlight":"","note":"","nums":["707","708"]},{"id":"인천-NRT-KE711/712-KE","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE711/712","kind":"KE","oldFlight":"","note":"","nums":["711","712"]},{"id":"인천-NRT-KE713/714-KE","region":"일본","section":"도쿄 / 나리타 (NRT)","origin":"인천","dest":"도쿄/나리타","iata":"NRT","flight":"KE713/714","kind":"KE","oldFlight":"","note":"","nums":["713","714"]},{"id":"인천-HND-KE755/756-OZ","region":"일본","section":"도쿄 / 하네다 (HND)","origin":"인천","dest":"도쿄/하네다","iata":"HND","flight":"KE755/756","kind":"OZ","oldFlight":"OZ178/177","note":"구 OZ178/177","nums":["177","178","755","756"]},{"id":"인천-HND-KE751/752-KE","region":"일본","section":"도쿄 / 하네다 (HND)","origin":"인천","dest":"도쿄/하네다","iata":"HND","flight":"KE751/752","kind":"KE","oldFlight":"","note":"","nums":["751","752"]},{"id":"인천-KIX-KE729/730-OZ","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE729/730","kind":"OZ","oldFlight":"OZ112/111","note":"구 OZ112/111","nums":["111","112","729","730"]},{"id":"인천-KIX-KE733/734-OZ","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE733/734","kind":"OZ","oldFlight":"OZ114/113","note":"구 OZ114/113","nums":["113","114","733","734"]},{"id":"인천-KIX-KE735/736-OZ","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE735/736","kind":"OZ","oldFlight":"OZ116/115","note":"구 OZ116/115","nums":["115","116","735","736"]},{"id":"인천-KIX-KE739/740-OZ","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE739/740","kind":"OZ","oldFlight":"OZ118/117","note":"구 OZ118/117","nums":["117","118","739","740"]},{"id":"인천-KIX-KE721/722-KE","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE721/722","kind":"KE","oldFlight":"","note":"","nums":["721","722"]},{"id":"인천-KIX-KE723/724-KE","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE723/724","kind":"KE","oldFlight":"","note":"","nums":["723","724"]},{"id":"인천-KIX-KE725/726-KE","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE725/726","kind":"KE","oldFlight":"","note":"","nums":["725","726"]},{"id":"인천-KIX-KE727/728-KE","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE727/728","kind":"KE","oldFlight":"","note":"동계 운항","nums":["727","728"]},{"id":"인천-KIX-KE737/738-KE","region":"일본","section":"오사카 / 간사이 (KIX)","origin":"인천","dest":"오사카","iata":"KIX","flight":"KE737/738","kind":"KE","oldFlight":"","note":"동계 운항","nums":["737","738"]},{"id":"인천-NGO-KE743/744-OZ","region":"일본","section":"나고야 (NGO)","origin":"인천","dest":"나고야","iata":"NGO","flight":"KE743/744","kind":"OZ","oldFlight":"OZ122/121","note":"구 OZ122/121","nums":["121","122","743","744"]},{"id":"인천-NGO-KE747/748-OZ","region":"일본","section":"나고야 (NGO)","origin":"인천","dest":"나고야","iata":"NGO","flight":"KE747/748","kind":"OZ","oldFlight":"OZ124/123","note":"구 OZ124/123","nums":["123","124","747","748"]},{"id":"인천-NGO-KE745/746-KE","region":"일본","section":"나고야 (NGO)","origin":"인천","dest":"나고야","iata":"NGO","flight":"KE745/746","kind":"KE","oldFlight":"","note":"","nums":["745","746"]},{"id":"인천-NGO-KE749/750-KE","region":"일본","section":"나고야 (NGO)","origin":"인천","dest":"나고야","iata":"NGO","flight":"KE749/750","kind":"KE","oldFlight":"","note":"","nums":["749","750"]},{"id":"인천-FUK-KE777/778-OZ","region":"일본","section":"후쿠오카 (FUK)","origin":"인천","dest":"후쿠오카","iata":"FUK","flight":"KE777/778","kind":"OZ","oldFlight":"OZ132/131","note":"구 OZ132/131 · '26.12.17~'27.03.27","nums":["131","132","777","778"]},{"id":"인천-FUK-KE779/780-OZ","region":"일본","section":"후쿠오카 (FUK)","origin":"인천","dest":"후쿠오카","iata":"FUK","flight":"KE779/780","kind":"OZ","oldFlight":"OZ134/133","note":"구 OZ134/133 · '26.12.17~'27.03.27","nums":["133","134","779","780"]},{"id":"인천-FUK-KE781/782-KE","region":"일본","section":"후쿠오카 (FUK)","origin":"인천","dest":"후쿠오카","iata":"FUK","flight":"KE781/782","kind":"KE","oldFlight":"","note":"","nums":["781","782"]},{"id":"인천-FUK-KE787/788-KE","region":"일본","section":"후쿠오카 (FUK)","origin":"인천","dest":"후쿠오카","iata":"FUK","flight":"KE787/788","kind":"KE","oldFlight":"","note":"","nums":["787","788"]},{"id":"인천-FUK-KE791/792-KE","region":"일본","section":"후쿠오카 (FUK)","origin":"인천","dest":"후쿠오카","iata":"FUK","flight":"KE791/792","kind":"KE","oldFlight":"","note":"","nums":["791","792"]},{"id":"인천-CTS-KE761/762-OZ","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"삿포로","iata":"CTS","flight":"KE761/762","kind":"OZ","oldFlight":"OZ174/173","note":"구 OZ174/173","nums":["173","174","761","762"]},{"id":"인천-CTS-KE765/766-KE","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"삿포로","iata":"CTS","flight":"KE765/766","kind":"KE","oldFlight":"","note":"","nums":["765","766"]},{"id":"인천-CTS-KE769/770-KE","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"삿포로","iata":"CTS","flight":"KE769/770","kind":"KE","oldFlight":"","note":"","nums":["769","770"]},{"id":"인천-OKA-KE2149/2150-OZ","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"오키나와","iata":"OKA","flight":"KE2149/2150","kind":"OZ","oldFlight":"OZ172/171","note":"구 OZ172/171","nums":["171","172","2149","2150"]},{"id":"인천-OKA-KE2147/2148-KE","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"오키나와","iata":"OKA","flight":"KE2147/2148","kind":"KE","oldFlight":"","note":"","nums":["2147","2148"]},{"id":"인천-UKB-KE2167/2168-OZ","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"고베","iata":"UKB","flight":"KE2167/2168","kind":"OZ","oldFlight":"OZ1163/1153","note":"구 OZ1163/1153 · '26.12.17~'27.03.27","nums":["1153","1163","2167","2168"]},{"id":"인천-UKB-KE2171/2172-KE","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"고베","iata":"UKB","flight":"KE2171/2172","kind":"KE","oldFlight":"","note":"정기차터","nums":["2171","2172"]},{"id":"인천-UKB-KE2173/2174-KE","region":"일본","section":"삿포로 (CTS) · 오키나와 (OKA) · 고베 (UKB)","origin":"인천","dest":"고베","iata":"UKB","flight":"KE2173/2174","kind":"KE","oldFlight":"","note":"정기차터","nums":["2173","2174"]},{"id":"인천-KOJ-KE2179/2180-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"가고시마","iata":"KOJ","flight":"KE2179/2180","kind":"KE","oldFlight":"","note":"","nums":["2179","2180"]},{"id":"인천-KMQ-KE2189/2190-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"고마쓰","iata":"KMQ","flight":"KE2189/2190","kind":"KE","oldFlight":"","note":"","nums":["2189","2190"]},{"id":"인천-KMJ-KE2155/2156-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"구마모토","iata":"KMJ","flight":"KE2155/2156","kind":"KE","oldFlight":"","note":"","nums":["2155","2156"]},{"id":"인천-KKJ-KE2157/2158-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"기타큐슈","iata":"KKJ","flight":"KE2157/2158","kind":"KE","oldFlight":"","note":"정기성 전세기 '27.02.01~03.27","nums":["2157","2158"]},{"id":"인천-NGS-KE2191/2192-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"나가사키","iata":"NGS","flight":"KE2191/2192","kind":"KE","oldFlight":"","note":"","nums":["2191","2192"]},{"id":"인천-KIJ-KE2197/2198-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"니가타","iata":"KIJ","flight":"KE2197/2198","kind":"KE","oldFlight":"","note":"","nums":["2197","2198"]},{"id":"인천-KMI-KE2163/2164-OZ","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"미야자키","iata":"KMI","flight":"KE2163/2164","kind":"OZ","oldFlight":"OZ158/157","note":"구 OZ158/157","nums":["157","158","2163","2164"]},{"id":"인천-SDJ-KE2195/2196-OZ","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"센다이","iata":"SDJ","flight":"KE2195/2196","kind":"OZ","oldFlight":"OZ152/151","note":"구 OZ152/151","nums":["151","152","2195","2196"]},{"id":"인천-AOJ-KE2193/2194-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"아오모리","iata":"AOJ","flight":"KE2193/2194","kind":"KE","oldFlight":"","note":"","nums":["2193","2194"]},{"id":"인천-OIT-KE2177/2178-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"오이타","iata":"OIT","flight":"KE2177/2178","kind":"KE","oldFlight":"","note":"","nums":["2177","2178"]},{"id":"인천-OKJ-KE2185/2186-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"오카야마","iata":"OKJ","flight":"KE2185/2186","kind":"KE","oldFlight":"","note":"","nums":["2185","2186"]},{"id":"인천-HIJ-KE2183/2184-KE","region":"일본","section":"인천 출발 (지방 노선)","origin":"인천","dest":"히로시마","iata":"HIJ","flight":"KE2183/2184","kind":"KE","oldFlight":"","note":"","nums":["2183","2184"]},{"id":"김포-HND-KE2107/2108-OZ","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2107/2108","kind":"OZ","oldFlight":"OZ1085/1075","note":"구 OZ1085/1075","nums":["1075","1085","2107","2108"]},{"id":"김포-HND-KE2109/2110-OZ","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2109/2110","kind":"OZ","oldFlight":"OZ1045/1035","note":"구 OZ1045/1035","nums":["1035","1045","2109","2110"]},{"id":"김포-HND-KE2111/2112-OZ","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2111/2112","kind":"OZ","oldFlight":"OZ1065/1055","note":"구 OZ1065/1055","nums":["1055","1065","2111","2112"]},{"id":"김포-HND-KE2101/2102-KE","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2101/2102","kind":"KE","oldFlight":"","note":"","nums":["2101","2102"]},{"id":"김포-HND-KE2103/2104-KE","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2103/2104","kind":"KE","oldFlight":"","note":"","nums":["2103","2104"]},{"id":"김포-HND-KE2105/2106-KE","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"도쿄/하네다","iata":"HND","flight":"KE2105/2106","kind":"KE","oldFlight":"","note":"","nums":["2105","2106"]},{"id":"김포-KIX-KE2115/2116-OZ","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"오사카","iata":"KIX","flight":"KE2115/2116","kind":"OZ","oldFlight":"OZ1145/1135","note":"구 OZ1145/1135","nums":["1135","1145","2115","2116"]},{"id":"김포-KIX-KE2121/2122-OZ","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"오사카","iata":"KIX","flight":"KE2121/2122","kind":"OZ","oldFlight":"OZ1165/1155","note":"구 OZ1165/1155","nums":["1155","1165","2121","2122"]},{"id":"김포-KIX-KE2117/2118-KE","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"오사카","iata":"KIX","flight":"KE2117/2118","kind":"KE","oldFlight":"","note":"","nums":["2117","2118"]},{"id":"김포-KIX-KE2119/2120-KE","region":"일본","section":"김포 출발 (서울/김포 GMP)","origin":"김포","dest":"오사카","iata":"KIX","flight":"KE2119/2120","kind":"KE","oldFlight":"","note":"","nums":["2119","2120"]},{"id":"부산-NRT-KE2129/2130-KE","region":"일본","section":"부산 출발 (김해 PUS) · 제주 출발 (CJU)","origin":"부산","dest":"도쿄/나리타","iata":"NRT","flight":"KE2129/2130","kind":"KE","oldFlight":"","note":"","nums":["2129","2130"]},{"id":"부산-NRT-KE2131/2132-KE","region":"일본","section":"부산 출발 (김해 PUS) · 제주 출발 (CJU)","origin":"부산","dest":"도쿄/나리타","iata":"NRT","flight":"KE2131/2132","kind":"KE","oldFlight":"","note":"","nums":["2131","2132"]},{"id":"부산-NGO-KE2133/2134-KE","region":"일본","section":"부산 출발 (김해 PUS) · 제주 출발 (CJU)","origin":"부산","dest":"나고야","iata":"NGO","flight":"KE2133/2134","kind":"KE","oldFlight":"","note":"","nums":["2133","2134"]},{"id":"제주-NRT-KE2125/2126-KE","region":"일본","section":"부산 출발 (김해 PUS) · 제주 출발 (CJU)","origin":"제주","dest":"도쿄/나리타","iata":"NRT","flight":"KE2125/2126","kind":"KE","oldFlight":"","note":"주 5회 (월·수·목·금·일)","nums":["2125","2126"]},{"id":"인천-PEK-KE853/854-OZ","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE853/854","kind":"OZ","oldFlight":"OZ331/332","note":"구 OZ331/332","nums":["331","332","853","854"]},{"id":"인천-PEK-KE859/860-OZ","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE859/860","kind":"OZ","oldFlight":"OZ333/334","note":"구 OZ333/334","nums":["333","334","859","860"]},{"id":"인천-PEK-KE861/862-OZ","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE861/862","kind":"OZ","oldFlight":"OZ335/336","note":"구 OZ335/336","nums":["335","336","861","862"]},{"id":"인천-PEK-KE851/852-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE851/852","kind":"KE","oldFlight":"","note":"","nums":["851","852"]},{"id":"인천-PEK-KE855/856-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE855/856","kind":"KE","oldFlight":"","note":"","nums":["855","856"]},{"id":"인천-PEK-KE863/864-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"인천","dest":"베이징","iata":"PEK","flight":"KE863/864","kind":"KE","oldFlight":"","note":"","nums":["863","864"]},{"id":"김포-PEK-KE2049/2050-OZ","region":"중국·중화권","section":"베이징 (PEK)","origin":"김포","dest":"베이징","iata":"PEK","flight":"KE2049/2050","kind":"OZ","oldFlight":"OZ3355/3365","note":"구 OZ3355/3365","nums":["2049","2050","3355","3365"]},{"id":"김포-PEK-KE2051/2052-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"김포","dest":"베이징","iata":"PEK","flight":"KE2051/2052","kind":"KE","oldFlight":"","note":"","nums":["2051","2052"]},{"id":"부산-PEK-KE2223/2224-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"부산","dest":"베이징","iata":"PEK","flight":"KE2223/2224","kind":"KE","oldFlight":"","note":"화·목·토","nums":["2223","2224"]},{"id":"제주-PEK-KE2065/2066-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"제주","dest":"베이징","iata":"PEK","flight":"KE2065/2066","kind":"KE","oldFlight":"","note":"월·수·금·일","nums":["2065","2066"]},{"id":"제주-PEK-KE2067/2068-KE","region":"중국·중화권","section":"베이징 (PEK)","origin":"제주","dest":"베이징","iata":"PEK","flight":"KE2067/2068","kind":"KE","oldFlight":"","note":"화·목·토 (야간)","nums":["2067","2068"]},{"id":"인천-PVG-KE883/884-OZ","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE883/884","kind":"OZ","oldFlight":"OZ361/362","note":"구 OZ361/362","nums":["361","362","883","884"]},{"id":"인천-PVG-KE885/886-OZ","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE885/886","kind":"OZ","oldFlight":"OZ363/364","note":"구 OZ363/364","nums":["363","364","885","886"]},{"id":"인천-PVG-KE889/890-OZ","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE889/890","kind":"OZ","oldFlight":"OZ365/366","note":"구 OZ365/366","nums":["365","366","889","890"]},{"id":"인천-PVG-KE893/894-OZ","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE893/894","kind":"OZ","oldFlight":"OZ367/368","note":"구 OZ367/368","nums":["367","368","893","894"]},{"id":"인천-PVG-KE881/882-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE881/882","kind":"KE","oldFlight":"","note":"","nums":["881","882"]},{"id":"인천-PVG-KE887/888-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE887/888","kind":"KE","oldFlight":"","note":"","nums":["887","888"]},{"id":"인천-PVG-KE891/892-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"인천","dest":"상하이/푸둥","iata":"PVG","flight":"KE891/892","kind":"KE","oldFlight":"","note":"","nums":["891","892"]},{"id":"김포-SHA-KE2059/2060-OZ","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"김포","dest":"상하이/훙차오","iata":"SHA","flight":"KE2059/2060","kind":"OZ","oldFlight":"OZ3615/3625","note":"구 OZ3615/3625","nums":["2059","2060","3615","3625"]},{"id":"김포-SHA-KE2057/2058-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"김포","dest":"상하이/훙차오","iata":"SHA","flight":"KE2057/2058","kind":"KE","oldFlight":"","note":"","nums":["2057","2058"]},{"id":"부산-PVG-KE2071/2072-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"부산","dest":"상하이/푸둥","iata":"PVG","flight":"KE2071/2072","kind":"KE","oldFlight":"","note":"","nums":["2071","2072"]},{"id":"부산-PVG-KE2073/2074-KE","region":"중국·중화권","section":"상하이 (PVG 푸둥 / SHA 훙차오)","origin":"부산","dest":"상하이/푸둥","iata":"PVG","flight":"KE2073/2074","kind":"KE","oldFlight":"","note":"하계 증편","nums":["2073","2074"]},{"id":"인천-TAO-KE841/842-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"칭다오","iata":"TAO","flight":"KE841/842","kind":"KE","oldFlight":"","note":"","nums":["841","842"]},{"id":"인천-TAO-KE843/844-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"칭다오","iata":"TAO","flight":"KE843/844","kind":"KE","oldFlight":"","note":"","nums":["843","844"]},{"id":"부산-TAO-KE2081/2082-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"부산","dest":"칭다오","iata":"TAO","flight":"KE2081/2082","kind":"KE","oldFlight":"","note":"","nums":["2081","2082"]},{"id":"인천-SHE-KE831/832-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"선양","iata":"SHE","flight":"KE831/832","kind":"KE","oldFlight":"","note":"","nums":["831","832"]},{"id":"인천-SHE-KE833/834-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"선양","iata":"SHE","flight":"KE833/834","kind":"KE","oldFlight":"","note":"","nums":["833","834"]},{"id":"인천-TSN-KE809/810-OZ","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"톈진","iata":"TSN","flight":"KE809/810","kind":"OZ","oldFlight":"OZ327/328","note":"구 OZ327/328","nums":["327","328","809","810"]},{"id":"인천-TSN-KE805/806-KE","region":"중국·중화권","section":"칭다오 · 선양 · 톈진","origin":"인천","dest":"톈진","iata":"TSN","flight":"KE805/806","kind":"KE","oldFlight":"","note":"","nums":["805","806"]},{"id":"인천-CAN-KE865/866-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"광저우","iata":"CAN","flight":"KE865/866","kind":"OZ","oldFlight":"OZ369/370","note":"구 OZ369/370","nums":["369","370","865","866"]},{"id":"인천-CAN-KE869/870-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"광저우","iata":"CAN","flight":"KE869/870","kind":"OZ","oldFlight":"OZ357/358","note":"구 OZ357/358 · 매일","nums":["357","358","869","870"]},{"id":"인천-CAN-KE877/878-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"광저우","iata":"CAN","flight":"KE877/878","kind":"OZ","oldFlight":"OZ355/356","note":"구 OZ355/356 · 하계 '27.03.28~ 월·목·토","nums":["355","356","877","878"]},{"id":"인천-CAN-KE867/868-KE","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"광저우","iata":"CAN","flight":"KE867/868","kind":"KE","oldFlight":"","note":"","nums":["867","868"]},{"id":"인천-SZX-KE837/838-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"선전","iata":"SZX","flight":"KE837/838","kind":"OZ","oldFlight":"OZ371/372","note":"구 OZ371/372","nums":["371","372","837","838"]},{"id":"인천-SZX-KE835/836-KE","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"선전","iata":"SZX","flight":"KE835/836","kind":"KE","oldFlight":"","note":"","nums":["835","836"]},{"id":"인천-DLC-KE871/872-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"다롄","iata":"DLC","flight":"KE871/872","kind":"OZ","oldFlight":"OZ301/302","note":"구 OZ301/302","nums":["301","302","871","872"]},{"id":"인천-DLC-KE875/876-OZ","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"다롄","iata":"DLC","flight":"KE875/876","kind":"OZ","oldFlight":"OZ377/378","note":"구 OZ377/378 · 하계 '27.03.28~10.30","nums":["377","378","875","876"]},{"id":"인천-DLC-KE873/874-KE","region":"중국·중화권","section":"광저우 · 선전 · 다롄","origin":"인천","dest":"다롄","iata":"DLC","flight":"KE873/874","kind":"KE","oldFlight":"","note":"","nums":["873","874"]},{"id":"인천-NKG-KE103/104-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"난징","iata":"NKG","flight":"KE103/104","kind":"OZ","oldFlight":"OZ349/350","note":"구 OZ349/350","nums":["103","104","349","350"]},{"id":"인천-NKG-KE101/102-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"난징","iata":"NKG","flight":"KE101/102","kind":"KE","oldFlight":"","note":"","nums":["101","102"]},{"id":"인천-HGH-KE109/110-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"항저우","iata":"HGH","flight":"KE109/110","kind":"OZ","oldFlight":"OZ359/360","note":"구 OZ359/360","nums":["109","110","359","360"]},{"id":"인천-HGH-KE107/108-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"항저우","iata":"HGH","flight":"KE107/108","kind":"KE","oldFlight":"","note":"","nums":["107","108"]},{"id":"인천-XIY-KE139/140-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"시안","iata":"XIY","flight":"KE139/140","kind":"OZ","oldFlight":"OZ347/348","note":"구 OZ347/348","nums":["139","140","347","348"]},{"id":"인천-XIY-KE137/138-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"시안","iata":"XIY","flight":"KE137/138","kind":"KE","oldFlight":"","note":"","nums":["137","138"]},{"id":"인천-XMN-KE125/126-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"샤먼","iata":"XMN","flight":"KE125/126","kind":"KE","oldFlight":"","note":"","nums":["125","126"]},{"id":"인천-WUH-KE159/160-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"우한","iata":"WUH","flight":"KE159/160","kind":"KE","oldFlight":"","note":"월·수·금·일","nums":["159","160"]},{"id":"인천-DYG-KE163/164-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"장자제","iata":"DYG","flight":"KE163/164","kind":"KE","oldFlight":"","note":"","nums":["163","164"]},{"id":"인천-CGO-KE133/134-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"정저우","iata":"CGO","flight":"KE133/134","kind":"KE","oldFlight":"","note":"","nums":["133","134"]},{"id":"인천-CSX-KE145/146-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"창사","iata":"CSX","flight":"KE145/146","kind":"OZ","oldFlight":"OZ321/322","note":"구 OZ321/322 · '26.12.17~'27.03.27","nums":["145","146","321","322"]},{"id":"인천-CSX-KE149/150-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"창사","iata":"CSX","flight":"KE149/150","kind":"OZ","oldFlight":"OZ321/322","note":"구 OZ321/322 · 하계 '27.03.28~10.30","nums":["149","150","321","322"]},{"id":"인천-CGQ-KE189/190-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"창춘","iata":"CGQ","flight":"KE189/190","kind":"OZ","oldFlight":"OZ303/304","note":"구 OZ303/304","nums":["189","190","303","304"]},{"id":"인천-CGQ-KE193/194-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"창춘","iata":"CGQ","flight":"KE193/194","kind":"OZ","oldFlight":"OZ379/380","note":"구 OZ379/380 · 하계 '27.03.28~10.30","nums":["193","194","379","380"]},{"id":"인천-TFU-KE173/174-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"청두","iata":"TFU","flight":"KE173/174","kind":"OZ","oldFlight":"OZ323/324","note":"구 OZ323/324","nums":["173","174","323","324"]},{"id":"인천-CKG-KE169/170-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"충칭","iata":"CKG","flight":"KE169/170","kind":"OZ","oldFlight":"OZ353/354","note":"구 OZ353/354 · 하계 '27.03.28~10.30","nums":["169","170","353","354"]},{"id":"인천-KMG-KE161/162-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"쿤밍","iata":"KMG","flight":"KE161/162","kind":"KE","oldFlight":"","note":"","nums":["161","162"]},{"id":"인천-FOC-KE127/128-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"푸저우","iata":"FOC","flight":"KE127/128","kind":"KE","oldFlight":"","note":"","nums":["127","128"]},{"id":"인천-HRB-KE197/198-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"하얼빈","iata":"HRB","flight":"KE197/198","kind":"OZ","oldFlight":"OZ339/340","note":"구 OZ339/340","nums":["197","198","339","340"]},{"id":"인천-HFE-KE155/156-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"허페이","iata":"HFE","flight":"KE155/156","kind":"KE","oldFlight":"","note":"","nums":["155","156"]},{"id":"인천-YNJ-KE117/118-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"옌지","iata":"YNJ","flight":"KE117/118","kind":"OZ","oldFlight":"OZ351/352","note":"구 OZ351/352","nums":["117","118","351","352"]},{"id":"인천-YNJ-KE113/114-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"옌지","iata":"YNJ","flight":"KE113/114","kind":"OZ","oldFlight":"OZ3513/3523","note":"구 OZ3513/3523 · 하계 '27.03.28~10.30","nums":["113","114","3513","3523"]},{"id":"인천-YNJ-KE115/116-KE","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"옌지","iata":"YNJ","flight":"KE115/116","kind":"KE","oldFlight":"","note":"","nums":["115","116"]},{"id":"인천-YNZ-KE121/122-OZ","region":"중국·중화권","section":"중국 본토 — 기타 도시 (인천 출발)","origin":"인천","dest":"옌청","iata":"YNZ","flight":"KE121/122","kind":"OZ","oldFlight":"OZ337/338","note":"구 OZ337/338","nums":["121","122","337","338"]},{"id":"인천-HKG-KE2003/2004-OZ","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"홍콩","iata":"HKG","flight":"KE2003/2004","kind":"OZ","oldFlight":"OZ721/722","note":"구 OZ721/722","nums":["2003","2004","721","722"]},{"id":"인천-HKG-KE2007/2008-OZ","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"홍콩","iata":"HKG","flight":"KE2007/2008","kind":"OZ","oldFlight":"OZ745/746","note":"구 OZ745/746","nums":["2007","2008","745","746"]},{"id":"인천-HKG-KE2001/2002-KE","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"홍콩","iata":"HKG","flight":"KE2001/2002","kind":"KE","oldFlight":"","note":"","nums":["2001","2002"]},{"id":"인천-HKG-KE2005/2006-KE","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"홍콩","iata":"HKG","flight":"KE2005/2006","kind":"KE","oldFlight":"","note":"","nums":["2005","2006"]},{"id":"인천-HKG-KE2011/2012-KE","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"홍콩","iata":"HKG","flight":"KE2011/2012","kind":"KE","oldFlight":"","note":"","nums":["2011","2012"]},{"id":"인천-MFM-KE2015/2016-KE","region":"중국·중화권","section":"홍콩 · 마카오 (인천 출발)","origin":"인천","dest":"마카오","iata":"MFM","flight":"KE2015/2016","kind":"KE","oldFlight":"","note":"","nums":["2015","2016"]},{"id":"인천-TPE-KE2021/2022-OZ","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"인천","dest":"타이베이","iata":"TPE","flight":"KE2021/2022","kind":"OZ","oldFlight":"OZ711/712","note":"구 OZ711/712","nums":["2021","2022","711","712"]},{"id":"인천-TPE-KE2027/2028-OZ","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"인천","dest":"타이베이","iata":"TPE","flight":"KE2027/2028","kind":"OZ","oldFlight":"OZ713/714","note":"구 OZ713/714","nums":["2027","2028","713","714"]},{"id":"인천-TPE-KE2025/2026-KE","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"인천","dest":"타이베이","iata":"TPE","flight":"KE2025/2026","kind":"KE","oldFlight":"","note":"","nums":["2025","2026"]},{"id":"인천-TPE-KE2029/2030-KE","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"인천","dest":"타이베이","iata":"TPE","flight":"KE2029/2030","kind":"KE","oldFlight":"","note":"","nums":["2029","2030"]},{"id":"인천-RMQ-KE2031/2032-KE","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"인천","dest":"타이중","iata":"RMQ","flight":"KE2031/2032","kind":"KE","oldFlight":"","note":"","nums":["2031","2032"]},{"id":"부산-TPE-KE2085/2086-KE","region":"중국·중화권","section":"대만 (타이베이 TPE · 타이중 RMQ)","origin":"부산","dest":"타이베이","iata":"TPE","flight":"KE2085/2086","kind":"KE","oldFlight":"","note":"","nums":["2085","2086"]}];
const ROUTE_EFF = "2026.10.23";
/* 노선표(EFF 2026.10.23) 외항사 33줄 + 대한항공 주간 98공항 196줄(출발 D 98 · 도착 A 98) — 2026-12-30 월~일 195쌍 반영 */
const ROUTE_MASTER = [{"id":"BX-CXR","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"CXR","city":"나트랑","branch":"깜라인","country":"베트남","alias":["냐짱","Nha Trang","Cam Ranh","깜라인"],"aptName":"깜라인 국제공항","flights":["BX103"]},{"id":"BX-NRT","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"NRT","city":"도쿄","branch":"나리타","country":"일본","alias":["나리타","Narita","Tokyo"],"aptName":"나리타 국제공항","flights":["BX223","BX265"]},{"id":"BX-KIX","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"KIX","city":"오사카","branch":"간사이","country":"일본","alias":["간사이","Kansai","Osaka"],"aptName":"간사이 국제공항","flights":["BX327","BX331","BX373"]},{"id":"BX-FUK","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"FUK","city":"후쿠오카","branch":"","country":"일본","alias":["Fukuoka"],"aptName":"후쿠오카 공항","flights":["BX445","BX453"]},{"id":"BX-CNX","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"CNX","city":"치앙마이","branch":"","country":"태국","alias":["Chiang Mai"],"aptName":"치앙마이 국제공항","flights":["BX9029"]},{"id":"BX-HKG","grp":"BX","chip":"BX","groupLabel":"에어부산","prefix":"BX","airline":"에어부산","airAlias":["Air Busan"],"region":"동남아·일본","iata":"HKG","city":"홍콩","branch":"","country":"홍콩","alias":["Hong Kong","홍콩국제공항"],"aptName":"홍콩 국제공항","flights":["BX9835"]},{"id":"CZ-CAN","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"CAN","city":"광저우","branch":"","country":"중국","alias":["Guangzhou"],"aptName":"광저우 바이윈 공항","flights":["CZ3062","CZ338","CZ340"]},{"id":"CZ-CSX","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"CSX","city":"창사","branch":"","country":"중국","alias":["Changsha"],"aptName":"창사 황화 공항","flights":["CZ3066"]},{"id":"CZ-SZX","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"SZX","city":"선전","branch":"","country":"중국","alias":["Shenzhen"],"aptName":"선전 바오안 공항","flights":["CZ3090"]},{"id":"CZ-PVG","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"PVG","city":"상하이","branch":"푸동","country":"중국","alias":["푸동","Pudong","Shanghai","푸둥"],"aptName":"푸동 국제공항","flights":["CZ314","CZ370"]},{"id":"CZ-PKX","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"PKX","city":"베이징","branch":"다싱","country":"중국","alias":["다싱","Daxing","북경"],"aptName":"베이징 다싱 공항","flights":["CZ316"]},{"id":"CZ-CGO","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"CGO","city":"정저우","branch":"","country":"중국","alias":["Zhengzhou"],"aptName":"정저우 신정 공항","flights":["CZ6010"]},{"id":"CZ-YNJ","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"YNJ","city":"엔지","branch":"","country":"중국","alias":["옌지","연길","Yanji"],"aptName":"옌지 국제공항","flights":["CZ6074"]},{"id":"CZ-WUH","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"WUH","city":"우한","branch":"","country":"중국","alias":["Wuhan"],"aptName":"우한 톈허 공항","flights":["CZ6080"]},{"id":"CZ-YNT","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"YNT","city":"엔타이","branch":"","country":"중국","alias":["옌타이","Yantai"],"aptName":"옌타이 펑라이 공항","flights":[]},{"id":"CZ-URC","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"URC","city":"우루무치","branch":"","country":"중국","alias":["위구르","Ürümqi","Urumqi","우루무치 디워푸","옌타이","Yantai"],"aptName":"우루무치 디워푸 국제공항","flights":["CZ6100"]},{"id":"CZ-CGQ","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"CGQ","city":"창춘","branch":"","country":"중국","alias":["Changchun"],"aptName":"창춘 룽자 공항","flights":["CZ638","CZ688"]},{"id":"CZ-HRB","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"HRB","city":"하얼빈","branch":"","country":"중국","alias":["Harbin"],"aptName":"하얼빈 타이핑 공항","flights":["CZ684","CZ592","CZ692"]},{"id":"CZ-SHE","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"SHE","city":"선양","branch":"","country":"중국","alias":["Shenyang","심양"],"aptName":"선양 타오시안 공항","flights":["CZ652","CZ672","CZ682"]},{"id":"CZ-DLC","grp":"CZ","chip":"CZ","groupLabel":"중국남방항공","prefix":"CZ","airline":"중국남방항공","airAlias":["China Southern","남방항공"],"region":"중국","iata":"DLC","city":"다롄","branch":"","country":"중국","alias":["Dalian","대련"],"aptName":"다롄 저우수이쯔 공항","flights":["CZ676","CZ686","CZ696"]},{"id":"RS-DAD","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"DAD","city":"다낭","branch":"","country":"베트남","alias":["Da Nang","Danang"],"aptName":"다낭 국제공항","flights":["RS095"]},{"id":"RS-CXR","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"CXR","city":"나트랑","branch":"깜라인","country":"베트남","alias":["냐짱","Nha Trang","Cam Ranh","깜라인"],"aptName":"깜라인 국제공항","flights":["RS115"]},{"id":"RS-NRT","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"NRT","city":"도쿄","branch":"나리타","country":"일본","alias":["나리타","Narita","Tokyo"],"aptName":"나리타 국제공항","flights":["RS247","RS259","RS267","RS275","RS277"]},{"id":"RS-KIX","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"KIX","city":"오사카","branch":"간사이","country":"일본","alias":["간사이","Kansai","Osaka"],"aptName":"간사이 국제공항","flights":["RS301","RS353","RS379","RS381"]},{"id":"RS-FUK","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"FUK","city":"후쿠오카","branch":"","country":"일본","alias":["Fukuoka"],"aptName":"후쿠오카 공항","flights":["RS433","RS457"]},{"id":"RS-YGJ","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"YGJ","city":"요나고","branch":"","country":"일본","alias":["Yonago"],"aptName":"요나고 공항","flights":["RS471"]},{"id":"RS-TAK","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"TAK","city":"다카마쓰","branch":"","country":"일본","alias":["Takamatsu","다카마츠"],"aptName":"다카마쓰 공항","flights":["RS297"]},{"id":"RS-DYG","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"DYG","city":"상자저","branch":"","country":"중국","alias":["장자제","Zhangjiajie"],"aptName":"장자제 허화 공항","flights":["RS861"]},{"id":"RS-GUM","grp":"RS","chip":"RS","groupLabel":"에어서울","prefix":"RS","airline":"에어서울","airAlias":["Air Seoul"],"region":"일본·동남아·괌","iata":"GUM","city":"괌","branch":"","country":"괌","alias":["Guam","미국"],"aptName":"괌 국제공항","flights":["RS905","RS913"]},{"id":"AI-DEL","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"AI","airline":"에어인디아","airAlias":["Air India"],"region":"외항사","iata":"DEL","city":"델리","branch":"","country":"인도","alias":["Delhi","뉴델리"],"aptName":"델리 인디라 간디 공항","flights":["AI313"]},{"id":"AM-MEX","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"AM","airline":"아에로멕시코","airAlias":["Aeromexico","Aeroméxico"],"region":"외항사","iata":"MEX","city":"멕시코시티","branch":"","country":"멕시코","alias":["Mexico City","멕시코"],"aptName":"멕시코시티 국제공항","flights":["AM91"]},{"id":"EY-AUH","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"EY","airline":"에티하드항공","airAlias":["Etihad","에티하드"],"region":"외항사","iata":"AUH","city":"아부다비","branch":"","country":"아랍에미리트","alias":["UAE","에미레이트","Abu Dhabi"],"aptName":"아부다비 국제공항","flights":["EY823","EY827"]},{"id":"HU-HAK","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"HU","airline":"하이난항공","airAlias":["Hainan"],"region":"외항사","iata":"HAK","city":"하이커우","branch":"","country":"중국","alias":["하이난","Haikou"],"aptName":"하이커우 메이란 공항","flights":["HU450"]},{"id":"UL-CMB","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"UL","airline":"스리랑카항공","airAlias":["SriLankan","스리랑카"],"region":"외항사","iata":"CMB","city":"콜롬보","branch":"","country":"스리랑카","alias":["Colombo","Sri Lanka"],"aptName":"콜롬보 반다라나이케 공항","flights":["UL471"]},{"id":"VS-LHR","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"VS","airline":"버진 애틀랜틱","airAlias":["버진 애틀랜틱","버진애틀랜틱","Virgin Atlantic","버진","비진"],"region":"외항사","iata":"LHR","city":"런던","branch":"히스로","country":"영국","alias":["히스로","히드로","Heathrow","London","런던 히드로","런던 히스로"],"aptName":"히스로 공항","flights":["VS209"]},{"id":"ZA-KTI","grp":"OTHER","chip":"OTHER","groupLabel":"외항사","prefix":"ZA","airline":"스카이 앙코르항공","airAlias":["Sky Angkor","앙코르항공","스카이 앙코르"],"region":"외항사","iata":"KTI","city":"프놈펜","branch":"테초","country":"캄보디아","alias":["테초","떼조","Phnom Penh","KTI"],"aptName":"테초 국제공항","flights":["ZA216"]},{"id":"KE-NKG-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"NKG","city":"난징","branch":"","country":"중국","alias":["Nanjing"],"aptName":"난징 루커우 공항","flights":["KE101","KE103"]},{"id":"KE-NKG-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"NKG","city":"난징","branch":"","country":"중국","alias":["Nanjing"],"aptName":"난징 루커우 공항","flights":["KE102","KE104"]},{"id":"KE-HGH-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HGH","city":"항저우","branch":"","country":"중국","alias":["Hangzhou"],"aptName":"항저우 샤오산 공항","flights":["KE107","KE109"]},{"id":"KE-HGH-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HGH","city":"항저우","branch":"","country":"중국","alias":["Hangzhou"],"aptName":"항저우 샤오산 공항","flights":["KE108","KE110"]},{"id":"KE-YNJ-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"YNJ","city":"엔지","branch":"","country":"중국","alias":["옌지","연길","Yanji"],"aptName":"옌지 국제공항","flights":["KE115","KE117"]},{"id":"KE-YNJ-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"YNJ","city":"엔지","branch":"","country":"중국","alias":["옌지","연길","Yanji"],"aptName":"옌지 국제공항","flights":["KE116","KE118"]},{"id":"KE-YNZ-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"YNZ","city":"옌청","branch":"","country":"중국","alias":["Yancheng"],"aptName":"옌청 난양 공항","flights":["KE121"]},{"id":"KE-YNZ-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"YNZ","city":"옌청","branch":"","country":"중국","alias":["Yancheng"],"aptName":"옌청 난양 공항","flights":["KE122"]},{"id":"KE-XMN-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"XMN","city":"샤먼","branch":"","country":"중국","alias":["Xiamen"],"aptName":"샤먼 가오치 공항","flights":["KE125"]},{"id":"KE-XMN-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"XMN","city":"샤먼","branch":"","country":"중국","alias":["Xiamen"],"aptName":"샤먼 가오치 공항","flights":["KE126"]},{"id":"KE-FOC-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"FOC","city":"푸저우","branch":"","country":"중국","alias":["Fuzhou"],"aptName":"푸저우 창러 공항","flights":["KE127"]},{"id":"KE-FOC-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"FOC","city":"푸저우","branch":"","country":"중국","alias":["Fuzhou"],"aptName":"푸저우 창러 공항","flights":["KE128"]},{"id":"KE-CGO-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CGO","city":"정저우","branch":"","country":"중국","alias":["Zhengzhou"],"aptName":"정저우 신정 공항","flights":["KE133"]},{"id":"KE-CGO-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CGO","city":"정저우","branch":"","country":"중국","alias":["Zhengzhou"],"aptName":"정저우 신정 공항","flights":["KE134"]},{"id":"KE-XIY-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"XIY","city":"시안","branch":"","country":"중국","alias":["Xi'an","Xian"],"aptName":"시안 셴양 공항","flights":["KE137","KE139"]},{"id":"KE-XIY-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"XIY","city":"시안","branch":"","country":"중국","alias":["Xi'an","Xian"],"aptName":"시안 셴양 공항","flights":["KE138","KE140"]},{"id":"KE-CSX-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CSX","city":"창사","branch":"","country":"중국","alias":["Changsha"],"aptName":"창사 황화 공항","flights":["KE145"]},{"id":"KE-CSX-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CSX","city":"창사","branch":"","country":"중국","alias":["Changsha"],"aptName":"창사 황화 공항","flights":["KE146"]},{"id":"KE-HFE-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HFE","city":"허페이","branch":"","country":"중국","alias":["Hefei"],"aptName":"허페이 신차오 공항","flights":["KE155"]},{"id":"KE-HFE-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HFE","city":"허페이","branch":"","country":"중국","alias":["Hefei"],"aptName":"허페이 신차오 공항","flights":["KE156"]},{"id":"KE-WUH-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"WUH","city":"우한","branch":"","country":"중국","alias":["Wuhan"],"aptName":"우한 톈허 공항","flights":["KE159"]},{"id":"KE-WUH-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"WUH","city":"우한","branch":"","country":"중국","alias":["Wuhan"],"aptName":"우한 톈허 공항","flights":["KE160"]},{"id":"KE-KMG-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"KMG","city":"쿤밍","branch":"","country":"중국","alias":["Kunming"],"aptName":"쿤밍 창수이 공항","flights":["KE161"]},{"id":"KE-KMG-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"KMG","city":"쿤밍","branch":"","country":"중국","alias":["Kunming"],"aptName":"쿤밍 창수이 공항","flights":["KE162"]},{"id":"KE-DYG-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"DYG","city":"상자저","branch":"","country":"중국","alias":["장자제","Zhangjiajie"],"aptName":"장자제 허화 공항","flights":["KE163"]},{"id":"KE-DYG-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"DYG","city":"상자저","branch":"","country":"중국","alias":["장자제","Zhangjiajie"],"aptName":"장자제 허화 공항","flights":["KE164"]},{"id":"KE-TFU-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TFU","city":"청두","branch":"톈푸","country":"중국","alias":["톈푸","Chengdu"],"aptName":"청두 톈푸 공항","flights":["KE173"]},{"id":"KE-TFU-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TFU","city":"청두","branch":"톈푸","country":"중국","alias":["톈푸","Chengdu"],"aptName":"청두 톈푸 공항","flights":["KE174"]},{"id":"KE-CGQ-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CGQ","city":"창춘","branch":"","country":"중국","alias":["Changchun"],"aptName":"창춘 룽자 공항","flights":["KE189"]},{"id":"KE-CGQ-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CGQ","city":"창춘","branch":"","country":"중국","alias":["Changchun"],"aptName":"창춘 룽자 공항","flights":["KE190"]},{"id":"KE-HRB-D","dir":"D","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HRB","city":"하얼빈","branch":"","country":"중국","alias":["Harbin"],"aptName":"하얼빈 타이핑 공항","flights":["KE197"]},{"id":"KE-HRB-A","dir":"A","grp":"KE-CN-1","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"HRB","city":"하얼빈","branch":"","country":"중국","alias":["Harbin"],"aptName":"하얼빈 타이핑 공항","flights":["KE198"]},{"id":"KE-HKG-D","dir":"D","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"HKG","city":"홍콩","branch":"","country":"홍콩","alias":["Hong Kong","홍콩국제공항"],"aptName":"홍콩 국제공항","flights":["KE2001","KE2003","KE2005","KE2007","KE2011"]},{"id":"KE-HKG-A","dir":"A","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"HKG","city":"홍콩","branch":"","country":"홍콩","alias":["Hong Kong","홍콩국제공항"],"aptName":"홍콩 국제공항","flights":["KE2002","KE2004","KE2006","KE2008","KE2012"]},{"id":"KE-MFM-D","dir":"D","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"MFM","city":"마카오","branch":"","country":"마카오","alias":["Macau","Macao"],"aptName":"마카오 국제공항","flights":["KE2015"]},{"id":"KE-MFM-A","dir":"A","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"MFM","city":"마카오","branch":"","country":"마카오","alias":["Macau","Macao"],"aptName":"마카오 국제공항","flights":["KE2016"]},{"id":"KE-TPE-D","dir":"D","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"TPE","city":"타이베이","branch":"타오위안","country":"대만","alias":["타오위안","Taoyuan","Taipei","타이완"],"aptName":"타오위안 국제공항","flights":["KE2021","KE2025","KE2027","KE2029"]},{"id":"KE-TPE-A","dir":"A","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"TPE","city":"타이베이","branch":"타오위안","country":"대만","alias":["타오위안","Taoyuan","Taipei","타이완"],"aptName":"타오위안 국제공항","flights":["KE2022","KE2026","KE2028","KE2030"]},{"id":"KE-RMQ-D","dir":"D","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"RMQ","city":"타이중","branch":"","country":"대만","alias":["Taichung"],"aptName":"타이중 칭취안강 공항","flights":["KE2031"]},{"id":"KE-RMQ-A","dir":"A","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"RMQ","city":"타이중","branch":"","country":"대만","alias":["Taichung"],"aptName":"타이중 칭취안강 공항","flights":["KE2032"]},{"id":"KE-UBN-D","dir":"D","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"UBN","city":"울란바토르","branch":"","country":"몽골","alias":["Ulaanbaatar","울란바타르"],"aptName":"칭기즈칸 국제공항","flights":["KE2043","KE2045"]},{"id":"KE-UBN-A","dir":"A","grp":"KE-MN","chip":"KE-MN","groupLabel":"대한항공 (중국, 몽골)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국·몽골","iata":"UBN","city":"울란바토르","branch":"","country":"몽골","alias":["Ulaanbaatar","울란바타르"],"aptName":"칭기즈칸 국제공항","flights":["KE2044","KE2046"]},{"id":"KE-TSN-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TSN","city":"톈진","branch":"","country":"중국","alias":["Tianjin"],"aptName":"톈진 빈하이 공항","flights":["KE805","KE809"]},{"id":"KE-TSN-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TSN","city":"톈진","branch":"","country":"중국","alias":["Tianjin"],"aptName":"톈진 빈하이 공항","flights":["KE806","KE810"]},{"id":"KE-SHE-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"SHE","city":"선양","branch":"","country":"중국","alias":["Shenyang"],"aptName":"선양 타오시안 공항","flights":["KE831","KE833"]},{"id":"KE-SHE-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"SHE","city":"선양","branch":"","country":"중국","alias":["Shenyang"],"aptName":"선양 타오시안 공항","flights":["KE832","KE834"]},{"id":"KE-SZX-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"SZX","city":"선전","branch":"","country":"중국","alias":["Shenzhen"],"aptName":"선전 바오안 공항","flights":["KE835","KE837"]},{"id":"KE-SZX-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"SZX","city":"선전","branch":"","country":"중국","alias":["Shenzhen"],"aptName":"선전 바오안 공항","flights":["KE836","KE838"]},{"id":"KE-TAO-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TAO","city":"칭다오","branch":"","country":"중국","alias":["Qingdao"],"aptName":"칭다오 자오둥 공항","flights":["KE841","KE843"]},{"id":"KE-TAO-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"TAO","city":"칭다오","branch":"","country":"중국","alias":["Qingdao"],"aptName":"칭다오 자오둥 공항","flights":["KE842","KE844"]},{"id":"KE-PEK-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"PEK","city":"베이징","branch":"서우두","country":"중국","alias":["서우두","Shoudu","Beijing","북경"],"aptName":"베이징 서우두 공항","flights":["KE851","KE853","KE855","KE859","KE861","KE863"]},{"id":"KE-PEK-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"PEK","city":"베이징","branch":"서우두","country":"중국","alias":["서우두","Shoudu","Beijing","북경"],"aptName":"베이징 서우두 공항","flights":["KE852","KE854","KE856","KE860","KE862","KE864"]},{"id":"KE-CAN-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CAN","city":"광저우","branch":"","country":"중국","alias":["Guangzhou"],"aptName":"광저우 바이윈 공항","flights":["KE865","KE867","KE869"]},{"id":"KE-CAN-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"CAN","city":"광저우","branch":"","country":"중국","alias":["Guangzhou"],"aptName":"광저우 바이윈 공항","flights":["KE866","KE868","KE870"]},{"id":"KE-DLC-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"DLC","city":"다롄","branch":"","country":"중국","alias":["Dalian"],"aptName":"다롄 저우수이쯔 공항","flights":["KE871","KE873"]},{"id":"KE-DLC-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"DLC","city":"다롄","branch":"","country":"중국","alias":["Dalian"],"aptName":"다롄 저우수이쯔 공항","flights":["KE872","KE874"]},{"id":"KE-PVG-D","dir":"D","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"PVG","city":"상하이","branch":"푸동","country":"중국","alias":["푸동","Pudong","Shanghai","푸둥"],"aptName":"푸동 국제공항","flights":["KE881","KE883","KE885","KE887","KE889","KE891","KE893"]},{"id":"KE-PVG-A","dir":"A","grp":"KE-CN-2","chip":"KE-CN","groupLabel":"대한항공 (중국)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중국","iata":"PVG","city":"상하이","branch":"푸동","country":"중국","alias":["푸동","Pudong","Shanghai","푸둥"],"aptName":"푸동 국제공항","flights":["KE882","KE884","KE886","KE888","KE890","KE892","KE894"]},{"id":"KE-CDG-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"CDG","city":"파리","branch":"","country":"프랑스","alias":["샤를드골","Charles de Gaulle","Paris"],"aptName":"파리 샤를드골 공항","flights":["KE901","KE903"]},{"id":"KE-CDG-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"CDG","city":"파리","branch":"","country":"프랑스","alias":["샤를드골","Charles de Gaulle","Paris"],"aptName":"파리 샤를드골 공항","flights":["KE902","KE904"]},{"id":"KE-LHR-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"LHR","city":"런던","branch":"히스로","country":"영국","alias":["히스로","Heathrow","London"],"aptName":"히스로 공항","flights":["KE907","KE909"]},{"id":"KE-LHR-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"LHR","city":"런던","branch":"히스로","country":"영국","alias":["히스로","Heathrow","London"],"aptName":"히스로 공항","flights":["KE908","KE910"]},{"id":"KE-MAD-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"MAD","city":"마드리드","branch":"","country":"스페인","alias":["Madrid"],"aptName":"마드리드 바라하스 공항","flights":["KE913"]},{"id":"KE-MAD-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"MAD","city":"마드리드","branch":"","country":"스페인","alias":["Madrid"],"aptName":"마드리드 바라하스 공항","flights":["KE914"]},{"id":"KE-BCN-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"BCN","city":"바르셀로나","branch":"","country":"스페인","alias":["Barcelona"],"aptName":"바르셀로나 엘프라트 공항","flights":["KE915"]},{"id":"KE-BCN-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"BCN","city":"바르셀로나","branch":"","country":"스페인","alias":["Barcelona"],"aptName":"바르셀로나 엘프라트 공항","flights":["KE916"]},{"id":"KE-LIS-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"LIS","city":"리스본","branch":"","country":"포르투갈","alias":["Lisbon"],"aptName":"리스본 공항","flights":["KE921"]},{"id":"KE-LIS-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"LIS","city":"리스본","branch":"","country":"포르투갈","alias":["Lisbon"],"aptName":"리스본 공항","flights":["KE922"]},{"id":"KE-AMS-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"AMS","city":"암스테르담","branch":"","country":"네덜란드","alias":["Amsterdam"],"aptName":"스키폴 공항","flights":["KE925"]},{"id":"KE-AMS-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"AMS","city":"암스테르담","branch":"","country":"네덜란드","alias":["Amsterdam"],"aptName":"스키폴 공항","flights":["KE926"]},{"id":"KE-MXP-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"MXP","city":"밀라노","branch":"말펜사","country":"이탈리아","alias":["말펜사","Malpensa","Milan"],"aptName":"밀라노 말펜사 공항","flights":["KE927"]},{"id":"KE-MXP-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"MXP","city":"밀라노","branch":"말펜사","country":"이탈리아","alias":["말펜사","Malpensa","Milan"],"aptName":"밀라노 말펜사 공항","flights":["KE928"]},{"id":"KE-FCO-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"FCO","city":"로마","branch":"","country":"이탈리아","alias":["Rome"],"aptName":"로마 피우미치노 공항","flights":["KE931"]},{"id":"KE-FCO-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"FCO","city":"로마","branch":"","country":"이탈리아","alias":["Rome"],"aptName":"로마 피우미치노 공항","flights":["KE932"]},{"id":"KE-VIE-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"VIE","city":"빈","branch":"","country":"오스트리아","alias":["비엔나","Vienna"],"aptName":"빈 국제공항","flights":["KE937"]},{"id":"KE-VIE-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"VIE","city":"빈","branch":"","country":"오스트리아","alias":["비엔나","Vienna"],"aptName":"빈 국제공항","flights":["KE938"]},{"id":"KE-FRA-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"FRA","city":"프랑크푸르트","branch":"","country":"독일","alias":["Frankfurt"],"aptName":"프랑크푸르트 공항","flights":["KE945"]},{"id":"KE-FRA-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"FRA","city":"프랑크푸르트","branch":"","country":"독일","alias":["Frankfurt"],"aptName":"프랑크푸르트 공항","flights":["KE946"]},{"id":"KE-IST-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"IST","city":"이스탄불","branch":"","country":"튀르키예","alias":["터키","Türkiye","Turkey","Istanbul"],"aptName":"이스탄불 공항","flights":["KE955"]},{"id":"KE-IST-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"IST","city":"이스탄불","branch":"","country":"튀르키예","alias":["터키","Türkiye","Turkey","Istanbul"],"aptName":"이스탄불 공항","flights":["KE956"]},{"id":"KE-BUD-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"BUD","city":"부다페스트","branch":"","country":"헝가리","alias":["Budapest"],"aptName":"부다페스트 리스트 페렌츠 공항","flights":["KE963"]},{"id":"KE-BUD-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"BUD","city":"부다페스트","branch":"","country":"헝가리","alias":["Budapest"],"aptName":"부다페스트 리스트 페렌츠 공항","flights":["KE964"]},{"id":"KE-PRG-D","dir":"D","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"PRG","city":"프라하","branch":"","country":"체코","alias":["Prague"],"aptName":"프라하 바츨라프 하벨 공항","flights":["KE969"]},{"id":"KE-PRG-A","dir":"A","grp":"KE-EU","chip":"KE-EU","groupLabel":"대한항공 (유럽)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"유럽","iata":"PRG","city":"프라하","branch":"","country":"체코","alias":["Prague"],"aptName":"프라하 바츨라프 하벨 공항","flights":["KE970"]},{"id":"KE-AOJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"AOJ","city":"아오모리","branch":"","country":"일본","alias":["Aomori"],"aptName":"아오모리 공항","flights":["KE2193"]},{"id":"KE-AOJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"AOJ","city":"아오모리","branch":"","country":"일본","alias":["Aomori"],"aptName":"아오모리 공항","flights":["KE2194"]},{"id":"KE-CTS-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"CTS","city":"삿포로","branch":"","country":"일본","alias":["Sapporo","신치토세","치토세","Chitose"],"aptName":"신치토세 공항","flights":["KE761","KE765","KE769"]},{"id":"KE-CTS-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"CTS","city":"삿포로","branch":"","country":"일본","alias":["Sapporo","신치토세","치토세","Chitose"],"aptName":"신치토세 공항","flights":["KE762","KE766","KE770"]},{"id":"KE-FUK-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"FUK","city":"후쿠오카","branch":"","country":"일본","alias":["Fukuoka"],"aptName":"후쿠오카 공항","flights":["KE777","KE779","KE781","KE787","KE791"]},{"id":"KE-FUK-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"FUK","city":"후쿠오카","branch":"","country":"일본","alias":["Fukuoka"],"aptName":"후쿠오카 공항","flights":["KE778","KE780","KE782","KE788","KE792"]},{"id":"KE-HIJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"HIJ","city":"히로시마","branch":"","country":"일본","alias":["Hiroshima"],"aptName":"히로시마 공항","flights":["KE2183"]},{"id":"KE-HIJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"HIJ","city":"히로시마","branch":"","country":"일본","alias":["Hiroshima"],"aptName":"히로시마 공항","flights":["KE2184"]},{"id":"KE-HND-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"HND","city":"도쿄","branch":"하네다","country":"일본","alias":["하네다","Haneda","Tokyo"],"aptName":"하네다 공항","flights":["KE751","KE755"]},{"id":"KE-HND-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"HND","city":"도쿄","branch":"하네다","country":"일본","alias":["하네다","Haneda","Tokyo"],"aptName":"하네다 공항","flights":["KE752","KE756"]},{"id":"KE-KIJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KIJ","city":"니가타","branch":"","country":"일본","alias":["Niigata"],"aptName":"니가타 공항","flights":["KE2197"]},{"id":"KE-KIJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KIJ","city":"니가타","branch":"","country":"일본","alias":["Niigata"],"aptName":"니가타 공항","flights":["KE2198"]},{"id":"KE-KIX-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KIX","city":"오사카","branch":"간사이","country":"일본","alias":["간사이","Kansai","Osaka"],"aptName":"간사이 국제공항","flights":["KE721","KE723","KE725","KE727","KE729","KE733","KE735","KE737","KE739"]},{"id":"KE-KIX-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KIX","city":"오사카","branch":"간사이","country":"일본","alias":["간사이","Kansai","Osaka"],"aptName":"간사이 국제공항","flights":["KE722","KE724","KE726","KE728","KE730","KE734","KE736","KE738","KE740"]},{"id":"KE-KMI-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMI","city":"미야자키","branch":"","country":"일본","alias":["Miyazaki"],"aptName":"미야자키 블루밍 공항","flights":["KE2163"]},{"id":"KE-KMI-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMI","city":"미야자키","branch":"","country":"일본","alias":["Miyazaki"],"aptName":"미야자키 블루밍 공항","flights":["KE2164"]},{"id":"KE-KMJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMJ","city":"구마모토","branch":"","country":"일본","alias":["Kumamoto"],"aptName":"구마모토 공항","flights":["KE2155"]},{"id":"KE-KMJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMJ","city":"구마모토","branch":"","country":"일본","alias":["Kumamoto"],"aptName":"구마모토 공항","flights":["KE2156"]},{"id":"KE-KMQ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMQ","city":"고마쓰","branch":"","country":"일본","alias":["Komatsu","이시카와"],"aptName":"고마쓰 공항","flights":["KE2189"]},{"id":"KE-KMQ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KMQ","city":"고마쓰","branch":"","country":"일본","alias":["Komatsu","이시카와"],"aptName":"고마쓰 공항","flights":["KE2190"]},{"id":"KE-KOJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KOJ","city":"가고시마","branch":"","country":"일본","alias":["Kagoshima"],"aptName":"가고시마 공항","flights":["KE2179"]},{"id":"KE-KOJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"KOJ","city":"가고시마","branch":"","country":"일본","alias":["Kagoshima"],"aptName":"가고시마 공항","flights":["KE2180"]},{"id":"KE-NGO-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NGO","city":"나고야","branch":"","country":"일본","alias":["Nagoya","주부"],"aptName":"주부 국제공항","flights":["KE743","KE745","KE747","KE749"]},{"id":"KE-NGO-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NGO","city":"나고야","branch":"","country":"일본","alias":["Nagoya","주부"],"aptName":"주부 국제공항","flights":["KE744","KE746","KE748","KE750"]},{"id":"KE-NGS-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NGS","city":"나가사키","branch":"","country":"일본","alias":["Nagasaki"],"aptName":"나가사키 공항","flights":["KE2191"]},{"id":"KE-NGS-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NGS","city":"나가사키","branch":"","country":"일본","alias":["Nagasaki"],"aptName":"나가사키 공항","flights":["KE2192"]},{"id":"KE-NRT-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NRT","city":"도쿄","branch":"나리타","country":"일본","alias":["나리타","Narita","Tokyo"],"aptName":"나리타 국제공항","flights":["KE701","KE703","KE705","KE707","KE711","KE713","KE715","KE717"]},{"id":"KE-NRT-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"NRT","city":"도쿄","branch":"나리타","country":"일본","alias":["나리타","Narita","Tokyo"],"aptName":"나리타 국제공항","flights":["KE702","KE704","KE706","KE708","KE712","KE714","KE716","KE718"]},{"id":"KE-OIT-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OIT","city":"오이타","branch":"","country":"일본","alias":["Oita"],"aptName":"오이타 공항","flights":["KE2177"]},{"id":"KE-OIT-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OIT","city":"오이타","branch":"","country":"일본","alias":["Oita"],"aptName":"오이타 공항","flights":["KE2178"]},{"id":"KE-OKA-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OKA","city":"오키나와","branch":"","country":"일본","alias":["Okinawa","나하","Naha"],"aptName":"나하 공항","flights":["KE2147","KE2149"]},{"id":"KE-OKA-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OKA","city":"오키나와","branch":"","country":"일본","alias":["Okinawa","나하","Naha"],"aptName":"나하 공항","flights":["KE2148","KE2150"]},{"id":"KE-OKJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OKJ","city":"오카야마","branch":"","country":"일본","alias":["Okayama"],"aptName":"오카야마 공항","flights":["KE2185"]},{"id":"KE-OKJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"OKJ","city":"오카야마","branch":"","country":"일본","alias":["Okayama"],"aptName":"오카야마 공항","flights":["KE2186"]},{"id":"KE-SDJ-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"SDJ","city":"센다이","branch":"","country":"일본","alias":["Sendai"],"aptName":"센다이 공항","flights":["KE2195"]},{"id":"KE-SDJ-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"SDJ","city":"센다이","branch":"","country":"일본","alias":["Sendai"],"aptName":"센다이 공항","flights":["KE2196"]},{"id":"KE-UKB-D","dir":"D","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"UKB","city":"고베","branch":"","country":"일본","alias":["Kobe"],"aptName":"고베 공항","flights":["KE2167","KE2171","KE2173"]},{"id":"KE-UKB-A","dir":"A","grp":"KE-JP","chip":"KE-JP","groupLabel":"대한항공 (일본)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"일본","iata":"UKB","city":"고베","branch":"","country":"일본","alias":["Kobe"],"aptName":"고베 공항","flights":["KE2168","KE2172","KE2174"]},{"id":"KE-BKK-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"BKK","city":"방콕","branch":"수완나품","country":"태국","alias":["수완나품","Suvarnabhumi","Bangkok"],"aptName":"수완나품 국제공항","flights":["KE651","KE653","KE657","KE659","KE661","KE667"]},{"id":"KE-BKK-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"BKK","city":"방콕","branch":"수완나품","country":"태국","alias":["수완나품","Suvarnabhumi","Bangkok"],"aptName":"수완나품 국제공항","flights":["KE652","KE654","KE658","KE660","KE662","KE668"]},{"id":"KE-CEB-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CEB","city":"세부","branch":"","country":"필리핀","alias":["Cebu","막탄"],"aptName":"막탄 세부 국제공항","flights":["KE601"]},{"id":"KE-CEB-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CEB","city":"세부","branch":"","country":"필리핀","alias":["Cebu","막탄"],"aptName":"막탄 세부 국제공항","flights":["KE602"]},{"id":"KE-CGK-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CGK","city":"자카르타","branch":"","country":"인도네시아","alias":["Jakarta","수카르노하타"],"aptName":"수카르노 하타 국제공항","flights":["KE435","KE437"]},{"id":"KE-CGK-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CGK","city":"자카르타","branch":"","country":"인도네시아","alias":["Jakarta","수카르노하타"],"aptName":"수카르노 하타 국제공항","flights":["KE436","KE438"]},{"id":"KE-CNX-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CNX","city":"치앙마이","branch":"","country":"태국","alias":["Chiang Mai"],"aptName":"치앙마이 국제공항","flights":["KE683"]},{"id":"KE-CNX-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CNX","city":"치앙마이","branch":"","country":"태국","alias":["Chiang Mai"],"aptName":"치앙마이 국제공항","flights":["KE684"]},{"id":"KE-CRK-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CRK","city":"클락","branch":"","country":"필리핀","alias":["Clark","클라크"],"aptName":"클락 국제공항","flights":["KE605"]},{"id":"KE-CRK-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CRK","city":"클락","branch":"","country":"필리핀","alias":["Clark","클라크"],"aptName":"클락 국제공항","flights":["KE606"]},{"id":"KE-CXR-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CXR","city":"나트랑","branch":"깜라인","country":"베트남","alias":["냐짱","Nha Trang","Cam Ranh","깜라인"],"aptName":"깜라인 국제공항","flights":["KE467"]},{"id":"KE-CXR-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"CXR","city":"나트랑","branch":"깜라인","country":"베트남","alias":["냐짱","Nha Trang","Cam Ranh","깜라인"],"aptName":"깜라인 국제공항","flights":["KE468"]},{"id":"KE-DAD-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DAD","city":"다낭","branch":"","country":"베트남","alias":["Da Nang","Danang"],"aptName":"다낭 국제공항","flights":["KE457","KE459"]},{"id":"KE-DAD-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DAD","city":"다낭","branch":"","country":"베트남","alias":["Da Nang","Danang"],"aptName":"다낭 국제공항","flights":["KE458","KE460"]},{"id":"KE-DEL-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DEL","city":"델리","branch":"","country":"인도","alias":["Delhi","뉴델리"],"aptName":"델리 인디라 간디 공항","flights":["KE497"]},{"id":"KE-DEL-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DEL","city":"델리","branch":"","country":"인도","alias":["Delhi","뉴델리"],"aptName":"델리 인디라 간디 공항","flights":["KE498"]},{"id":"KE-DPS-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DPS","city":"발리","branch":"덴파사르","country":"인도네시아","alias":["덴파사르","Denpasar","Bali"],"aptName":"응우라 라이 국제공항","flights":["KE431","KE433"]},{"id":"KE-DPS-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"DPS","city":"발리","branch":"덴파사르","country":"인도네시아","alias":["덴파사르","Denpasar","Bali"],"aptName":"응우라 라이 국제공항","flights":["KE432","KE434"]},{"id":"KE-HAN-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"HAN","city":"하노이","branch":"","country":"베트남","alias":["Hanoi","노이바이"],"aptName":"노이바이 국제공항","flights":["KE441","KE445","KE447","KE449"]},{"id":"KE-HAN-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"HAN","city":"하노이","branch":"","country":"베트남","alias":["Hanoi","노이바이"],"aptName":"노이바이 국제공항","flights":["KE442","KE446","KE448","KE450"]},{"id":"KE-HKT-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"HKT","city":"푸껫","branch":"","country":"태국","alias":["푸켓","Phuket"],"aptName":"푸껫 국제공항","flights":["KE675","KE677"]},{"id":"KE-HKT-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"HKT","city":"푸껫","branch":"","country":"태국","alias":["푸켓","Phuket"],"aptName":"푸껫 국제공항","flights":["KE676","KE678"]},{"id":"KE-KTI-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KTI","city":"프놈펜","branch":"테초","country":"캄보디아","alias":["테초","Phnom Penh"],"aptName":"테초 국제공항","flights":["KE689","KE691"]},{"id":"KE-KTI-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KTI","city":"프놈펜","branch":"테초","country":"캄보디아","alias":["테초","Phnom Penh"],"aptName":"테초 국제공항","flights":["KE690","KE692"]},{"id":"KE-KTM-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KTM","city":"카트만두","branch":"","country":"네팔","alias":["Kathmandu"],"aptName":"트리부반 국제공항","flights":["KE695"]},{"id":"KE-KTM-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KTM","city":"카트만두","branch":"","country":"네팔","alias":["Kathmandu"],"aptName":"트리부반 국제공항","flights":["KE696"]},{"id":"KE-KUL-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KUL","city":"쿠알라룸푸르","branch":"","country":"말레이시아","alias":["Kuala Lumpur"],"aptName":"쿠알라룸푸르 국제공항","flights":["KE427"]},{"id":"KE-KUL-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"KUL","city":"쿠알라룸푸르","branch":"","country":"말레이시아","alias":["Kuala Lumpur"],"aptName":"쿠알라룸푸르 국제공항","flights":["KE428"]},{"id":"KE-MNL-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"MNL","city":"마닐라","branch":"","country":"필리핀","alias":["Manila","니노이 아키노"],"aptName":"니노이 아키노 국제공항","flights":["KE615","KE621","KE623","KE625","KE629"]},{"id":"KE-MNL-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"MNL","city":"마닐라","branch":"","country":"필리핀","alias":["Manila","니노이 아키노"],"aptName":"니노이 아키노 국제공항","flights":["KE616","KE622","KE624","KE626","KE630"]},{"id":"KE-PQC-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"PQC","city":"푸꾸옥","branch":"","country":"베트남","alias":["Phu Quoc","푸쿠옥"],"aptName":"푸꾸옥 국제공항","flights":["KE485"]},{"id":"KE-PQC-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"PQC","city":"푸꾸옥","branch":"","country":"베트남","alias":["Phu Quoc","푸쿠옥"],"aptName":"푸꾸옥 국제공항","flights":["KE486"]},{"id":"KE-RGN-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"RGN","city":"양곤","branch":"","country":"미얀마","alias":["Yangon","Rangoon"],"aptName":"양곤 국제공항","flights":["KE491"]},{"id":"KE-RGN-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"RGN","city":"양곤","branch":"","country":"미얀마","alias":["Yangon","Rangoon"],"aptName":"양곤 국제공항","flights":["KE492"]},{"id":"KE-SGN-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"SGN","city":"호찌민","branch":"","country":"베트남","alias":["호치민","Ho Chi Minh","사이공"],"aptName":"떤선녓 국제공항","flights":["KE469","KE471","KE475","KE477","KE479"]},{"id":"KE-SGN-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"SGN","city":"호찌민","branch":"","country":"베트남","alias":["호치민","Ho Chi Minh","사이공"],"aptName":"떤선녓 국제공항","flights":["KE470","KE472","KE476","KE478","KE480"]},{"id":"KE-SIN-D","dir":"D","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"SIN","city":"싱가포르","branch":"","country":"싱가포르","alias":["Singapore","창이"],"aptName":"창이 국제공항","flights":["KE641","KE643","KE645","KE647"]},{"id":"KE-SIN-A","dir":"A","grp":"KE-SEA","chip":"KE-SEA","groupLabel":"대한항공 (동남아)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"동남아","iata":"SIN","city":"싱가포르","branch":"","country":"싱가포르","alias":["Singapore","창이"],"aptName":"창이 국제공항","flights":["KE642","KE644","KE646","KE648"]},{"id":"KE-ATL-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"ATL","city":"애틀랜타","branch":"","country":"미국","alias":["Atlanta"],"aptName":"하츠필드 잭슨 애틀랜타 국제공항","flights":["KE33","KE35"]},{"id":"KE-ATL-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"ATL","city":"애틀랜타","branch":"","country":"미국","alias":["Atlanta"],"aptName":"하츠필드 잭슨 애틀랜타 국제공항","flights":["KE34","KE36"]},{"id":"KE-BOS-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"BOS","city":"보스턴","branch":"","country":"미국","alias":["Boston"],"aptName":"로건 국제공항","flights":["KE91"]},{"id":"KE-BOS-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"BOS","city":"보스턴","branch":"","country":"미국","alias":["Boston"],"aptName":"로건 국제공항","flights":["KE92"]},{"id":"KE-DFW-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"DFW","city":"댈러스","branch":"","country":"미국","alias":["Dallas","포트워스","Fort Worth"],"aptName":"댈러스 포트워스 국제공항","flights":["KE31"]},{"id":"KE-DFW-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"DFW","city":"댈러스","branch":"","country":"미국","alias":["Dallas","포트워스","Fort Worth"],"aptName":"댈러스 포트워스 국제공항","flights":["KE32"]},{"id":"KE-HNL-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"HNL","city":"호놀룰루","branch":"","country":"미국","alias":["Honolulu","하와이"],"aptName":"호놀룰루 국제공항","flights":["KE51","KE53"]},{"id":"KE-HNL-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"HNL","city":"호놀룰루","branch":"","country":"미국","alias":["Honolulu","하와이"],"aptName":"호놀룰루 국제공항","flights":["KE52","KE54"]},{"id":"KE-IAD-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"IAD","city":"워싱턴","branch":"","country":"미국","alias":["워싱턴 D.C.","Washington","덜레스"],"aptName":"워싱턴 덜레스 국제공항","flights":["KE93"]},{"id":"KE-IAD-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"IAD","city":"워싱턴","branch":"","country":"미국","alias":["워싱턴 D.C.","Washington","덜레스"],"aptName":"워싱턴 덜레스 국제공항","flights":["KE94"]},{"id":"KE-JFK-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"JFK","city":"뉴욕","branch":"","country":"미국","alias":["존 F. 케네디","John F. Kennedy","New York"],"aptName":"존 F. 케네디 국제공항","flights":["KE81","KE83","KE85","KE87"]},{"id":"KE-JFK-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"JFK","city":"뉴욕","branch":"","country":"미국","alias":["존 F. 케네디","John F. Kennedy","New York"],"aptName":"존 F. 케네디 국제공항","flights":["KE82","KE84","KE86","KE88"]},{"id":"KE-LAS-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"LAS","city":"라스베이거스","branch":"","country":"미국","alias":["라스베가스","Las Vegas"],"aptName":"해리 리드 국제공항","flights":["KE5"]},{"id":"KE-LAS-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"LAS","city":"라스베이거스","branch":"","country":"미국","alias":["라스베가스","Las Vegas"],"aptName":"해리 리드 국제공항","flights":["KE6"]},{"id":"KE-LAX-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"LAX","city":"로스앤젤레스","branch":"","country":"미국","alias":["Los Angeles","LA"],"aptName":"로스앤젤레스 국제공항","flights":["KE11","KE15","KE17","KE19"]},{"id":"KE-LAX-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"LAX","city":"로스앤젤레스","branch":"","country":"미국","alias":["Los Angeles","LA"],"aptName":"로스앤젤레스 국제공항","flights":["KE12","KE16","KE18","KE20"]},{"id":"KE-ORD-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"ORD","city":"시카고","branch":"","country":"미국","alias":["Chicago","오헤어"],"aptName":"오헤어 국제공항","flights":["KE37"]},{"id":"KE-ORD-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"ORD","city":"시카고","branch":"","country":"미국","alias":["Chicago","오헤어"],"aptName":"오헤어 국제공항","flights":["KE38"]},{"id":"KE-SEA-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"SEA","city":"시애틀","branch":"","country":"미국","alias":["Seattle","타코마"],"aptName":"시애틀 터코마 국제공항","flights":["KE41","KE47"]},{"id":"KE-SEA-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"SEA","city":"시애틀","branch":"","country":"미국","alias":["Seattle","타코마"],"aptName":"시애틀 터코마 국제공항","flights":["KE42","KE48"]},{"id":"KE-SFO-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"SFO","city":"샌프란시스코","branch":"","country":"미국","alias":["San Francisco"],"aptName":"샌프란시스코 국제공항","flights":["KE23","KE27"]},{"id":"KE-SFO-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"SFO","city":"샌프란시스코","branch":"","country":"미국","alias":["San Francisco"],"aptName":"샌프란시스코 국제공항","flights":["KE24","KE28"]},{"id":"KE-YVR-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"YVR","city":"밴쿠버","branch":"","country":"캐나다","alias":["Vancouver"],"aptName":"밴쿠버 국제공항","flights":["KE71","KE75"]},{"id":"KE-YVR-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"YVR","city":"밴쿠버","branch":"","country":"캐나다","alias":["Vancouver"],"aptName":"밴쿠버 국제공항","flights":["KE72","KE76"]},{"id":"KE-YYZ-D","dir":"D","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"YYZ","city":"토론토","branch":"","country":"캐나다","alias":["Toronto"],"aptName":"토론토 피어슨 국제공항","flights":["KE77"]},{"id":"KE-YYZ-A","dir":"A","grp":"KE-AM","chip":"KE-AM","groupLabel":"대한항공 (미주)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"미주","iata":"YYZ","city":"토론토","branch":"","country":"캐나다","alias":["Toronto"],"aptName":"토론토 피어슨 국제공항","flights":["KE78"]},{"id":"KE-AKL-D","dir":"D","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"AKL","city":"오클랜드","branch":"","country":"뉴질랜드","alias":["Auckland"],"aptName":"오클랜드 국제공항","flights":["KE411"]},{"id":"KE-AKL-A","dir":"A","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"AKL","city":"오클랜드","branch":"","country":"뉴질랜드","alias":["Auckland"],"aptName":"오클랜드 국제공항","flights":["KE412"]},{"id":"KE-BNE-D","dir":"D","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"BNE","city":"브리즈번","branch":"","country":"호주","alias":["Brisbane"],"aptName":"브리즈번 공항","flights":["KE407"]},{"id":"KE-BNE-A","dir":"A","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"BNE","city":"브리즈번","branch":"","country":"호주","alias":["Brisbane"],"aptName":"브리즈번 공항","flights":["KE408"]},{"id":"KE-GUM-D","dir":"D","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"GUM","city":"괌","branch":"","country":"괌","alias":["Guam","미국"],"aptName":"괌 국제공항","flights":["KE415","KE417"]},{"id":"KE-GUM-A","dir":"A","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"GUM","city":"괌","branch":"","country":"괌","alias":["Guam","미국"],"aptName":"괌 국제공항","flights":["KE416","KE418"]},{"id":"KE-MEL-D","dir":"D","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"MEL","city":"멜버른","branch":"","country":"호주","alias":["Melbourne"],"aptName":"멜버른 공항","flights":["KE409"]},{"id":"KE-MEL-A","dir":"A","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"MEL","city":"멜버른","branch":"","country":"호주","alias":["Melbourne"],"aptName":"멜버른 공항","flights":["KE410"]},{"id":"KE-SYD-D","dir":"D","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"SYD","city":"시드니","branch":"","country":"호주","alias":["Sydney"],"aptName":"시드니 국제공항","flights":["KE401","KE403"]},{"id":"KE-SYD-A","dir":"A","grp":"KE-OC","chip":"KE-OC","groupLabel":"대한항공 (대양주·괌)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"대양주·괌","iata":"SYD","city":"시드니","branch":"","country":"호주","alias":["Sydney"],"aptName":"시드니 국제공항","flights":["KE402","KE404"]},{"id":"KE-CAI-D","dir":"D","grp":"KE-ETC","chip":"KE-ETC","groupLabel":"대한항공 (기타)","prefix":"KE","airline":"대한항공","airAlias":["Korean Air","칼"],"region":"중동·아프리카","iata":"CAI","city":"카이로","branch":"","country":"이집트","alias":["Cairo","카이로 국제공항"],"aptName":"카이로 국제공항","flights":["KE9953"]}];
/* 월~일 KE 주간 195쌍(도착 195 + 출발 195 = 390편) — 그날 운항과 상관없이 노선·하기 탭에 전부 표시 */
const KE_WEEK = [{"out":"KE5","in":"KE6","iata":"LAS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2100","inT":"0510","sub":"773/77W"},{"out":"KE11","in":"KE12","iata":"LAX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1940","inT":"0420","sub":"388/748"},{"out":"KE15","in":"KE16","iata":"LAX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1230","inT":"1535","sub":"388"},{"out":"KE17","in":"KE18","iata":"LAX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1430","inT":"1735","sub":"748"},{"out":"KE19","in":"KE20","iata":"LAX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2130","inT":"0610","sub":"388"},{"out":"KE23","in":"KE24","iata":"SFO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1600","inT":"1740","sub":"781"},{"out":"KE27","in":"KE28","iata":"SFO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2100","inT":"0510","sub":"781"},{"out":"KE31","in":"KE32","iata":"DFW","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1020","inT":"1735","sub":"789"},{"out":"KE33","in":"KE34","iata":"ATL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0845","inT":"1640","sub":"773/77W"},{"out":"KE35","in":"KE36","iata":"ATL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1035","inT":"1820","sub":"773/77W"},{"out":"KE37","in":"KE38","iata":"ORD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1040","inT":"1715","sub":"773/77W"},{"out":"KE41","in":"KE42","iata":"SEA","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1610","inT":"1555","sub":"781"},{"out":"KE47","in":"KE48","iata":"SEA","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2120","inT":"0520","sub":"781"},{"out":"KE51","in":"KE52","iata":"HNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2220","inT":"2020","sub":"789"},{"out":"KE53","in":"KE54","iata":"HNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2050","inT":"1735","sub":"781"},{"out":"KE71","in":"KE72","iata":"YVR","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1815","inT":"1745","sub":"781"},{"out":"KE75","in":"KE76","iata":"YVR","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2255","inT":"0455","sub":"781"},{"out":"KE77","in":"KE78","iata":"YYZ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1020","inT":"1650","sub":"359"},{"out":"KE81","in":"KE82","iata":"JFK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1000","inT":"1745","sub":"388"},{"out":"KE83","in":"KE84","iata":"JFK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0840","inT":"1615","sub":"773/77W"},{"out":"KE85","in":"KE86","iata":"JFK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1940","inT":"0440","sub":"773/77W"},{"out":"KE87","in":"KE88","iata":"JFK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2105","inT":"0610","sub":"773/77W"},{"out":"KE91","in":"KE92","iata":"BOS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0910","inT":"1655","sub":"773/77W"},{"out":"KE93","in":"KE94","iata":"IAD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1015","inT":"1740","sub":"773/77W"},{"out":"KE101","in":"KE102","iata":"NKG","outDays":"월수금일","inDays":"월수금일","outT":"1040","inT":"1700","sub":"738"},{"out":"KE103","in":"KE104","iata":"NKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1230","inT":"1810","sub":"321/32Q"},{"out":"KE107","in":"KE108","iata":"HGH","outDays":"월수금","inDays":"월수금","outT":"1140","inT":"1805","sub":"32Q"},{"out":"KE109","in":"KE110","iata":"HGH","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1230","inT":"1810","sub":"333"},{"out":"KE115","in":"KE116","iata":"YNJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0920","inT":"1525","sub":"739"},{"out":"KE117","in":"KE118","iata":"YNJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1305","inT":"1910","sub":"739"},{"out":"KE121","in":"KE122","iata":"YNZ","outDays":"화토","inDays":"화토","outT":"0935","inT":"1405","sub":""},{"out":"KE125","in":"KE126","iata":"XMN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1005","inT":"1750","sub":"32Q"},{"out":"KE127","in":"KE128","iata":"FOC","outDays":"화목토일","inDays":"화목토일","outT":"1030","inT":"1740","sub":"32Q"},{"out":"KE133","in":"KE134","iata":"CGO","outDays":"월수목토","inDays":"월수목토","outT":"0905","inT":"1530","sub":"7M8"},{"out":"KE137","in":"KE138","iata":"XIY","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0915","inT":"1645","sub":"32Q"},{"out":"KE139","in":"KE140","iata":"XIY","outDays":"월화목금일","inDays":"월화목금일","outT":"1010","inT":"1710","sub":"32Q/330"},{"out":"KE145","in":"KE146","iata":"CSX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2105","inT":"0510","sub":"32Q"},{"out":"KE155","in":"KE156","iata":"HFE","outDays":"화목토","inDays":"화목토","outT":"0900","inT":"1535","sub":"73H"},{"out":"KE159","in":"KE160","iata":"WUH","outDays":"월수금일","inDays":"월수금일","outT":"0915","inT":"1630","sub":"333"},{"out":"KE161","in":"KE162","iata":"KMG","outDays":"월수금일","inDays":"월화목토","outT":"1845","inT":"0505","sub":"32Q"},{"out":"KE163","in":"KE164","iata":"DYG","outDays":"화토","inDays":"수일","outT":"1915","inT":"0340","sub":"738"},{"out":"KE173","in":"KE174","iata":"TFU","outDays":"월수금일","inDays":"월화목토","outT":"2015","inT":"0505","sub":"32Q"},{"out":"KE189","in":"KE190","iata":"CGQ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0905","inT":"1430","sub":"321"},{"out":"KE197","in":"KE198","iata":"HRB","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1220","inT":"1810","sub":"32Q"},{"out":"KE401","in":"KE402","iata":"SYD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0800","inT":"0635","sub":"781"},{"out":"KE403","in":"KE404","iata":"SYD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2000","inT":"1900","sub":"388"},{"out":"KE407","in":"KE408","iata":"BNE","outDays":"월수금토일","inDays":"월화목토일","outT":"1940","inT":"1805","sub":"789"},{"out":"KE409","in":"KE410","iata":"MEL","outDays":"수금일","inDays":"월목토","outT":"0800","inT":"0735","sub":"789"},{"out":"KE411","in":"KE412","iata":"AKL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1825","inT":"1940","sub":"359"},{"out":"KE415","in":"KE416","iata":"GUM","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0950","inT":"2040","sub":"773"},{"out":"KE417","in":"KE418","iata":"GUM","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1945","inT":"0630","sub":"773"},{"out":"KE427","in":"KE428","iata":"KUL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1640","inT":"0715","sub":"333"},{"out":"KE431","in":"KE432","iata":"DPS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1620","inT":"0745","sub":"789"},{"out":"KE433","in":"KE434","iata":"DPS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1750","inT":"0920","sub":"781"},{"out":"KE435","in":"KE436","iata":"CGK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1540","inT":"0740","sub":"359"},{"out":"KE437","in":"KE438","iata":"CGK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0935","inT":"0350","sub":"781"},{"out":"KE441","in":"KE442","iata":"HAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0800","inT":"1825","sub":"333"},{"out":"KE445","in":"KE446","iata":"HAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0910","inT":"1935","sub":"333"},{"out":"KE447","in":"KE448","iata":"HAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1845","inT":"0455","sub":"773/77W"},{"out":"KE449","in":"KE450","iata":"HAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1930","inT":"0545","sub":"333"},{"out":"KE457","in":"KE458","iata":"DAD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1110","inT":"2205","sub":"333"},{"out":"KE459","in":"KE460","iata":"DAD","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1840","inT":"0520","sub":"333"},{"out":"KE467","in":"KE468","iata":"CXR","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1805","inT":"0605","sub":"333"},{"out":"KE469","in":"KE470","iata":"SGN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0730","inT":"1920","sub":"32Q"},{"out":"KE471","in":"KE472","iata":"SGN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0910","inT":"2115","sub":"333"},{"out":"KE475","in":"KE476","iata":"SGN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1850","inT":"0705","sub":"773/77W"},{"out":"KE477","in":"KE478","iata":"SGN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1925","inT":"0720","sub":"333"},{"out":"KE479","in":"KE480","iata":"SGN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2005","inT":"1500","sub":"333"},{"out":"KE485","in":"KE486","iata":"PQC","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1825","inT":"0650","sub":"333"},{"out":"KE491","in":"KE492","iata":"RGN","outDays":"화","inDays":"수","outT":"1715","inT":"0630","sub":"789"},{"out":"KE497","in":"KE498","iata":"DEL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1245","inT":"0605","sub":"789"},{"out":"KE601","in":"KE602","iata":"CEB","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1845","inT":"0535","sub":"772/773"},{"out":"KE605","in":"KE606","iata":"CRK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2205","inT":"0705","sub":"32Q"},{"out":"KE615","in":"KE616","iata":"MNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0710","inT":"1625","sub":"333"},{"out":"KE621","in":"KE622","iata":"MNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0750","inT":"1745","sub":"333"},{"out":"KE623","in":"KE624","iata":"MNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1855","inT":"0420","sub":"333"},{"out":"KE625","in":"KE626","iata":"MNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2005","inT":"0600","sub":"32Q/333"},{"out":"KE629","in":"KE630","iata":"MNL","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1920","inT":"0500","sub":"333"},{"out":"KE641","in":"KE642","iata":"SIN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1620","inT":"0645","sub":"772"},{"out":"KE643","in":"KE644","iata":"SIN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1435","inT":"0545","sub":"773/77W"},{"out":"KE645","in":"KE646","iata":"SIN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1835","inT":"0855","sub":"773/77W"},{"out":"KE647","in":"KE648","iata":"SIN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2315","inT":"1810","sub":"773/77W"},{"out":"KE651","in":"KE652","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1720","inT":"0635","sub":"359"},{"out":"KE653","in":"KE654","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1905","inT":"0815","sub":"359"},{"out":"KE657","in":"KE658","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0915","inT":"0445","sub":"333/359"},{"out":"KE659","in":"KE660","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2015","inT":"1705","sub":"789"},{"out":"KE661","in":"KE662","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0710","inT":"1950","sub":"333"},{"out":"KE667","in":"KE668","iata":"BKK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1805","inT":"0655","sub":"781/789"},{"out":"KE675","in":"KE676","iata":"HKT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1720","inT":"0725","sub":"333"},{"out":"KE677","in":"KE678","iata":"HKT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1645","inT":"0640","sub":"333"},{"out":"KE683","in":"KE684","iata":"CNX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1845","inT":"0705","sub":"333"},{"out":"KE689","in":"KE690","iata":"KTI","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1850","inT":"0740","sub":"32Q"},{"out":"KE691","in":"KE692","iata":"KTI","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1955","inT":"0835","sub":"32Q"},{"out":"KE695","in":"KE696","iata":"KTM","outDays":"화금","inDays":"수토","outT":"1230","inT":"0430","sub":"789"},{"out":"KE701","in":"KE702","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0900","inT":"1555","sub":"359/781"},{"out":"KE703","in":"KE704","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0955","inT":"1640","sub":"359"},{"out":"KE705","in":"KE706","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1855","inT":"1225","sub":"32Q"},{"out":"KE707","in":"KE708","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1445","inT":"2135","sub":"223"},{"out":"KE711","in":"KE712","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1325","inT":"1955","sub":"7M8"},{"out":"KE713","in":"KE714","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1655","inT":"2335","sub":"32Q/7M8"},{"out":"KE715","in":"KE716","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1535","inT":"2215","sub":"32Q/7M8"},{"out":"KE717","in":"KE718","iata":"NRT","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1800","inT":"1100","sub":"333"},{"out":"KE721","in":"KE722","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1855","inT":"1105","sub":"32Q"},{"out":"KE723","in":"KE724","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0850","inT":"1400","sub":"781"},{"out":"KE725","in":"KE726","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1510","inT":"2025","sub":"333"},{"out":"KE727","in":"KE728","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1105","inT":"1615","sub":"321"},{"out":"KE729","in":"KE730","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0720","inT":"1235","sub":"359/77W"},{"out":"KE733","in":"KE734","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1640","inT":"2200","sub":"321/772"},{"out":"KE735","in":"KE736","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1845","inT":"1055","sub":"321/32Q"},{"out":"KE737","in":"KE738","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2055","inT":"0405","sub":"32Q"},{"out":"KE739","in":"KE740","iata":"KIX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2100","inT":"0215","sub":"32Q"},{"out":"KE743","in":"KE744","iata":"NGO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0800","inT":"1300","sub":"32Q"},{"out":"KE745","in":"KE746","iata":"NGO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1035","inT":"1550","sub":"738/73H"},{"out":"KE747","in":"KE748","iata":"NGO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1535","inT":"2030","sub":"32Q"},{"out":"KE749","in":"KE750","iata":"NGO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1850","inT":"1105","sub":"359"},{"out":"KE751","in":"KE752","iata":"HND","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2040","inT":"0450","sub":"359"},{"out":"KE755","in":"KE756","iata":"HND","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2130","inT":"0410","sub":"333/77W"},{"out":"KE761","in":"KE762","iata":"CTS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0800","inT":"1520","sub":"333"},{"out":"KE765","in":"KE766","iata":"CTS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1005","inT":"1730","sub":"773"},{"out":"KE769","in":"KE770","iata":"CTS","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1300","inT":"2010","sub":"32Q/789"},{"out":"KE777","in":"KE778","iata":"FUK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0610","inT":"1010","sub":"32Q"},{"out":"KE779","in":"KE780","iata":"FUK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1310","inT":"1720","sub":"772"},{"out":"KE781","in":"KE782","iata":"FUK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1840","inT":"2235","sub":"321"},{"out":"KE787","in":"KE788","iata":"FUK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0745","inT":"1200","sub":"359/773"},{"out":"KE791","in":"KE792","iata":"FUK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1050","inT":"1510","sub":"333"},{"out":"KE805","in":"KE806","iata":"TSN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1015","inT":"1515","sub":"739"},{"out":"KE809","in":"KE810","iata":"TSN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0855","inT":"1345","sub":"321/32Q"},{"out":"KE831","in":"KE832","iata":"SHE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0845","inT":"1410","sub":"32Q"},{"out":"KE833","in":"KE834","iata":"SHE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1425","inT":"1935","sub":"32Q"},{"out":"KE835","in":"KE836","iata":"SZX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0815","inT":"1700","sub":"333"},{"out":"KE837","in":"KE838","iata":"SZX","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2210","inT":"0650","sub":"333"},{"out":"KE841","in":"KE842","iata":"TAO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0855","inT":"1325","sub":"32Q"},{"out":"KE843","in":"KE844","iata":"TAO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1255","inT":"1735","sub":"32Q/7M8"},{"out":"KE851","in":"KE852","iata":"PEK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0755","inT":"2155","sub":"7M8"},{"out":"KE853","in":"KE854","iata":"PEK","outDays":"월화목금토일","inDays":"월화목금토일","outT":"0820","inT":"1345","sub":"32Q"},{"out":"KE855","in":"KE856","iata":"PEK","outDays":"월수금일","inDays":"월수금일","outT":"1110","inT":"1735","sub":"739"},{"out":"KE859","in":"KE860","iata":"PEK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1250","inT":"1835","sub":"333/772"},{"out":"KE861","in":"KE862","iata":"PEK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1500","inT":"2025","sub":"32Q"},{"out":"KE863","in":"KE864","iata":"PEK","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2050","inT":"0420","sub":"32Q"},{"out":"KE865","in":"KE866","iata":"CAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0755","inT":"1635","sub":"333"},{"out":"KE867","in":"KE868","iata":"CAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0900","inT":"1740","sub":"333"},{"out":"KE869","in":"KE870","iata":"CAN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2100","inT":"0540","sub":"32Q"},{"out":"KE871","in":"KE872","iata":"DLC","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0935","inT":"1315","sub":"333"},{"out":"KE873","in":"KE874","iata":"DLC","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1250","inT":"1655","sub":"32Q"},{"out":"KE881","in":"KE882","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0825","inT":"1425","sub":"359"},{"out":"KE883","in":"KE884","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0905","inT":"1430","sub":"359/772"},{"out":"KE885","in":"KE886","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1050","inT":"1600","sub":"333/787"},{"out":"KE887","in":"KE888","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1110","inT":"1710","sub":"359"},{"out":"KE889","in":"KE890","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1410","inT":"1920","sub":"32Q"},{"out":"KE891","in":"KE892","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1900","inT":"1200","sub":"7M8"},{"out":"KE893","in":"KE894","iata":"PVG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2045","inT":"0430","sub":"359"},{"out":"KE901","in":"KE902","iata":"CDG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1205","inT":"1720","sub":"773/77W/781"},{"out":"KE903","in":"KE904","iata":"CDG","outDays":"월수금토","inDays":"화목토일","outT":"1005","inT":"1440","sub":"781"},{"out":"KE907","in":"KE908","iata":"LHR","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1040","inT":"1625","sub":"773/77W"},{"out":"KE909","in":"KE910","iata":"LHR","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0940","inT":"1510","sub":"781"},{"out":"KE913","in":"KE914","iata":"MAD","outDays":"화목토일","inDays":"월수금일","outT":"1210","inT":"1815","sub":"359"},{"out":"KE915","in":"KE916","iata":"BCN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1200","inT":"1700","sub":"359"},{"out":"KE921","in":"KE922","iata":"LIS","outDays":"월수금일","inDays":"월화목토","outT":"1200","inT":"1920","sub":"789"},{"out":"KE925","in":"KE926","iata":"AMS","outDays":"화목토일","inDays":"월수금일","outT":"1210","inT":"1650","sub":"773/77W"},{"out":"KE927","in":"KE928","iata":"MXP","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1215","inT":"1545","sub":"359"},{"out":"KE931","in":"KE932","iata":"FCO","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1405","inT":"1725","sub":"359"},{"out":"KE937","in":"KE938","iata":"VIE","outDays":"월수금일","inDays":"월화목토","outT":"1205","inT":"1430","sub":"789"},{"out":"KE945","in":"KE946","iata":"FRA","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1125","inT":"1530","sub":"773/77W"},{"out":"KE955","in":"KE956","iata":"IST","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1355","inT":"1355","sub":"772"},{"out":"KE963","in":"KE964","iata":"BUD","outDays":"화목토","inDays":"수금일","outT":"1220","inT":"1410","sub":"789"},{"out":"KE969","in":"KE970","iata":"PRG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1050","inT":"1350","sub":"789"},{"out":"KE2001","in":"KE2002","iata":"HKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0810","inT":"1705","sub":"333"},{"out":"KE2003","in":"KE2004","iata":"HKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0900","inT":"1810","sub":"32Q"},{"out":"KE2005","in":"KE2006","iata":"HKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1335","inT":"2245","sub":"32Q"},{"out":"KE2007","in":"KE2008","iata":"HKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1925","inT":"0435","sub":"32Q"},{"out":"KE2011","in":"KE2012","iata":"HKG","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"2000","inT":"0520","sub":"359"},{"out":"KE2015","in":"KE2016","iata":"MFM","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1040","inT":"1940","sub":"32Q"},{"out":"KE2021","in":"KE2022","iata":"TPE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0800","inT":"1440","sub":"772"},{"out":"KE2025","in":"KE2026","iata":"TPE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0900","inT":"1550","sub":"748/781"},{"out":"KE2027","in":"KE2028","iata":"TPE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1350","inT":"2030","sub":"359"},{"out":"KE2029","in":"KE2030","iata":"TPE","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1620","inT":"2255","sub":"333/781"},{"out":"KE2031","in":"KE2032","iata":"RMQ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1415","inT":"2135","sub":"223"},{"out":"KE2043","in":"KE2044","iata":"UBN","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0745","inT":"1630","sub":"32Q"},{"out":"KE2045","in":"KE2046","iata":"UBN","outDays":"월토","inDays":"화일","outT":"2020","inT":"0435","sub":""},{"out":"KE2147","in":"KE2148","iata":"OKA","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0830","inT":"1420","sub":"333"},{"out":"KE2149","in":"KE2150","iata":"OKA","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1450","inT":"2110","sub":"32Q"},{"out":"KE2155","in":"KE2156","iata":"KMJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1645","inT":"2115","sub":"739"},{"out":"KE2163","in":"KE2164","iata":"KMI","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0920","inT":"1355","sub":"32Q"},{"out":"KE2167","in":"KE2168","iata":"UKB","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1155","inT":"1700","sub":"32Q"},{"out":"KE2171","in":"KE2172","iata":"UKB","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0825","inT":"1305","sub":"32Q"},{"out":"KE2173","in":"KE2174","iata":"UKB","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1550","inT":"2040","sub":"32Q"},{"out":"KE2177","in":"KE2178","iata":"OIT","outDays":"월수금일","inDays":"월수금일","outT":"0915","inT":"1345","sub":"32Q"},{"out":"KE2179","in":"KE2180","iata":"KOJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1440","inT":"1910","sub":"32Q"},{"out":"KE2183","in":"KE2184","iata":"HIJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"1035","inT":"1525","sub":"32Q"},{"out":"KE2185","in":"KE2186","iata":"OKJ","outDays":"화수목토","inDays":"화수목토","outT":"0905","inT":"1340","sub":"7M8"},{"out":"KE2189","in":"KE2190","iata":"KMQ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0725","inT":"1225","sub":"223"},{"out":"KE2191","in":"KE2192","iata":"NGS","outDays":"월화목토","inDays":"월화목토","outT":"0800","inT":"1220","sub":"223"},{"out":"KE2193","in":"KE2194","iata":"AOJ","outDays":"화목금토일","inDays":"화목금토일","outT":"1005","inT":"1650","sub":"7M8"},{"out":"KE2195","in":"KE2196","iata":"SDJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0935","inT":"1520","sub":"32Q"},{"out":"KE2197","in":"KE2198","iata":"KIJ","outDays":"월화수목금토일","inDays":"월화수목금토일","outT":"0820","inT":"1405","sub":"7M8"}];
const KE_WEEK_INFO = {};
KE_WEEK.forEach(p => {
  KE_WEEK_INFO[p.out] = { dir: "D", days: p.outDays, t: p.outT, iata: p.iata, sub: p.sub };
  KE_WEEK_INFO[p.in] = { dir: "A", days: p.inDays, t: p.inT, iata: p.iata, sub: p.sub };
});
function keWeekInfo(fid) { return KE_WEEK_INFO[normFid(fid)] || null; }
/* 2026-12-30: 노선 탭은 인천 출발 기준 — KE 주간 쌍(출발 out ↔ 도착 in)으로 도착 짝편을 검색·보조표기에 쓴다 */
const KE_PAIR_ARR = {}, KE_PAIR_DEP = {};
KE_WEEK.forEach(p => {
  const o = normFid(p.out), i = normFid(p.in);
  if (o && i) { KE_PAIR_ARR[o] = i; KE_PAIR_DEP[i] = o; }
});
/* 외항사(KE 외) 출발 ↔ 도착 짝편 — 인천 출발 카드에 '짝편 도착' 표기·짝편 편명 검색용 (API 실측 2026-12-30) */
const OTHER_PAIR_ARR = { ZA216: "ZA215", VS209: "VS208", RS297: "RS298", RS277: "RS278", RS95: "RS96", CZ652: "CZ651", CZ672: "CZ671", CZ682: "CZ681", CZ676: "CZ675", CZ686: "CZ685", CZ696: "CZ695", CZ688: "CZ687", CZ692: "CZ691", AM91: "AM90" };
const OTHER_PAIR_DEP = { ZA215: "ZA216", VS208: "VS209", RS298: "RS297", RS278: "RS277", RS96: "RS95", CZ651: "CZ652", CZ671: "CZ672", CZ681: "CZ682", CZ675: "CZ676", CZ685: "CZ686", CZ695: "CZ696", CZ687: "CZ688", CZ691: "CZ692", AM90: "AM91" };
function routePairArrFid(fid) { return KE_PAIR_ARR[normFid(fid)] || OTHER_PAIR_ARR[normFid(fid)] || ""; }
function routePairDepFid(fid) { return KE_PAIR_DEP[normFid(fid)] || OTHER_PAIR_DEP[normFid(fid)] || ""; }
/* ───── 운항요일·예정시각 (2026-12-30: 모든 탭 공통) ─────
   최신값 우선순위: liveData.dow_map[fid] → KE_WEEK 정적 기본값 → 없음.
   dow_map 형식(백엔드가 갱신하면 앱 재배포 없이 자동 반영):
     { "KE155": { "days": "화목토", "t": "0900" } }              // 방향이 편명마다 하나일 때
     { "KE155": { "D": { "days": "화목토", "t": "0900" }, "A": ... } } // 방향별로 나뉠 때도 허용
   days는 "화목토"·"월,수,금"·"월화수목금토일" 모두 허용, t는 HHMM/HH:MM 모두 허용. */
const KST_DAYS_ORDER = "월화수목금토일";
function normDowDays(s) {
  const raw = String(s || "");
  if (raw.length >= 7 && raw.indexOf("매일") >= 0) return KST_DAYS_ORDER;
  let out = "";
  for (const ch of KST_DAYS_ORDER) { if (raw.indexOf(ch) >= 0 && out.indexOf(ch) < 0) out += ch; }
  return out;
}
function getFlightDowInfo(fid, dir) {
  const nf = normFid(fid);
  const st = keWeekInfo(fid);
  const wantDir = dir || (st ? st.dir : "");
  let days = "", t = "";
  const d = (st && st.dir) ? st.dir : (dir || "");
  try {
    const dm = (liveData && liveData.dow_map && typeof liveData.dow_map === "object") ? liveData.dow_map : null;
    if (dm) {
      const raw = String(fid || "").trim().toUpperCase();
      const e = dm[nf] || dm[raw] || dm[raw.replace(/^([A-Z]+)0+/, "$1")];
      if (typeof e === "string") {
        days = normDowDays(e);
      } else if (e && typeof e === "object") {
        let pick = e;
        if (wantDir && e[wantDir] && typeof e[wantDir] === "object") pick = e[wantDir];
        else if ((e.D && typeof e.D === "object") || (e.A && typeof e.A === "object")) {
          pick = (wantDir && e[wantDir]) ? e[wantDir] : (e.D || e.A);
        }
        const dv = (pick.days !== undefined) ? pick.days : (pick.dow !== undefined ? pick.dow : pick.day);
        if (typeof dv === "string" || Array.isArray(dv)) days = normDowDays(Array.isArray(dv) ? dv.join("") : dv);
        const tv = String((pick.t !== undefined) ? pick.t : (pick.time !== undefined ? pick.time : (pick.sched !== undefined ? pick.sched : ""))).replace(/[^0-9]/g, "");
        if (/^\d{4}$/.test(tv)) t = tv;
      }
    }
  } catch (e) {}
  if (!days && st) days = normDowDays(st.days);
  if (!t && st && /^\d{4}$/.test(st.t || "")) t = st.t;
  if (!days) return null;
  return { days: days, t: t, dir: d, iata: (st && st.iata) ? st.iata : "" };
}
function dowBadgeHtml(fid, dir) {
  const info = getFlightDowInfo(fid, dir);
  if (!info) return "";
  const txt = routeDaysLabel(info.days);
  const dTxt = info.dir === "A" ? "도착 " : (info.dir === "D" ? "출발 " : "");
  return `<span class="badge badge-dow" title="${esc("운항요일 · " + dTxt + txt)}">${esc(txt)}</span>`;
}
/* 출도착(노선 묶음 "KE155/156") 카드용 — 방향을 알면 그 방향 다리만, 모르면(즐겨찾기) 다리별로 라벨을 붙여 표시 */
function getRouteDowBadgesHtml(r, dispFlight, side, dir) {
  const raw = String(side ? side.flight : (dispFlight || (r && r.flight) || "")).toUpperCase().replace(/\s+/g, "");
  if (!raw) return "";
  const parts = raw.split("/").filter(Boolean);
  const fids = parts.map(s => normFid(/^[A-Z]+/.test(s) ? s : ((raw.match(/^[A-Z]+/) || [""])[0] + s))).filter(Boolean);
  const seen = {};
  const out = [];
  for (const fid of fids) {
    const info = getFlightDowInfo(fid, dir || "");
    if (!info) continue;
    if (dir && info.dir && info.dir !== dir) continue;
    const txt = routeDaysLabel(info.days);
    const label = (!dir && fids.length > 1) ? (info.dir === "A" ? "도착 " : (info.dir === "D" ? "출발 " : "")) : "";
    const key = label + txt;
    if (seen[key]) continue;
    seen[key] = 1;
    out.push(`<span class="badge badge-dow" title="${esc("운항요일 · " + (info.dir === "A" ? "도착 " : info.dir === "D" ? "출발 " : "") + txt)}">${esc(label + txt)}</span>`);
  }
  return out.join("");
}
const KE_AIRPORT_BY_IATA = {};
ROUTE_MASTER.forEach(rt => { if (rt.prefix === "KE" && !KE_AIRPORT_BY_IATA[rt.iata]) KE_AIRPORT_BY_IATA[rt.iata] = rt; });
/* 노선표 편명을 각각 독립 카드로 펼친 목록 — 노선표순(default) = ROUTE_MASTER 순 · flights 배열 순
   2026-12-30: 노선 탭은 인천 출발 기준 — KE 도착(복편, dir==="A") 독립 카드는 제외하고 출발 카드에만 짝편 도착 편명(pairFid)을 붙인다. */
const ROUTE_CARDS = [];
ROUTE_MASTER.forEach((rt, ri) => {
  if (rt.prefix === "KE" && rt.dir === "A") return;
  (rt.flights || []).forEach((fid, fi) => {
    ROUTE_CARDS.push({ rt: rt, fid: fid, ri: ri, fi: fi, idx: ROUTE_CARDS.length, pairFid: routePairArrFid(fid) });
  });
});
const FAV_PREFIX = "fav:";
const NOTE_PREFIX = "note:";
const WATCH_PREFIX = "watch:";
const NOTIFIED_PREFIX = "notified:";
const FLIGHT_DUR = {"김포|HND": "약 2시간 10분", "김포|KIX": "약 1시간 50분", "김포|PEK": "약 2시간 15분", "김포|SHA": "약 2시간 5분", "부산|DAD": "약 4시간 50분", "부산|NGO": "약 1시간 35분", "부산|NRT": "약 2시간 10분", "부산|PEK": "약 2시간 20분", "부산|PVG": "약 1시간 55분", "부산|TAO": "약 1시간 45분", "부산|TPE": "약 2시간 35분", "제주|NRT": "약 2시간 45분", "제주|PEK": "약 2시간 40분", "인천|ATL": "출발 약 13시간 30분 · 귀국 약 15시간 25분", "인천|BOS": "출발 약 13시간 15분 · 귀국 약 15시간 10분", "인천|DFW": "출발 약 12시간 40분 · 귀국 약 14시간 30분", "인천|HNL": "출발 약 8시간 15분 · 귀국 약 10시간 15분", "인천|IAD": "출발 약 13시간 25분 · 귀국 약 15시간 20분", "인천|JFK": "출발 약 13시간 55분 · 귀국 약 15시간 30분", "인천|LAS": "출발 약 11시간 20분 · 귀국 약 12시간 55분", "인천|LAX": "출발 약 11시간 10분 · 귀국 약 13시간 10분", "인천|ORD": "출발 약 12시간 40분 · 귀국 약 14시간 20분", "인천|SEA": "출발 약 10시간 0분 · 귀국 약 11시간 45분", "인천|SFO": "출발 약 10시간 30분 · 귀국 약 12시간 25분", "인천|YVR": "출발 약 9시간 45분 · 귀국 약 11시간 30분", "인천|YYZ": "출발 약 13시간 0분 · 귀국 약 14시간 50분", "인천|AMS": "출발 약 13시간 40분 · 귀국 약 11시간 55분", "인천|BCN": "출발 약 14시간 5분 · 귀국 약 12시간 15분", "인천|BUD": "출발 약 13시간 0분 · 귀국 약 11시간 15분", "인천|CDG": "출발 약 14시간 15분 · 귀국 약 12시간 10분", "인천|FCO": "출발 약 13시간 45분 · 귀국 약 11시간 50분", "인천|FRA": "출발 약 13시간 30분 · 귀국 약 11시간 45분", "인천|IST": "출발 약 12시간 10분 · 귀국 약 10시간 15분", "인천|LHR": "출발 약 14시간 25분 · 귀국 약 12시간 15분", "인천|LIS": "출발 약 15시간 15분 · 귀국 약 13시간 25분", "인천|MAD": "출발 약 14시간 30분 · 귀국 약 12시간 40분", "인천|MXP": "출발 약 13시간 40분 · 귀국 약 11시간 50분", "인천|PRG": "출발 약 13시간 10분 · 귀국 약 11시간 20분", "인천|VIE": "출발 약 13시간 15분 · 귀국 약 11시간 25분", "인천|ZRH": "출발 약 13시간 45분 · 귀국 약 11시간 50분", "인천|AKL": "출발 약 11시간 20분 · 귀국 약 12시간 5분", "인천|BNE": "출발 약 9시간 40분 · 귀국 약 10시간 15분", "인천|GUM": "약 4시간 25분", "인천|MEL": "출발 약 10시간 35분 · 귀국 약 10시간 55분", "인천|SYD": "출발 약 10시간 15분 · 귀국 약 10시간 45분", "인천|BKK": "출발 약 5시간 50분 · 귀국 약 5시간 15분", "인천|CEB": "약 4시간 35분", "인천|CGK": "출발 약 7시간 10분 · 귀국 약 6시간 50분", "인천|CNX": "출발 약 5시간 55분 · 귀국 약 5시간 10분", "인천|CRK": "약 4시간 10분", "인천|CXR": "출발 약 5시간 15분 · 귀국 약 4시간 40분", "인천|DAD": "출발 약 4시간 55분 · 귀국 약 4시간 25분", "인천|DEL": "출발 약 8시간 15분 · 귀국 약 6시간 55분", "인천|DPS": "약 7시간 15분", "인천|HAN": "출발 약 4시간 40분 · 귀국 약 4시간 5분", "인천|HKT": "출발 약 6시간 40분 · 귀국 약 6시간 0분", "인천|KTI": "출발 약 5시간 35분 · 귀국 약 5시간 0분", "인천|KTM": "출발 약 7시간 20분 · 귀국 약 6시간 0분", "인천|KUL": "출발 약 6시간 35분 · 귀국 약 6시간 10분", "인천|MNL": "약 4시간 15분", "인천|PQC": "출발 약 5시간 50분 · 귀국 약 5시간 15분", "인천|RGN": "출발 약 6시간 20분 · 귀국 약 5시간 25분", "인천|SGN": "출발 약 5시간 30분 · 귀국 약 5시간 0분", "인천|SIN": "출발 약 6시간 35분 · 귀국 약 6시간 15분", "인천|AOJ": "약 2시간 20분", "인천|CTS": "약 2시간 45분", "인천|FUK": "약 1시간 25분", "인천|HIJ": "약 1시간 40분", "인천|HND": "약 2시간 15분", "인천|KIJ": "약 2시간 5분", "인천|KIX": "약 1시간 50분", "인천|KKJ": "약 1시간 20분", "인천|KMI": "약 1시간 35분", "인천|KMJ": "약 1시간 30분", "인천|KMQ": "약 1시간 55분", "인천|KOJ": "약 1시간 40분", "인천|NGO": "약 1시간 55분", "인천|NGS": "약 1시간 25분", "인천|NRT": "약 2시간 25분", "인천|OIT": "약 1시간 30분", "인천|OKA": "약 2시간 25분", "인천|OKJ": "약 1시간 45분", "인천|SDJ": "약 2시간 20분", "인천|UKB": "약 1시간 50분", "인천|CAN": "출발 약 3시간 55분 · 귀국 약 3시간 25분", "인천|CGO": "약 2시간 25분", "인천|CGQ": "약 2시간 0분", "인천|CKG": "출발 약 4시간 0분 · 귀국 약 3시간 25분", "인천|CSX": "출발 약 3시간 30분 · 귀국 약 3시간 0분", "인천|DLC": "약 1시간 20분", "인천|DYG": "출발 약 3시간 35분 · 귀국 약 3시간 5분", "인천|FOC": "출발 약 2시간 50분 · 귀국 약 2시간 25분", "인천|HFE": "약 2시간 25분", "인천|HGH": "약 2시간 25분", "인천|HKG": "출발 약 3시간 50분 · 귀국 약 3시간 20분", "인천|HRB": "약 2시간 15분", "인천|KMG": "출발 약 4시간 40분 · 귀국 약 4시간 0분", "인천|MFM": "출발 약 3시간 55분 · 귀국 약 3시간 25분", "인천|NKG": "약 2시간 20분", "인천|PEK": "약 2시간 15분", "인천|PVG": "약 2시간 5분", "인천|RMQ": "약 2시간 45분", "인천|SHE": "약 1시간 45분", "인천|SZX": "출발 약 3시간 55분 · 귀국 약 3시간 25분", "인천|TAO": "약 1시간 30분", "인천|TFU": "출발 약 4시간 10분 · 귀국 약 3시간 35분", "인천|TPE": "약 2시간 40분", "인천|TSN": "약 2시간 0분", "인천|WUH": "약 3시간 0분", "인천|XIY": "출발 약 3시간 35분 · 귀국 약 3시간 5분", "인천|XMN": "출발 약 3시간 15분 · 귀국 약 2시간 45분", "인천|YNJ": "약 1시간 40분", "인천|YNZ": "약 2시간 0분", "인천|ALA": "출발 약 6시간 35분 · 귀국 약 5시간 40분", "인천|TAS": "출발 약 7시간 15분 · 귀국 약 6시간 10분", "인천|UBN": "출발 약 3시간 50분 · 귀국 약 3시간 15분", "인천|PKX": "약 2시간 15분", "인천|MTY": "출발 약 13시간 30분 · 귀국 약 15시간 20분", "인천|MEX": "출발 약 14시간 10분 · 귀국 약 16시간 30분", "인천|TAK": "약 1시간 40분", "인천|YGJ": "약 1시간 25분", "인천|CMB": "출발 약 8시간 20분 · 귀국 약 7시간 40분", "인천|HAK": "출발 약 4시간 20분 · 귀국 약 3시간 50분", "인천|AUH": "출발 약 9시간 40분 · 귀국 약 8시간 30분", "인천|URC": "출발 약 8시간 50분 · 귀국 약 7시간 25분"};
const LIVE_KEY = "live_icn";
const OTHER_AIRLINES = {
  CZ: { name: "중국남방항공", short: "중국남방항공 CZ", cls: "badge-cz" },
  AM: { name: "아에로멕시코", short: "아에로멕시코 AM", cls: "badge-am" },
  BX: { name: "에어부산", short: "에어부산 BX", cls: "badge-bx" },
  RS: { name: "에어서울", short: "에어서울 RS", cls: "badge-rs" },
  AI: { name: "에어인디아", short: "에어인디아 AI", cls: "badge-ai" },
  UL: { name: "스리랑카항공", short: "스리랑카항공 UL", cls: "badge-ul" },
  HU: { name: "하이난항공", short: "하이난항공 HU", cls: "badge-hu" },
  EY: { name: "에티하드항공", short: "에티하드항공 EY", cls: "badge-ey" },
  ZA: { name: "스카이 앙코르항공", short: "스카이 앙코르 ZA", cls: "badge-za" },
  VS: { name: "버진 애틀랜틱", short: "버진 애틀랜틱 VS", cls: "badge-vs" }
};
const REGION_BY_IATA = {
  MEX: "미주", MTY: "미주",
  NRT: "일본", HND: "일본", KIX: "일본", FUK: "일본", TAK: "일본", YGJ: "일본",
  CAN: "중국·중화권", SZX: "중국·중화권", PVG: "중국·중화권", PKX: "중국·중화권",
  CGO: "중국·중화권", DLC: "중국·중화권", CGQ: "중국·중화권", HRB: "중국·중화권",
  SHE: "중국·중화권", WUH: "중국·중화권", YNJ: "중국·중화권", HKG: "중국·중화권", HAK: "중국·중화권", AUH: "중동",
  CXR: "동남아", DAD: "동남아", CNX: "동남아", KTI: "동남아",
  DEL: "서남아", CMB: "서남아",
  LHR: "유럽", CDG: "유럽", FRA: "유럽", AMS: "유럽", FCO: "유럽", MXP: "유럽", MAD: "유럽", BCN: "유럽", IST: "유럽"
};

/* 2027-01-01: 인천 국내선 공항 코드(도착편은 live.x === "국내선", 출발편은 x가 없어 공항코드로 판정) */
const DOMESTIC_AIRPORTS = new Set(["PUS", "TAE", "CJU", "GMP", "KWJ", "KPO", "HIN", "RSU", "KUV", "MWX", "WJU", "YNY"]);
function isDomesticLive(it) {
  if (!it) return false;
  if (String(it.x || "").trim() === "국내선") return true;
  return DOMESTIC_AIRPORTS.has(String(it.ap || "").trim().toUpperCase());
}

function getOtherAirlineRoutes() {
  if (!liveData || !liveData.flights) return [];
  const list = [];
  for (const it of Object.values(liveData.flights)) {
    const pfx = String(it.f || "").slice(0, 2).toUpperCase();
    const meta = OTHER_AIRLINES[pfx];
    if (!meta) continue;
    const mNum = String(it.f || "").match(/(\d+)$/);
    const num = mNum ? mNum[1].replace(/^0+/, "") || "0" : "";
    const dirLabel = it.d === "A" ? "인천 도착" : "인천 출발";
    list.push({
      id: "ICN-" + it.f,
      airline: pfx,
      airlineName: meta.name,
      kind: pfx,
      region: REGION_BY_IATA[it.ap] || "기타",
      section: meta.name + " · " + dirLabel,
      origin: "인천",
      dest: (it.nm || it.ap || "").replace(/\s+\/\s+/, "/"),
      iata: it.ap || "",
      flight: it.f,
      oldFlight: "",
      note: "",
      nums: num ? [num, mNum[1]] : [],
      _live: [it]
    });
  }
  list.sort((a, b) => {
    const sa = (a._live[0].s || "9999");
    const sb = (b._live[0].s || "9999");
    return sa.localeCompare(sb) || a.flight.localeCompare(b.flight);
  });
  return list;
}

/* 2027-01-01: 국내선(KE1404 등)·노선표에 없는 실시간 편(예: KE9953 CAI)을 출도착 탭에 단일편 카드로 자동 노출.
   · ROUTES(국제선 노선표)와 getOtherAirlineRoutes(OTHER_AIRLINES)가 이미 덮는 편명은 제외 → fid 중복 0.
   · x === "국내선"이면 kind "DOM" · badge "국내선" · region "국내선"으로 구분한다. */
function getLiveOnlyRoutes() {
  if (!liveData || !liveData.flights) return [];
  const covered = {};
  for (const r of ROUTES) {
    const legs = splitFlightPair(r && r.flight);
    for (const leg of legs) { const nf = normFid(leg); if (nf) covered[nf] = 1; }
  }
  const out = [];
  const seen = {};
  for (const it of Object.values(liveData.flights)) {
    if (!it) continue;
    const fid = normFid(it.f);
    const m = String(fid).match(/^([A-Z]+)(\d+)$/);
    if (!fid || !m) continue;
    const pfx = m[1];
    if (OTHER_AIRLINES[pfx]) continue; // getOtherAirlineRoutes가 이미 단일편 카드를 만든다
    if (covered[fid] || seen[fid]) continue;
    seen[fid] = 1;
    const isDom = isDomesticLive(it);
    const ap = String(it.ap || "").trim().toUpperCase();
    const num = m[2].replace(/^0+/, "") || "0";
    out.push({
      id: "ICN-" + fid,
      airline: pfx,
      airlineName: (pfx === "KE" ? "대한항공" : ""),
      kind: isDom ? "DOM" : pfx,
      region: isDom ? "국내선" : (REGION_BY_IATA[ap] || "기타"),
      section: (isDom ? "국내선" : (pfx === "KE" ? "대한항공" : pfx)) + " · " + (it.d === "A" ? "인천 도착" : "인천 출발"),
      origin: "인천",
      dest: (it.nm || it.ap || "").replace(/\s+\/\s+/, "/"),
      iata: ap,
      flight: fid,
      oldFlight: "",
      note: "",
      nums: num ? [num, m[2]] : [],
      x: String(it.x || ""),
      _live: [it]
    });
  }
  out.sort((a, b) => {
    const sa = (a._live[0].s || "9999");
    const sb = (b._live[0].s || "9999");
    return sa.localeCompare(sb) || a.flight.localeCompare(b.flight);
  });
  return out;
}

function getAllRoutes() {
  return ROUTES.concat(getOtherAirlineRoutes(), getLiveOnlyRoutes());
}

/* ================= 체크리스트 상태 (Loading Checklist, VER 1222) ================= */
let clQuery = "";
let clSheet = "ALL";
let clShown = 30;
/* 스케쥴 출발편 📋 체크 배지 → 체크 탭 점프 상태: null 또는 { query, idxs:[CL_INDEX 인덱스], label, note, mode } */
let clJumpHits = null;
const CL_PAGE = 30;
let CL_INDEX = null;
const CL_SHEET_LABEL = {};
const CL_SHEET_SRC = {};
const CL_SHEET_COUNT = {};
let clChipsLabeled = false;

let liveData = null;
try {
  const raw = localStorage.getItem(LIVE_KEY);
  if (raw) liveData = JSON.parse(raw);
} catch (e) {
  liveData = null;
}

// adsb.lol 지상 GPS 추정 데이터 — 메모리에만 저장(localStorage 무쓰기). 공식 liveData.flights[fid].r 는 건드리지 않는다.
let adsbGroundData = null;
let adsbGroundSig = "";

function normFid(fid) {
  const m = String(fid || "").trim().toUpperCase().match(/^([A-Z]+)0*(\d+)$/);
  return m ? m[1] + m[2] : String(fid || "").trim().toUpperCase();
}

function fmtTime(hhmm) {
  const s = String(hhmm || "").trim();
  if (/^\d{4}$/.test(s)) return s.slice(0, 2) + ":" + s.slice(2, 4);
  return s || "-";
}

/* ==== ICON-SVG (2026-12-30 추가 지시 — 종 옆 버튼의 이모지가 빈 네모로 보이는 문제) ====
   📋 복사 · 📐 도면 · 🔔/🔕 알림 · ✓ 같은 이모지/기호를 깨지지 않는 인라인 <svg>로 바꿔 쓴다.
   14~16px · stroke="currentColor" 라서 일반 모드·야간 초다크(.night-dim) 모두에서 또렷이 보인다. */
const ICO_COPY = '<svg class="ico ico-copy" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V6a2 2 0 0 1 2-2h9"></path></svg>';
const ICO_CHECK = '<svg class="ico ico-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
const ICO_BELL = '<svg class="ico ico-bell" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 16v-5a6 6 0 1 0-12 0v5l-2 2h16l-2-2z"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg>';
const ICO_BELL_OFF = '<svg class="ico ico-bell" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 11v5l-2 2h14"></path><path d="M18 16v-5a6 6 0 0 0-8.8-5.4"></path><path d="M9.4 6.6A6 6 0 0 1 18 11"></path><path d="M10 20a2 2 0 0 0 4 0"></path><path d="M4 4l16 16"></path></svg>';
const ICO_GALLEY = '<svg class="ico ico-galley" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 10h18"></path><path d="M9 4v16"></path></svg>';
/* 2026-12-31: 스케쥴 출발편 카드의 📋 체크 배지 아이콘(이모지 대신 인라인 SVG) */
const ICO_CLIP = '<svg class="ico ico-clip" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8" y="3" width="8" height="4" rx="1"></rect><path d="M16 5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"></path><path d="M8.5 12.5l2.2 2.2 4.8-4.8"></path></svg>';

function parseSpecificFlightQuery(rawQ) {
  const s = String(rawQ || "").trim().toLowerCase().replace(/[\s-]/g, "");
  if (!s) return null;
  const m = s.match(/^(ke|oz|cz|am|bx|rs|ai|ul|hu|ey|za|vs)?0*(\d{1,4})$/);
  if (!m) return null;
  return { prefix: m[1] || "", num: m[2] };
}

function splitFlightPair(pairStr) {
  const m = String(pairStr || "").trim().match(/^([A-Z]+)(\d+)(?:\/(\d+))?$/i);
  if (!m) return [];
  const pfx = m[1].toUpperCase();
  const list = [pfx + m[2]];
  if (m[3]) list.push(pfx + m[3]);
  return list;
}

/* ───── 구 OZ 편명 매핑 (2026-12-30) ─────
   도착·출발 카드의 old-route 표시(r.oldFlight, 예: KE701/702 ↔ OZ102/101)와 같은 ROUTES 데이터를 그대로 재사용한다.
   왕복 짝편 순서대로 1:1 대응: KE701→OZ102(출발), KE702→OZ101(도착). 매핑이 없는 편명은 "". */
let _oldOzByFidCache = null;
function oldOzFidMap() {
  if (_oldOzByFidCache) return _oldOzByFidCache;
  const map = Object.create(null);
  const list = (typeof ROUTES !== "undefined" && Array.isArray(ROUTES)) ? ROUTES : [];
  for (let i = 0; i < list.length; i++) {
    const r = list[i];
    if (!r || !r.flight || !r.oldFlight) continue;
    const newLegs = splitFlightPair(r.flight);
    const oldLegs = splitFlightPair(r.oldFlight);
    if (!newLegs.length || newLegs.length !== oldLegs.length) continue;
    for (let j = 0; j < newLegs.length; j++) {
      const nf = normFid(newLegs[j]);
      const of = normFid(oldLegs[j]);
      if (nf && of && !map[nf]) map[nf] = of;
    }
  }
  _oldOzByFidCache = map;
  return map;
}
function oldOzFidFor(fid) {
  const nf = normFid(fid);
  return nf ? (oldOzFidMap()[nf] || "") : "";
}
/* '구 OZ102' 한 줄 태그 — 도착·출발 카드 .old-route와 같은 노란 계열(var(--oz-*)) */
function oldOzTagHtml(fid) {
  const o = oldOzFidFor(fid);
  if (!o) return "";
  const label = fmtFid4(o);
  return `<span class="old-oz-tag" title="구 아시아나 편명 ${esc(label)}">구 ${esc(label)}</span>`;
}
/* 도착(A)/출발(D) 방향 다리 편명 1개 고르기 — 왕복 짝편 "KE739/740"에서 출발은 앞 다리(KE739), 도착은 뒤 다리(KE740).
   oldFlight("OZ118/117")도 출발→도착 순서로 1:1 짝지어 있으므로(oldOzFidMap과 같은 순서) 같은 인덱스의 구 OZ 편명을 고른다. */
function pickDirFlightLeg(flight, oldFlight, dir) {
  const legs = splitFlightPair(flight);
  if (legs.length === 2 && (dir === "A" || dir === "D")) {
    const idx = dir === "A" ? 1 : 0;
    const oldLegs = splitFlightPair(oldFlight);
    return { flight: legs[idx], old: oldLegs[idx] || "" };
  }
  return { flight: String(flight || ""), old: String(oldFlight || "") };
}

function getSpecificSide(r, spec) {
  // Returns { flight, oldFlight, fid } if spec matches one exact leg of a paired route, else null
  if (!spec) return null;
  const newLegs = splitFlightPair(r.flight);
  const oldLegs = splitFlightPair(r.oldFlight);
  const matchLeg = (leg) => {
    const m = String(leg).match(/^([A-Z]+)0*(\d+)$/i);
    if (!m) return false;
    const lp = m[1].toLowerCase();
    const ln = m[2];
    if (ln !== spec.num) return false;
    if (spec.prefix && lp !== spec.prefix) return false;
    return true;
  };
  if (newLegs.length === 2) {
    if (spec.prefix !== "oz") {
      if (matchLeg(newLegs[0])) return { flight: newLegs[0], oldFlight: oldLegs[0] || "", fid: normFid(newLegs[0]) };
      if (matchLeg(newLegs[1])) return { flight: newLegs[1], oldFlight: oldLegs[1] || "", fid: normFid(newLegs[1]) };
    }
    if (oldLegs.length === 2) {
      if (matchLeg(oldLegs[0])) return { flight: newLegs[0], oldFlight: oldLegs[0], fid: normFid(newLegs[0]) };
      if (matchLeg(oldLegs[1])) return { flight: newLegs[1], oldFlight: oldLegs[1], fid: normFid(newLegs[1]) };
    }
  }
  return null;
}

/* ───── 2027-01-01: 출도착 탭 반대 방향 옛 노선 카드 숨김 ─────
   검색어가 옛 정적 노선(ROUTES)의 다리 편명을 가리킬 때(예: 출발 탭에서 '2180' → KE2179/2180 노선의 도착 다리 KE2180),
   그 편명의 실제 운항 방향이 지금 보고 있는 탭 방향(A/D)과 반대면 그 잘못된 반대 방향 탭에서는 카드를 숨긴다.
   · 방향은 오늘 실시간(liveData.flights) 우선, 없으면 어제/2일전(live_past) → 내일/2일후(live_preview) 순으로 찾는다.
   · 어디에도 없으면 ""(비운항일·계절편) — 방향을 모르는 노선 카드는 기존대로 건드리지 않는다.
   · 노선 탭·스케쥴 등 다른 기능은 이 함수를 쓰지 않는다. */
function knownLiveDirOfFid(fid) {
  const nf = normFid(fid);
  if (!nf) return "";
  try {
    const fl = (liveData && liveData.flights) ? liveData.flights : null;
    if (fl) {
      const it = fl[nf];
      if (it && (it.d === "A" || it.d === "D")) return it.d;
    }
  } catch (e) {}
  const scanDayMap = (data, newestFirst) => {
    if (!data || typeof data !== "object") return "";
    const keys = Object.keys(data).filter(k => /^\d{8}$/.test(k)).sort();
    if (newestFirst) keys.reverse();
    for (let i = 0; i < keys.length; i++) {
      const day = data[keys[i]];
      if (!Array.isArray(day)) continue;
      for (let j = 0; j < day.length; j++) {
        const x = day[j];
        if (!x || normFid(x.f) !== nf) continue;
        if (x.d === "A" || x.d === "D") return x.d;
      }
    }
    return "";
  };
  try {
    const dPast = scanDayMap(getPastData(), true);
    if (dPast) return dPast;
  } catch (e) {}
  try {
    const dPrev = scanDayMap(getPreviewData(), false);
    if (dPrev) return dPrev;
  } catch (e) {}
  return "";
}

/* 검색어 토큰이 가리키는 노선 다리 편명의 실제 방향이 지금 탭 방향과 반대인지 */
function routeQueryTargetsOppositeDir(r, qRaw, wantDir) {
  if (!r || !qRaw || (wantDir !== "A" && wantDir !== "D")) return false;
  const toks = String(qRaw).trim().split(/\s+/).filter(Boolean);
  for (let i = 0; i < toks.length; i++) {
    const spec = parseSpecificFlightQuery(toks[i]);
    if (!spec) continue;
    const side = getSpecificSide(r, spec);
    if (!side || !side.fid) continue;
    const d = knownLiveDirOfFid(side.fid);
    if (d && d !== wantDir) return true;
  }
  return false;
}

/* ───── 2027-01-01: 출도착 탭 계절(시즌) 분할 중복 카드 정리 ─────
   같은 편명(예: KE401/402)을 공유하는 정적 노선(ROUTES)이 2개 이상 있고 둘 다 지금 보고 있는 방향의 실시간 편을 물고 있으면,
   현재 시즌(오늘/보고 있는 날짜 기준)에 맞는 카드 1장만 남기고 비시즌 전용 카드는 숨긴다.
   · IATA 2027 하계 시즌 = 2027-03-28 ~ 2027-10-30, 그 밖(이전·이후)은 동계.
   · 노선 note의 '하계'/'동계' 문구 또는 날짜 구간('~03.27' 종료=동계, '03.28~' 시작=하계)으로 그 노선의 시즌을 판정한다.
     예) '동계 자체편 (하계는 …)' → 괄호 부가설명은 빼고 '동계' → 동계 전용. '구 OZ601/602 · 하계 '27.03.28~'27.10.30' → 하계 전용.
   · 시즌 문구가 없는 중복(예: KE901/902 구 OZ·자체편 둘 다 '매일')은 자체편(kind KE) 카드만 남긴다.
   · 현재 시즌 카드가 그룹에 하나도 없으면(안전 가드) 아무것도 숨기지 않는다.
   · activeTab 이 arr/dep 일 때 getFiltered() 에서만 호출 — 노선·하기·스케쥴·체크·기종갤리·이동위치 탭은 건드리지 않는다. */
const SEASON_2027_SUMMER_START = "2027-03-28";
const SEASON_2027_SUMMER_END = "2027-10-30";
function routeSeasonTag(r) {
  const note = String((r && r.note) || "").replace(/\s+/g, " ").trim();
  if (!note) return "";
  const head = note.replace(/\([^)]*\)/g, "").trim(); /* 괄호 안 다른 시즌 부가설명 제외 */
  const kw = head.match(/동계|하계/);
  if (kw) return kw[0] === "동계" ? "winter" : "summer";
  if (/~\s*'?\d{2}\.03\.(?:1\d|2[0-7])\b/.test(head) || /~\s*'?\d{2}\.03\.27\b/.test(head)) return "winter";
  if (/'?\d{2}\.03\.28\s*~/.test(head) || /\b03\.28\s*~/.test(head)) return "summer";
  return "";
}
function seasonOfDateStr(dateStr) {
  const d = String(dateStr || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return "winter";
  return (d >= SEASON_2027_SUMMER_START && d <= SEASON_2027_SUMMER_END) ? "summer" : "winter";
}
/* 지금 출도착 탭이 보고 있는 날짜(오늘이면 오늘 KST, 미리보기 날짜면 그 날짜) YYYY-MM-DD */
function seasonViewDateStr() {
  try {
    if (typeof previewDay !== "undefined" && typeof PV_DAY_OFFSET === "object" && PV_DAY_OFFSET) {
      const k = pvDateKey(PV_DAY_OFFSET[previewDay] || 0); /* YYYYMMDD */
      if (/^\d{8}$/.test(String(k))) return String(k).slice(0, 4) + "-" + String(k).slice(4, 6) + "-" + String(k).slice(6, 8);
    }
  } catch (e) {}
  return todayKST();
}
function routeFlightGroupKey(r) {
  const legs = String((r && r.flight) || "").toUpperCase().replace(/\s+/g, "").split("/").filter(Boolean).sort();
  return legs.join("/");
}
function isOffSeasonDupCard(r, wantDir) {
  try {
    if (!r || !r.flight || (wantDir !== "A" && wantDir !== "D")) return false;
    const key = routeFlightGroupKey(r);
    if (!key) return false;
    const dirsOk = x => {
      try { return getLiveForRoute(x).some(it => it && it.d === wantDir); } catch (e) { return false; }
    };
    const group = [];
    for (let i = 0; i < ROUTES.length; i++) {
      const x = ROUTES[i];
      if (routeFlightGroupKey(x) === key && dirsOk(x)) group.push(x);
    }
    if (group.length < 2) return false;
    const cur = seasonOfDateStr(seasonViewDateStr());
    const tags = group.map(routeSeasonTag);
    const hasCur = tags.some(t => t === cur);
    if (hasCur) {
      const myTag = routeSeasonTag(r);
      /* 비시즌 전용 카드와 시즌 구분 없는 중복 카드는 숨기고, 현재 시즌 카드만 남긴다 */
      if (myTag && myTag !== cur) return true;
      if (!myTag) return true;
      return false;
    }
    /* 시즌 표기가 하나도 없는 중복 그룹(예: KE901/902 구 OZ/자체편): 자체편(KE) 카드만 남김 */
    if (group.some(x => x.kind === "KE")) return r.kind !== "KE";
    return false;
  } catch (e) { return false; }
}

function getLiveForRoute(r, spec) {
  let out = [];
  if (r._live) {
    out = r._live.slice();
  } else if (liveData && liveData.flights && r.origin === "인천") {
    const m = String(r.flight || "").match(/^([A-Z]+)(\d+)(?:\/(\d+))?$/);
    if (m) {
      const f1 = normFid(m[1] + m[2]);
      if (liveData.flights[f1]) out.push(liveData.flights[f1]);
      if (m[3]) {
        const f2 = normFid(m[1] + m[3]);
        if (f2 !== f1 && liveData.flights[f2]) out.push(liveData.flights[f2]);
      }
    }
  }
  const side = spec ? getSpecificSide(r, spec) : null;
  if (side) {
    out = out.filter(it => normFid(it.f) === side.fid);
  }
  out.sort((a, b) => (a.d === b.d ? (a.s || "").localeCompare(b.s || "") : a.d === "A" ? -1 : 1));
  return out;
}

function updateWeatherBar() {
  const wb = document.getElementById("weatherBar");
  const wt = document.getElementById("weatherBarText");
  const wa = document.getElementById("weatherAttrLink");
  if (!wb || !wt) return;
  const w = liveData && liveData.weather;
  if (!w || !w.cond_ko) {
    wb.classList.remove("show", "warn");
    return;
  }
  const isSnow = /Snow|Sleet|Flurr|Freezing/i.test(String(w.cond || ""));
  /* 2027-01-01 지시: #weatherBar 는 기상특보일 때만 표시 — 평소 영종도 바람(34km/h 등)엔 숨긴다.
     눈·진눈깨비·빙결(isSnow) 또는 기상청 강풍주의보급(wind_kmh ≥ 50 · max_wind ≥ 55) 또는 공식 기상특보 필드(alert/warning 등)만. */
  const isWind = Number(w.wind_kmh || 0) >= 50 || Number(w.max_wind || 0) >= 55;
  const alertTxt = String(w.alert || w.warning || w.warn || w.special || w.advisory || w.alert_msg || "").trim();
  const hasAlert = !!alertTxt;
  const isWarn = isSnow || isWind || hasAlert;
  // 영종구 날씨 위젯(live_yj_wx)이 있으면 평상시 인천공항 한 줄 날씨는 숨겨 중복을 없앤다(눈·강풍 경고만 유지)
  let hasYjWx = false;
  try { hasYjWx = !!(yjWxData && yjWxData.d && yjWxData.d.length && yjWxData.now); } catch (e0) { hasYjWx = false; }
  if (!isWarn && hasYjWx) {
    wb.classList.remove("show", "warn");
    return;
  }
  wb.classList.add("show");
  wb.classList.toggle("warn", isWarn);
  const icon = isSnow ? "❄️ " : isWind ? "💨 " : hasAlert ? "⚠️ " : "🌡️ ";
  const parts = [`인천공항 ${w.cond_ko} ${w.temp_c}°C (체감 ${w.feels_c}°C)`];
  if (w.wind_kmh != null) parts.push(`바람 ${w.wind_kmh}km/h`);
  if (isSnow && w.snow_until) parts.push(`${w.snow_until}까지 눈 예보`);
  else if (isWind) parts.push(Number(w.max_wind || 0) >= 30 ? `최대 ${w.max_wind}km/h 강풍 주의` : `바람 ${w.wind_kmh}km/h 강풍 주의`);
  if (hasAlert) parts.push(alertTxt);
  wt.textContent = icon + parts.join(" · ");
  if (wa && w.attr_url) wa.setAttribute("href", w.attr_url);
}

// "MM/DD HH:MM"(KST) → epoch ms. 연도 경계(12/31→1/1)도 보정한다. 해석 실패 시 null.
function parseKstMdhmMs(s) {
  const m = String(s || "").trim().match(/^(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const mo = Number(m[1]), dd = Number(m[2]), hh = Number(m[3]), mi = Number(m[4]);
  const nowMs = Date.now();
  const y = new Date(nowMs + 9 * 3600 * 1000).getUTCFullYear();
  let t = Date.UTC(y, mo - 1, dd, hh, mi) - 9 * 3600 * 1000;
  if (t - nowMs > 12 * 3600 * 1000) t = Date.UTC(y - 1, mo - 1, dd, hh, mi) - 9 * 3600 * 1000;
  return isFinite(t) ? t : null;
}
const LIVE_STALE_MIN = 15;

function updateLiveBar() {
  updateWeatherBar();
  const bar = document.getElementById("liveBar");
  const txt = document.getElementById("liveBarText");
  if (!liveData || !liveData.flights) {
    bar.classList.add("offline");
    bar.classList.remove("stale", "partial");
    txt.textContent = "실시간 정보 대기 중 · 갱신 요청으로 불러올 수 있어요";
    updateFilterOptionLabels();
    return;
  }
  bar.classList.remove("offline");
  const upParts = String(liveData.updated_at || "").split(" ");
  const upText = upParts.length >= 2 ? `${fmtDayKo(upParts[0])} ${upParts.slice(1).join(" ")}` : fmtDayKo(liveData.updated_at);
  txt.textContent = `인천공항 실시간 · ${upText} 기준 (도착 ${liveData.arr_count} · 출발 ${liveData.dep_count})`;
  // 갱신 지연 경고: KST 현재 시각 대비 updated_at이 15분 이상 오래되면 상단 라이브 바에 눈에 띄게 표시
  let staleMin = 0;
  const upMs = parseKstMdhmMs(liveData.updated_at);
  if (upMs != null) {
    const ageMin = Math.floor((Date.now() - upMs) / 60000);
    if (ageMin >= LIVE_STALE_MIN) staleMin = ageMin;
  }
  bar.classList.toggle("stale", staleMin > 0);
  if (staleMin > 0) {
    const badge = document.createElement("span");
    badge.className = "live-stale-badge";
    badge.textContent = ` ⚠️ 갱신 지연 (${staleMin}분 전)`;
    txt.appendChild(badge);
  }
  // 2026-12-30: 부분 실패(partial) — 도착/출발 중 한쪽 API가 실패해 직전 데이터로 보존된 경우 호박색 경고 배지 표시
  const partialRaw = Array.isArray(liveData.partial) ? liveData.partial : [];
  const partialArr = partialRaw.indexOf("arr") >= 0;
  const partialDep = partialRaw.indexOf("dep") >= 0;
  const partialLabel = (partialArr && partialDep) ? "도착·출발 이전 데이터" : partialArr ? "도착 이전 데이터" : partialDep ? "출발 이전 데이터" : "";
  bar.classList.toggle("partial", !!partialLabel);
  if (partialLabel) {
    const pbadge = document.createElement("span");
    pbadge.className = "live-partial-badge";
    pbadge.textContent = `⚠️ ${partialLabel}`;
    txt.appendChild(pbadge);
  }
  updateFilterOptionLabels();
}

function findAcByReg(regStr) {
  const m = String(regStr || "").toUpperCase().match(/(\d{4})$/);
  if (!m || typeof AC_CONFIG === "undefined") return null;
  const target = m[1];
  for (const item of AC_CONFIG) {
    const toks = expandRegTokens(item.reg);
    if (toks.includes(target)) return item;
  }
  return null;
}

const GGK_HAGI_SET = new Set([
  // GGK KE 담당 노선 (NO 1-53: 유럽 · 중국 · 대만 · 홍콩 · 몽골, 왕복 106편)
  "KE925","KE926","KE963","KE964","KE901","KE902","KE931","KE932","KE945","KE946",
  "KE955","KE956","KE907","KE908","KE921","KE922","KE913","KE914","KE927","KE928",
  "KE969","KE970","KE937","KE938","KE917","KE918","KE867","KE868","KE133","KE134",
  "KE145","KE146","KE873","KE874","KE875","KE876","KE163","KE164","KE127","KE128",
  "KE155","KE156","KE107","KE108","KE161","KE162","KE2015","KE2016","KE101","KE102",
  "KE851","KE852","KE855","KE856","KE863","KE864","KE881","KE882","KE887","KE888",
  "KE891","KE892","KE831","KE832","KE833","KE834","KE835","KE836","KE841","KE842",
  "KE843","KE844","KE803","KE804","KE805","KE806","KE159","KE160","KE165","KE166",
  "KE137","KE138","KE141","KE142","KE125","KE126","KE115","KE116","KE2031","KE2032",
  "KE2025","KE2026","KE2029","KE2030","KE2001","KE2002","KE2005","KE2006","KE2011","KE2012",
  "KE2041","KE2042","KE2043","KE2044","KE2045","KE2046",
  // 추가 지정 GGK 하기 짝편 — 옌청 KE121/122(YNZ), 창춘 KE189/190(CGQ), 델리 KE497/498(DEL), 카트만두 KE695/696(KTM)
  // (2026-12-30: KE121/122=옌청(YNZ)·KE189/190=창춘(CGQ) 주석 정정 · FAS FLIGHT 등록과 일치하도록 KTM KE695/696 추가)
  "KE121","KE122","KE189","KE190","KE497","KE498","KE695","KE696"
]);

const GGK_AIRPORTS = new Set([
  // 유럽
  "AMS","BUD","CDG","FCO","FRA","IST","LHR","LIS","MAD","MXP","PRG","VIE","ZRH","BCN",
  // 중국 (본토 · 마카오)
  "CAN","CGO","CSX","DLC","DYG","FOC","HFE","HGH","KMG","MFM","NKG","PEK","PVG","PKX",
  "SHE","SZX","TAO","TSN","WUH","XIY","XMN","YNJ","CKG","HRB","TFU","WEH","YNT","NGB","TXN","SYX",
  // 대만 · 홍콩 · 몽골
  "RMQ","TPE","KHH","HKG","UBN",
  // 2026-12-30 FAS 일치: 카트만두(KTM) KE695/696
  "KTM"
]);
const GGK_REGIONS = new Set(["유럽", "중국", "대만", "홍콩", "몽골"]);
// 지역 기준 예외: 무조건 KE 하기로 표시할 편명
// 2026-12-30: FAS FLIGHT 등록과 일치 — KE901/KE902(CDG)·KE907/KE908(LHR)는 GGK 하기로 변경(강제 KE 지정 해제, Set 비움)
const FORCE_KE_HAGI_SET = new Set([]);

function normKeFid(fid) {
  const m = String(fid || "").trim().toUpperCase().match(/^KE0*(\d+)$/);
  return m ? ("KE" + m[1]) : "";
}
function fmtFid4(fid) {
  const s = String(fid || "").trim().toUpperCase();
  const m = s.match(/^([A-Z]{2})0*(\d+)([A-Z]*)$/);
  return m ? (m[1] + m[2].padStart(3, "0") + m[3]) : s;
}
function fmtRouteFid4(str) {
  return String(str || "")
    .replace(/\b([A-Z]{2})0*(\d+)\b/g, (_, p, n) => p + n.padStart(3, "0"))
    .replace(/(^|[\s/·-])0*(\d{1,2})(?=$|[\s/·-])/g, (_, sep, n) => sep + n.padStart(3, "0"));
}

function isGgkFlight(fid, ap, region) {
  const nf = normKeFid(fid);
  if (!nf) return false;
  if (FORCE_KE_HAGI_SET.has(nf)) return false;
  if (GGK_HAGI_SET.has(nf)) return true;
  if (ap && GGK_AIRPORTS.has(String(ap).trim().toUpperCase())) return true;
  if (region && GGK_REGIONS.has(String(region).trim())) return true;
  if (liveData && liveData.flights && liveData.flights[nf]) {
    const lap = String(liveData.flights[nf].ap || "").trim().toUpperCase();
    if (lap && GGK_AIRPORTS.has(lap)) return true;
  }
  return false;
}

function getHagiBadgeHtml(fid, prefix, ap, region) {
  const nf = normKeFid(fid);
  if (!nf) return "";
  const isGgk = isGgkFlight(nf, ap, region);
  const cls = isGgk ? "badge-hagi-ggk" : "badge-hagi-ke";
  const txt = isGgk ? "GGK 하기" : "KE 하기";
  return `<span class="badge ${cls}">${prefix ? esc(prefix) + " " : ""}${txt}</span>`;
}

function getArrFidCls(fid, isArr, ap, region) {
  if (!isArr) return "";
  const nf = normKeFid(fid);
  if (!nf) return "";
  return isGgkFlight(nf, ap, region) ? "arr-fid-ggk" : "arr-fid-ke";
}

function getArrCardCls(fid, isArr, ap, region) {
  if (!isArr) return "";
  const nf = normKeFid(fid);
  if (!nf) return "";
  return isGgkFlight(nf, ap, region) ? "arr-card-ggk" : "arr-card-ke";
}

function getCardHagiRowHtml(r, dispFlight, side) {
  /* 2027-01-01 사용자 지시: 국내선편도 모두 KE 하기 — 국내선(DOM)이라고 빼지 않는다 */
  if (OTHER_AIRLINES[r.kind]) return "";
  if (side && side.flight) {
    const b = getHagiBadgeHtml(side.flight, "", r.iata, r.region);
    return b ? `<div class="hagi-row">${b}</div>` : "";
  }
  const nums = String(dispFlight || "").match(/\d+/g) || [];
  if (!nums.length) return "";
  const fids = nums.map(n => "KE" + Number(n));
  const states = fids.map(f => isGgkFlight(f, r.iata, r.region));
  if (fids.length === 1 || states.every(s => s === states[0])) {
    return `<div class="hagi-row">${getHagiBadgeHtml(fids[0], "", r.iata, r.region)}</div>`;
  }
  return `<div class="hagi-row">${fids.map(f => getHagiBadgeHtml(f, f, r.iata, r.region)).join("")}</div>`;
}

function fmtDayKo(s) {
  const m = String(s || "").trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  return m ? `${Number(m[1])}월 ${Number(m[2])}일` : String(s || "").trim();
}

function fmtDayMd(s) {
  const m = String(s || "").trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  return m ? `${Number(m[1])}/${Number(m[2])}` : String(s || "").trim();
}

function diffMinWrap(a, b) {
  let d = a - b;
  while (d > 720) d -= 1440;
  while (d < -720) d += 1440;
  return d;
}


/* ───── 별표(즐겨찾기) 편 오늘 변경 빨간 점 (2026-12-30) ─────
   localStorage fav:<노선 id> = "1" (기존 키 그대로, 읽기만 한다) 중 오늘 liveData.changes에 바뀐 편이 있으면
   헤더 '🔔 변경'·'알림·별' 탭·해당 카드 ★ 옆에 빨간 점을 띄운다.
   #chgModal을 열어 확인한 시점의 최신 변경 시각은 sessionStorage(ke_chg_fav_seen)에만 기억한다. */
const CHG_FAV_SEEN_KEY = "ke_chg_fav_seen";
let favChgCache = null;
let favChgCacheKey = "";
function chgFavSeenGet() {
  try {
    const raw = sessionStorage.getItem(CHG_FAV_SEEN_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (o && o.d === todayKST() && typeof o.at === "string") return o;
  } catch (e) {}
  return null;
}
function chgFavSeenMark() {
  const all = getChanges();
  let latest = "";
  for (let i = 0; i < all.length; i++) {
    const at = String((all[i] && all[i].at) || "");
    if (/^\d{2}:\d{2}$/.test(at) && at > latest) latest = at;
  }
  if (!latest) return;
  const cur = chgFavSeenGet();
  if (cur && cur.at >= latest) return;
  try { sessionStorage.setItem(CHG_FAV_SEEN_KEY, JSON.stringify({ d: todayKST(), at: latest })); } catch (e) {}
  favChgCacheKey = "";
}
function getRouteFavFids(r) {
  const out = [];
  const add = f => { const nf = normFid(f); if (nf && out.indexOf(nf) < 0) out.push(nf); };
  if (!r) return out;
  if (Array.isArray(r._live)) { for (const x of r._live) if (x) add(x.f); }
  if (r.flight) { for (const f of splitFlightPair(r.flight)) add(f); }
  return out;
}
function getFavChangeState() {
  const changes = getChanges();
  const seen = chgFavSeenGet();
  const seenAt = seen ? seen.at : "";
  let lsLen = 0;
  try { lsLen = localStorage.length; } catch (e) { lsLen = 0; }
  const ck = changes.length + "|" + (changes.length ? String(changes[0].at || "") + String(changes[0].f || "") + String(changes[0].k || "") + "|" + String(changes[changes.length - 1].at || "") : "") + "|" + seenAt + "|" + lsLen;
  if (favChgCache && favChgCacheKey === ck) return favChgCache;
  const chgFids = {};
  for (let i = 0; i < changes.length; i++) {
    const c = changes[i];
    if (!c) continue;
    const at = String(c.at || "");
    if (seenAt && /^\d{2}:\d{2}$/.test(at) && at <= seenAt) continue;
    const nf = normFid(c.f);
    if (nf) chgFids[nf] = 1;
  }
  const routes = {};
  const fids = {};
  const favKeys = getFavIdsFromStorage();
  if (favKeys.length && Object.keys(chgFids).length) {
    const byId = {};
    for (const r of getAllRoutes()) { if (r && r.id) byId[r.id] = r; }
    for (const key of favKeys) {
      /* 단일 편명 키(KE914) — 그 편만 본다 */
      if (favIsLegKey(key)) {
        const nf = normFid(key);
        if (nf && chgFids[nf]) fids[nf] = 1;
        continue;
      }
      /* 구형 노선 키 — 예전처럼 노선의 두 다리를 본다 */
      const r = byId[key];
      if (!r) continue;
      let hit = false;
      for (const nf of getRouteFavFids(r)) { if (chgFids[nf]) { fids[nf] = 1; hit = true; } }
      if (hit) routes[key] = 1;
    }
  }
  favChgCache = { routes: routes, fids: fids, count: Object.keys(routes).length + Object.keys(fids).length };
  favChgCacheKey = ck;
  return favChgCache;
}
function updateFavChangeDots() {
  const st = getFavChangeState();
  const on = st.count > 0;
  const btnDot = document.getElementById("chgFavDot");
  if (btnDot) { btnDot.style.display = on ? "" : "none"; if (on) btnDot.removeAttribute("hidden"); else btnDot.setAttribute("hidden", ""); }
  const tabDot = document.getElementById("tabWatchChgDot");
  if (tabDot) { tabDot.style.display = on ? "" : "none"; if (on) tabDot.removeAttribute("hidden"); else tabDot.setAttribute("hidden", ""); }
  const btn = document.getElementById("chgOpenBtn");
  if (btn) btn.classList.toggle("has-fav-chg", on);
  const tab = document.getElementById("tabWatch");
  if (tab) tab.classList.toggle("has-fav-chg", on);
  return st;
}

function isArrSettledDone(it) {
  const st = String((it && it.r) || "");
  if (/결항|회항/.test(st)) return true;
  if (!/도착|착륙/.test(st)) return false;
  const raw = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s && /^\d{4}$/.test(it.s) ? it.s : "");
  if (!raw) return true;
  const arrMin = Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
  const diff = diffMinWrap(nowKSTMinutes(), arrMin);
  return diff >= 15;
}

const BASSINET_BY_TYPE = {
  // 공식 기종별 BSCT 운영 Type (29종 전체 일치 · B/BL 핀호환 가능, B/L이 약 5cm 큼)
  "3QP": "A", "33R": "A", "33Q": "A", "33E": "A", "781": "A", "22Q": "A",
  "3QR": "B·B/L", "3QQ": "B·B/L", "31P": "B·B/L", "7MR": "B·B/L", "73T": "B·B/L", "7JQ": "B·B/L",
  "739": "B·B/L", "33T": "B·B/L", "33U": "B·B/L", "78P": "B·B/L", "77W": "B·B/L", "77I": "B·B/L",
  "74I": "B·B/L", "77P": "B·B/L", "77Q": "B·B/L", "77K": "B·B/L", "38S": "B·B/L",
  "359": "PR:C·EY:A",
  "72T": "PR:C·EY:B·B/L", "72Q": "PR:C·EY:B·B/L", "72R": "PR:C·EY:B·B/L", "7LP": "PR:C·EY:B·B/L",
  "38I": "PR:C·EY:B·B/L",
};
const BASSINET_BY_SUB = {
  "789": "B·B/L", "78P": "B·B/L", "781": "A", "78X": "A", "359": "PR:C·EY:A",
  "748": "B·B/L", "74H": "B·B/L", "773": "B·B/L", "77W": "B·B/L", "77K": "B·B/L",
  "7M8": "B·B/L", "739": "B·B/L", "738": "B·B/L", "321": "B·B/L", "223": "A",
};
function getBassinetPill(it, acMatch) {
  if (!it) return "";
  if (!String(it.f || "").toUpperCase().startsWith("KE")) return "";
  const ac = acMatch !== undefined ? acMatch : (it.reg ? findAcByReg(it.reg) : null);
  let bt = ac && ac.type ? BASSINET_BY_TYPE[String(ac.type).toUpperCase()] : "";
  if (!bt && it.sub) {
    bt = BASSINET_BY_SUB[String(it.sub).toUpperCase().slice(0, 3)] || "";
  }
  return bt ? `<span class="badge badge-bassinet">배시넷 ${esc(bt)}</span>` : "";
}

const KE_WANGTAP_FIDS = new Set([
  "KE127", "KE133", "KE155", "KE159", "KE805",
  "KE831", "KE833", "KE841", "KE843", "KE873",
  "KE2031", "KE125", "KE145", "KE161", "KE163",
  "KE835", "KE2015", "KE2043"
]);
const KE_WANGTAP_APTS = new Set([
  "CGO", "CSX", "DLC", "DYG", "FOC", "HFE", "KMG", "MFM",
  "RMQ", "SHE", "SZX", "TAO", "TSN", "UBN", "WUH", "XMN"
]);
const KE_PYEONTAP_APTS = new Set([
  "CAN", "HGH", "HKG", "NKG", "PEK", "PVG", "SHA", "TPE", "YNJ"
]);
// 구 OZ 왕복구간(통합 전 OZ 체크리스트, 2026-12-29) → 통합 KE 편명 배지
// 출발·도착 양쪽 편명을 모두 등록한다 (예: KE189/190 → "KE189", "KE190")
// 왕탑: 구 OZ '완전왕복' — OZ152·158·172·174·301·321·327·337·339·371·567·573·747
const KE_OZ_WANGTAP_FIDS = new Set([
  "KE2195", "KE2196", "KE2163", "KE2164", "KE2149", "KE2150",
  "KE761", "KE762", "KE871", "KE872", "KE145", "KE146",
  "KE149", "KE150", "KE809", "KE810", "KE121", "KE122",
  "KE197", "KE198", "KE837", "KE838", "KE2045", "KE2046",
  "KE991", "KE992", "KE675", "KE676"
]);
// BC왕탑: 구 OZ 'BC만 왕복' — OZ303·351·379·577
const KE_OZ_BCWANGTAP_FIDS = new Set([
  "KE189", "KE190", "KE117", "KE118", "KE193", "KE194", "KE989", "KE990"
]);
// 크탑: 구 OZ '크루만 왕복' — OZ323·355
const KE_OZ_CREWTAP_FIDS = new Set([
  "KE173", "KE174", "KE877", "KE878"
]);
// 크왕: 구 OZ '완전왕복'·'크루만 왕복' 중복 기재 — OZ357(임시 크탑 대신 사용자 지시로 '크왕' 표기)
const KE_OZ_CREWWANG_FIDS = new Set([
  "KE869", "KE870"
]);
function getMealLoadPill(it) {
  if (!it) return "";
  if (!String(it.f || "").toUpperCase().startsWith("KE")) return "";
  const ap = String(it.ap || "").toUpperCase().trim();
  const nf = normFid(it.f);
  // 구 OZ 왕복 유형은 편명 기준으로 먼저 판정 (기존 편탑 공항보다 구체적)
  if (KE_OZ_BCWANGTAP_FIDS.has(nf)) {
    return `<span class="badge badge-bcwangtap">BC왕탑</span>`;
  }
  if (KE_OZ_CREWWANG_FIDS.has(nf)) {
    return `<span class="badge badge-crewwang">크왕</span>`;
  }
  if (KE_OZ_CREWTAP_FIDS.has(nf)) {
    return `<span class="badge badge-crewtap">크탑</span>`;
  }
  if (KE_WANGTAP_APTS.has(ap) || KE_WANGTAP_FIDS.has(nf) || KE_OZ_WANGTAP_FIDS.has(nf)) {
    return `<span class="badge badge-wangtap">왕탑</span>`;
  }
  if (KE_PYEONTAP_APTS.has(ap)) {
    return `<span class="badge badge-pyeontap">편탑</span>`;
  }
  return "";
}

const ATLAS_ONLY_SUBS = new Set(["789", "781", "78X", "32Q", "32N", "321", "359", "35K", "223", "221", "7M8", "738", "739", "73H", "73J", "748", "74H", "388"]);
function getGalleySpecPill(it) {
  if (!it) return "";
  const isKE = String(it.f || "").toUpperCase().startsWith("KE");
  if (!isKE) return "";
  const acMatch = it.reg ? findAcByReg(it.reg) : null;
  if (acMatch) {
    return acMatch.g === "A"
      ? `<span class="badge badge-atlas">ATLAS</span>`
      : `<span class="badge badge-kssu">KSSU</span>`;
  }
  const sub = String(it.sub || "").trim().toUpperCase();
  if (sub && ATLAS_ONLY_SUBS.has(sub)) {
    return `<span class="badge badge-atlas">ATLAS</span>`;
  }
  return "";
}

/* ===== 체류시간 (Ground Time) 계산 ===== */
const GT_MAX_MIN = 72 * 60; // 72시간을 넘으면 비정상으로 보고 표시하지 않음

// "0850" / "8:50" → 자정 기준 분. 형식이 아니면 null
function gtParseHHMM(v) {
  const s = String(v == null ? "" : v).trim();
  const m = s.match(/^(\d{1,2}):?(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]), mi = Number(m[2]);
  if (h > 23 || mi > 59) return null;
  return h * 60 + mi;
}

// liveData.updated_at("12/28 20:29")의 오늘 날짜(MM/DD). 없으면 오늘(KST)
function gtTodayMmdd() {
  const ua = (liveData && liveData.updated_at) ? String(liveData.updated_at).trim().split(/\s+/)[0] : "";
  if (/^\d{1,2}\/\d{1,2}$/.test(ua)) return ua;
  const tk = todayKST();
  return Number(tk.slice(5, 7)) + "/" + Number(tk.slice(8, 10));
}

// day/date 필드를 "M/D"로 통일. 없거나 해석 불가면 ""(=오늘)
function gtDayStr(o) {
  if (!o) return "";
  const raw = String(o.day || o.date || "").trim();
  if (!raw) return "";
  let m = raw.match(/^(\d{1,2})[\/\-](\d{1,2})$/);
  if (m) return Number(m[1]) + "/" + Number(m[2]);
  m = raw.match(/^\d{4}[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if (m) return Number(m[1]) + "/" + Number(m[2]);
  return "";
}

// "M/D" → 연속 일수(UTC 기준). 연말·연초(12/31 ↔ 1/1)도 ±180일 규칙으로 이어 계산
function gtDayNum(mmdd) {
  const m = String(mmdd || "").trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m) return null;
  const mo = Number(m[1]), dd = Number(m[2]);
  if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return null;
  const tk = todayKST();
  const y = Number(tk.slice(0, 4));
  const todayDays = Math.floor(Date.UTC(y, Number(tk.slice(5, 7)) - 1, Number(tk.slice(8, 10))) / 86400000);
  let days = Math.floor(Date.UTC(y, mo - 1, dd) / 86400000);
  if (days < todayDays - 180) days = Math.floor(Date.UTC(y + 1, mo - 1, dd) / 86400000);
  else if (days > todayDays + 180) days = Math.floor(Date.UTC(y - 1, mo - 1, dd) / 86400000);
  return isFinite(days) ? days : null;
}

// 실제/변경 시각(est) 우선, 없으면 예정 시각(sch). 자정을 넘긴 변경 시각(예: 22:55 → 00:03)은 +1440분 보정
function gtPickTime(o) {
  if (!o) return null;
  const schRaw = (o.sch != null && o.sch !== "") ? o.sch : o.s;
  const estRaw = (o.est != null && o.est !== "") ? o.est : o.e;
  const sch = gtParseHHMM(schRaw);
  const est = gtParseHHMM(estRaw);
  if (sch == null && est == null) return null;
  if (est == null) return { mins: sch, extra: 0 };
  if (sch == null) return { mins: est, extra: 0 };
  let extra = 0;
  const diff = est - sch;
  if (diff < -720) extra = 1440;
  else if (diff > 720) extra = -1440;
  return { mins: est, extra: extra };
}

// 도착편 → 다음 출발편 체류시간(분). 음수/NaN/72시간 초과는 null
function calcTurnaroundMin(arrObj, depObj) {
  if (!arrObj || !depObj) return null;
  const aT = gtPickTime(arrObj);
  const dT = gtPickTime(depObj);
  if (!aT || !dT) return null;
  const todayMmdd = gtTodayMmdd();
  const aDay = gtDayNum(gtDayStr(arrObj) || todayMmdd);
  const dDay = gtDayNum(gtDayStr(depObj) || todayMmdd);
  if (aDay == null || dDay == null) return null;
  const arrAbs = aDay * 1440 + aT.mins + aT.extra;
  const depAbs = dDay * 1440 + dT.mins + dT.extra;
  const mins = depAbs - arrAbs;
  if (!isFinite(mins) || mins < 0 || mins > GT_MAX_MIN) return null;
  return mins;
}

// 예정(s) 시각만으로 계산한 원래 체류시간(분) — '원래 여유 있었는데 지연으로 촉박해진 경우' 판별용
function calcTurnaroundMinSched(arrObj, depObj) {
  if (!arrObj || !depObj) return null;
  const schOf = function (o) { return gtParseHHMM((o.sch != null && o.sch !== "") ? o.sch : o.s); };
  const aMin = schOf(arrObj), dMin = schOf(depObj);
  if (aMin == null || dMin == null) return null;
  const todayMmdd = gtTodayMmdd();
  const aDay = gtDayNum(gtDayStr(arrObj) || todayMmdd);
  const dDay = gtDayNum(gtDayStr(depObj) || todayMmdd);
  if (aDay == null || dDay == null) return null;
  const mins = (dDay * 1440 + dMin) - (aDay * 1440 + aMin);
  if (!isFinite(mins) || mins < 0 || mins > GT_MAX_MIN) return null;
  return mins;
}

// 45분 / 1시간 / 1시간 25분
function formatGroundTime(mins) {
  if (mins == null || !isFinite(mins)) return "";
  const total = Math.round(mins);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h <= 0) return `${m}분`;
  if (m === 0) return `${h}시간`;
  return `${h}시간 ${m}분`;
}

/* 체류(턴어라운드) 촉박 기준 — 기종 체급별
   · 광동체(77W/773/772/789/781/333/359/388/748/788/351…): 100분 미만 촉박(빨강 75분 미만)
   · 협동체(32Q/32N/321/7M8/739/738/73H/223…): 75분 미만 촉박(빨강 55분 미만)
   · 기종 미상: 공통 90분 미만 촉박(빨강 60분 미만) */
const GT_WIDE_RED_MIN = 75, GT_WIDE_WARN_MIN = 100;
const GT_NARROW_RED_MIN = 55, GT_NARROW_WARN_MIN = 75;
const GT_COMMON_RED_MIN = 60, GT_COMMON_WARN_MIN = 90;
function gtBodyClass(sub) {
  const raw = String(sub || "").toUpperCase().trim();
  if (!raw) return "M";
  const toks = raw.split(/[^A-Z0-9]+/).filter(Boolean);
  let wide = false, narrow = false;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (/^(77|78|74|76|33|35|38|388|359|351)/.test(t)) wide = true;
    else if (/^(32|31|22|7M|73|738|739|321|320|319|223)/.test(t)) narrow = true;
  }
  if (wide) return "W";
  if (narrow) return "N";
  return "M";
}
function gtThresholds(sub) {
  const b = gtBodyClass(sub);
  if (b === "W") return { body: b, red: GT_WIDE_RED_MIN, warn: GT_WIDE_WARN_MIN };
  if (b === "N") return { body: b, red: GT_NARROW_RED_MIN, warn: GT_NARROW_WARN_MIN };
  return { body: b, red: GT_COMMON_RED_MIN, warn: GT_COMMON_WARN_MIN };
}
function gtSeverityOf(mins, sub) {
  if (mins == null || !isFinite(mins)) return "";
  const th = gtThresholds(sub);
  if (mins < th.red) return "red";
  if (mins < th.warn) return "yellow";
  return "";
}
/* 체류 배지 — 경고 기준 미만이면 ⚠️ + 촉박(빨강/노랑), 예정(s) 체류는 기준 이상이었는데
   지연으로 기준 아래가 되었으면 ' (지연)'을 덧붙인다. 경고가 아니면 기존 회색 체류 배지. */
function groundTimeBadgeHtml(mins, sub, schedMins) {
  if (mins == null || !isFinite(mins)) return "";
  const txt = formatGroundTime(mins);
  const sev = gtSeverityOf(mins, sub);
  if (!sev) return `<span class="gt-badge">체류 ${esc(txt)}</span>`;
  const th = gtThresholds(sub);
  const delayCaused = (schedMins != null && isFinite(schedMins) && schedMins >= th.warn);
  const cls = sev === "red" ? " gt-tight" : " gt-watch";
  const dcls = delayCaused ? " gt-delay" : "";
  const bodyLbl = th.body === "W" ? "광동체" : (th.body === "N" ? "협동체" : "공통");
  const tip = delayCaused
    ? ("예정 체류 " + formatGroundTime(schedMins) + " → 지연으로 " + txt + " (" + bodyLbl + " 촉박 기준 " + th.warn + "분 미만)")
    : (bodyLbl + " 촉박 기준 " + th.warn + "분 미만 · 빨강 " + th.red + "분 미만");
  return `<span class="gt-badge gt-warn${cls}${dcls}" title="${esc(tip)}">⚠️ 체류 ${esc(txt)} · 촉박${delayCaused ? " (지연)" : ""}</span>`;
}

/* ===== 상대 공항 실시간 날씨 배지 ===== */
// 실제 API 응답에서 확인된 wimage 번호만 매핑 (icon01=맑음 ☀️, icon04=흐림 ☁️). 그 외 번호는 기본 🌤️.
const WX_ICON_EMOJI = { "01": "☀️", "04": "☁️" };
function wxTrimNum(v) {
  if (v === null || v === undefined || v === "") return "";
  const n = Number(v);
  if (!isFinite(n)) return "";
  return n.toFixed(1).replace(/\.0$/, "");
}
function weatherBadgeHtml(it) {
  const wx = it && it.wx;
  if (!wx) return "";
  const tRaw = (wx.t !== undefined && wx.t !== null) ? wx.t : wx.temp;
  const wRaw = (wx.w !== undefined && wx.w !== null) ? wx.w : wx.wind;
  const tTxt = wxTrimNum(tRaw);
  const wTxt = wxTrimNum(wRaw);
  if (tTxt === "" && wTxt === "") return "";
  const tVal = tTxt === "" ? null : Number(tRaw);
  const wVal = wTxt === "" ? null : Number(wRaw);
  const strongWind = wVal !== null && wVal >= 10;
  const belowZero = tVal !== null && tVal <= 0;
  const icRaw = String(wx.ic || "").trim();
  const icKey = /^\d+$/.test(icRaw) ? icRaw.padStart(2, "0") : "";
  let icon = WX_ICON_EMOJI[icKey] || "🌤️";
  let cls = "";
  if (strongWind) {
    cls = " wx-wind";
  } else if (belowZero) {
    cls = " wx-cold";
  }
  if (belowZero) icon = "❄️";
  else if (strongWind) icon = "⚠️";
  const tempPart = tTxt !== "" ? tTxt + "°C" : "";
  let windPart = "";
  if (wTxt !== "") {
    if (strongWind) windPart = (belowZero ? "⚠️ " : "") + "강풍 " + wTxt + "m/s";
    else windPart = "바람 " + wTxt + "m/s";
  }
  // 강풍(영하 아님)은 풍속을 앞에, 그 외에는 기온을 앞에 둔다
  const parts = (strongWind && !belowZero) ? [windPart, tempPart] : [tempPart, windPart];
  const body = parts.filter(function (p) { return p !== ""; }).join(" · ");
  const tipBase = "상대 공항(출발지/도착지) 현지 기온 및 풍속";
  const at = (liveData && liveData.wx_updated_at) ? (tipBase + " · " + liveData.wx_updated_at + " 기준") : tipBase;
  return `<span class="wx-badge${cls}" title="${esc(at)}">현지 ${icon} ${esc(body)}</span>`;
}

/* ===== 지연 배지 옆 확인된 데이터 단서 (공식 사유 아님 · 근거 있는 것만) ===== */
// renderLiveBlock에서 빨간 `지연` 배지가 뜨는 조건과 동일: 상태 r에 "지연" 포함
function isDelayedLive(lv) {
  return !!lv && /지연/.test(String(lv.r || ""));
}

// e(실제/변경) − s(예정) 분. 자정 넘김 ±1440 보정. 계산 불가면 null
function liveTimeDiffMin(o) {
  if (!o) return null;
  const s = hhmmToMin(o.s);
  const e = hhmmToMin(o.e);
  if (s == null || e == null) return null;
  let diff = e - s;
  if (diff < -720) diff += 1440;
  else if (diff > 720) diff -= 1440;
  return diff;
}

// 인천공항 기상(liveData.weather): 눈/비/강풍이 실제로 확인될 때만
function getIcnWxClue() {
  const w = liveData && liveData.weather;
  if (!w) return "";
  const cond = String(w.cond || "");
  if (/Snow|Sleet|Flurr|Freezing/i.test(cond)) return "인천 눈";
  if (/Rain|Shower|Drizzle|Thunder/i.test(cond)) return "인천 비";
  if (Number(w.wind_kmh || 0) >= 28 || Number(w.max_wind || 0) >= 32) return "인천 강풍";
  return "";
}

// 지연 편에만, 확인된 근거를 우선순위 순 최대 2개까지. 근거 없으면 ""
function getDelayClues(lv) {
  if (!isDelayedLive(lv)) return "";
  const clues = [];
  // 1) 직전 연결편 지연 (출발편의 prev)
  const p = lv.prev;
  if (p && p.f) {
    const pf = fmtFid4(p.f);
    const pd = liveTimeDiffMin(p);
    if (pd != null && pd >= 10) clues.push(`직전편 ${pf} +${pd}분`);
    else if (/지연/.test(String(p.r || ""))) clues.push(`직전편 ${pf} 지연`);
  }
  // 2) 상대 공항 강풍 · 3) 상대 공항 영하
  const wx = lv.wx;
  if (wx) {
    const wRaw = (wx.w !== undefined && wx.w !== null) ? wx.w : wx.wind;
    const tRaw = (wx.t !== undefined && wx.t !== null) ? wx.t : wx.temp;
    if (wRaw !== undefined && wRaw !== null && wRaw !== "" && isFinite(Number(wRaw)) && Number(wRaw) >= 10) {
      clues.push(`현지 강풍 ${wxTrimNum(wRaw)}m/s`);
    }
    if (tRaw !== undefined && tRaw !== null && tRaw !== "" && isFinite(Number(tRaw)) && Number(tRaw) <= 0) {
      clues.push(`현지 영하 ${wxTrimNum(tRaw)}°C`);
    }
  }
  // 4) 인천공항 악천후
  const icn = getIcnWxClue();
  if (icn) clues.push(icn);
  const shown = clues.slice(0, 2);
  if (!shown.length) return "";
  return `<span class="delay-clue" title="공식 사유 아님 · 확인된 데이터 단서">${esc(shown.join(" · "))}</span>`;
}

let _prevDayCacheKey = "";
let _prevDayCacheMap = {};
function getPrevDayLinkedArrivalsMap() {
  if (!liveData || !liveData.flights) return {};
  const todayMmdd = String(liveData.updated_at || "").split(" ")[0];
  const ck = String(liveData.updated_at || "") + "|" + Object.keys(liveData.flights).length;
  if (_prevDayCacheKey === ck) return _prevDayCacheMap;
  const map = {};
  for (const dep of Object.values(liveData.flights)) {
    if (!dep || dep.d !== "D" || !dep.prev || !dep.prev.f) continue;
    const p = dep.prev;
    if (!p.day || (todayMmdd && p.day === todayMmdd)) continue;
    const pf = normFid(p.f);
    if (!pf) continue;
    if (!map[pf]) map[pf] = [];
    map[pf].push({
      d: "A",
      f: pf,
      s: p.s || "",
      e: p.e || p.s || "",
      g: p.g || "",
      st: p.st || "",
      t: p.t || "",
      r: "도착",
      ap: p.ap || "",
      nm: p.nm || "",
      reg: dep.reg || "",
      sub: dep.sub || "",
      day: p.day,
      _isPrevDay: true,
      next: {
        f: normFid(dep.f),
        ap: dep.ap || "",
        nm: dep.nm || "",
        s: dep.s || "",
        e: dep.e || dep.s || "",
        g: dep.g || "",
        t: dep.t || "",
        st: dep.st || "",
        day: todayMmdd || ""
      }
    });
  }
  _prevDayCacheKey = ck;
  _prevDayCacheMap = map;
  return map;
}

/* ───── 2026-12-31 지시: 도착편 착륙/도착 상태 자동 빤짝임 + 도착 탭 카드 빈 곳 20초 빤짝임 ─────
   · 착륙(remark '착륙') → remark가 '도착'으로 바뀔 때까지 무한(infinite) 빤짝(파랑/시안)
   · 도착(remark '도착') → 도착 시각부터 3분(180초) 동안만 빤짝(초록) 후 자동 종료
       - 도착 시각: (1) actual 필드(HHMM 또는 YYYYMMDDHHMM, KST) 우선
                    (2) 없으면 localStorage["ke_arr_seen"]의 "FID@YYYYMMDD" 최초 감지 시각
                        (처음 감지할 때 오늘 changes[]의 '도착' 전환 시각 → 없으면 예정/변경 도착시각 e(과거) → 없으면 지금)
       - 이미 3분이 지났으면 빤짝임 없음. 페이지 새로고침/폴링 때도 남은 시간만큼만 빤짝이고 만료 시 자동 정지.
   · 도착 탭(article.item) 카드 빈 여백 클릭 → 그 카드의 도착편(.live-row)이 20초 빤짝(스케쥴 탭과 같은 0.5s×40).
   · 스케쥴 탭 도착편 카드도 같은 착륙/도착 자동 빤짝임 + 착륙/도착 배지를 쓴다(schedCardHtml).
   · 오늘(KST) 도착편에만 적용 — 어제(live_past)·내일 예정(preview) 카드는 제외. */
const ARR_BLINK_DONE_MS = 180000;
const ARR_BLINK_TAP_MS = 20000;
const ARR_BLINK_CYCLE_MS = 500;
const ARR_SEEN_LS_KEY = "ke_arr_seen";
const ARR_BLINK_LAND_CLS = "arr-blink-land";
const ARR_BLINK_DONE_CLS = "arr-blink-done";
const ARR_BLINK_TAP_CLS = "arr-blink-tap";
let __arrSeenRaw = null;
let __arrSeenMap = {};
function arrStatusKind(remark) {
  const s = String(remark == null ? "" : remark);
  if (/도착/.test(s)) return "arr";
  if (/착륙/.test(s)) return "land";
  return "";
}
function arrSeenLoad() {
  try {
    const raw = localStorage.getItem(ARR_SEEN_LS_KEY) || "";
    if (raw !== __arrSeenRaw) {
      __arrSeenRaw = raw;
      let o = {};
      if (raw) { try { const p = JSON.parse(raw); if (p && typeof p === "object" && !Array.isArray(p)) o = p; } catch (e1) { o = {}; } }
      __arrSeenMap = o;
    }
  } catch (e2) {}
  return __arrSeenMap || (__arrSeenMap = {});
}
function arrSeenSave(map) {
  __arrSeenMap = map || {};
  try { __arrSeenRaw = JSON.stringify(__arrSeenMap); localStorage.setItem(ARR_SEEN_LS_KEY, __arrSeenRaw); } catch (e) {}
}
function arrSeenKey(fid, dayKey) {
  const nf = normFid(fid);
  return nf ? (nf + "@" + String(dayKey || "")) : "";
}
function arrSeenPrune(map) {
  const todayKey = pvDateKey(0);
  const ks = Object.keys(map || {});
  for (let i = 0; i < ks.length; i++) {
    const k = ks[i];
    const at = k.lastIndexOf("@");
    const dk = at >= 0 ? k.slice(at + 1) : "";
    if (dk && dk < todayKey) { try { delete map[k]; } catch (e) {} }
  }
}
/* 'actual' 값(HHMM · YYYYMMDDHHMM, KST) → epoch ms. 실패 시 null */
function arrParseKstActualMs(raw, dayKey) {
  const d = String(raw == null ? "" : raw).replace(/[^0-9]/g, "");
  if (!d) return null;
  if (d.length === 14) return arrParseKstActualMs(d.slice(0, 12), dayKey);
  if (d.length === 12) {
    const y = Number(d.slice(0, 4)), mo = Number(d.slice(4, 6)), dd = Number(d.slice(6, 8)), hh = Number(d.slice(8, 10)), mi = Number(d.slice(10, 12));
    if (mo < 1 || mo > 12 || dd < 1 || dd > 31 || hh > 23 || mi > 59) return null;
    return Date.UTC(y, mo - 1, dd, hh, mi) - 9 * 3600 * 1000;
  }
  if (d.length === 4) {
    const hh = Number(d.slice(0, 2)), mi = Number(d.slice(2, 4));
    if (hh > 23 || mi > 59) return null;
    const m = String(dayKey || "").match(/^(\d{4})(\d{2})(\d{2})$/);
    if (!m) return null;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), hh, mi) - 9 * 3600 * 1000;
  }
  return null;
}
/* 오늘 liveData.changes[]에서 이 편이 '도착'으로 바뀐 시각(HH:MM) → epoch ms (없으면 null) */
function arrChangeDoneMs(fid, dayKey) {
  const nf = normFid(fid);
  const todayKey = pvDateKey(0);
  if (!nf || String(dayKey || "") !== todayKey) return null;
  const ch = (liveData && Array.isArray(liveData.changes)) ? liveData.changes : null;
  if (!ch) return null;
  const dk = String(todayKey).match(/^(\d{4})(\d{2})(\d{2})$/);
  if (!dk) return null;
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (!c || String(c.d || "") !== "A") continue;
    if (normFid(c.f || "") !== nf) continue;
    if (String(c.k || "") !== "r") continue;
    if (!/도착/.test(String(c.new || ""))) continue;
    const m = String(c.at || "").trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) continue;
    const hh = Number(m[1]), mi = Number(m[2]);
    if (hh > 23 || mi > 59) continue;
    return Date.UTC(Number(dk[1]), Number(dk[2]) - 1, Number(dk[3]), hh, mi) - 9 * 3600 * 1000;
  }
  return null;
}
/* 도착편 1건의 상태 빤짝임 판정 — 빤짝일 없으면 null.
   반환 { kind: "land"|"arr", cls, until(0=무한), iter("infinite"|숫자문자열), remainMs } */
function arrBlinkStateFor(it, dayKey, nowMs) {
  if (!it) return null;
  const todayKey = pvDateKey(0);
  const dk = String(dayKey || todayKey);
  if (dk !== todayKey) return null;               /* 오늘 편만 — 어제(live_past)·내일 예정은 제외 */
  if (it._isPrevDay) return null;
  const fid = normFid(it.f != null ? it.f : (it.fid != null ? it.fid : ""));
  if (!fid) return null;
  const kind = arrStatusKind(it.r != null ? it.r : it.remark);
  if (!kind) return null;
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  if (kind === "land") return { kind: "land", cls: ARR_BLINK_LAND_CLS, until: 0, iter: "infinite", remainMs: 0 };
  /* 도착 — 도착 시각 + 3분까지만 */
  const actualRaw = (it.actual != null) ? it.actual : it.actualTime;
  const actMs = arrParseKstActualMs(actualRaw, dk);
  let base = null;
  if (actMs != null) {
    base = actMs;
  } else {
    const seen = arrSeenLoad();
    const key = arrSeenKey(fid, dk);
    if (seen[key] != null && isFinite(Number(seen[key]))) {
      base = Number(seen[key]);
    } else {
      let guess = arrChangeDoneMs(fid, dk);
      if (guess == null) {
        const eMs = arrParseKstActualMs(it.e, dk);
        if (eMs != null && eMs <= now + 60000 && eMs >= now - 12 * 3600 * 1000) guess = eMs;
        /* 2027-01-02 수정: e가 12시간 넘게 지난 과거 도착이면 guess=now로 새 3분 빤짝을 켜지 않는다 */
        else if (eMs != null && eMs < now - 12 * 3600 * 1000) return null;
      }
      if (guess == null) guess = now;
      base = guess;
      seen[key] = base;
      arrSeenPrune(seen);
      arrSeenSave(seen);
    }
  }
  const until = base + ARR_BLINK_DONE_MS;
  const remain = until - now;
  if (remain <= 0) return null;
  return { kind: "arr", cls: ARR_BLINK_DONE_CLS, until: until, iter: String(Math.max(1, Math.ceil(remain / ARR_BLINK_CYCLE_MS))), remainMs: remain };
}
/* 만료 시각이 지난 도착 3분 빤짝임을 실제 DOM에서 제거(1초 틱) — 착륙(무한)은 data-arr-blink-until이 없어 대상 아님 */
function arrBlinkTick(nowMs) {
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  if (typeof document === "undefined" || !document.querySelectorAll) return 0;
  let nodes;
  try { nodes = document.querySelectorAll("[data-arr-blink-until]") || []; } catch (e) { return 0; }
  let cleared = 0;
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    let until = 0;
    try { until = Number(el.getAttribute("data-arr-blink-until") || "0"); } catch (e1) { until = 0; }
    if (!(until > 0) || now < until) continue;
    try {
      el.classList.remove(ARR_BLINK_DONE_CLS, ARR_BLINK_LAND_CLS);
      el.removeAttribute("data-arr-blink-until");
      el.removeAttribute("data-arr-blink");
      if (el.style && el.style.removeProperty) el.style.removeProperty("--arr-blink-n");
    } catch (e2) {}
    cleared++;
  }
  return cleared;
}
/* ───── 2027-01-02 지시: 출도착 탭 '도착' 방향 카드의 착륙·도착 배지 화려한 번쩍임 ─────
   · 착륙 배지(.land-flash) — 상태 r이 '착륙'인 동안 계속(도착으로 바뀌면 OFF)
   · 도착 배지(.arr-flash) — 상태 r이 '도착'이고 실제 공항 데이터 e(실제/추정 도착시각 HHMM) 기준
       경과 0~5분일 때만. 자정 wrap(±12시간) 보정 · e 없으면 actual/actualTime → s 폴백
       e가 미래 시각이면 도착 상태여도 0분 경과로 보고 최초 감지부터 최대 5분(ke_arr_flash_start)
   · 15초 주기 arrFlashTick()이 화면에 떠 있는 .arr-flash[data-arr-flash-until] 배지의
     만료 여부만 확인해 5분이 지나면 딱 클래스를 제거한다
   · 출도착 탭(activeTab === "arr")의 도착편 카드에만 적용 — 출발·스케쥴·알림·노선 탭 무변경 */
const ARR_BADGE_FLASH_MS = 300000;
const ARR_BADGE_FLASH_TICK_MS = 15000;
const ARR_BADGE_LAND_CLS = "land-flash";
const ARR_BADGE_ARR_CLS = "arr-flash";
const ARR_FLASH_START_LS_KEY = "ke_arr_flash_start";
let __arrFlashStartRaw = null;
let __arrFlashStartMap = {};
function arrFlashStartLoad() {
  try {
    const raw = localStorage.getItem(ARR_FLASH_START_LS_KEY) || "";
    if (raw !== __arrFlashStartRaw) {
      __arrFlashStartRaw = raw;
      let o = {};
      if (raw) { try { const p = JSON.parse(raw); if (p && typeof p === "object" && !Array.isArray(p)) o = p; } catch (e1) { o = {}; } }
      __arrFlashStartMap = o;
    }
  } catch (e2) {}
  return __arrFlashStartMap || (__arrFlashStartMap = {});
}
function arrFlashStartSave(map) {
  __arrFlashStartMap = map || {};
  try { __arrFlashStartRaw = JSON.stringify(__arrFlashStartMap); localStorage.setItem(ARR_FLASH_START_LS_KEY, __arrFlashStartRaw); } catch (e) {}
}
/* 'MM/DD' + 오늘 키 → 그 날짜의 YYYYMMDD (전날 연결편 _isPrevDay용 · 연말연시는 해 넘김 보정) */
function arrFlashPrevDayKey(dayRaw, todayKey) {
  const m = String(dayRaw || "").trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m) return "";
  let y = Number(String(todayKey || "").slice(0, 4)) || new Date().getFullYear();
  const curMo = Number(String(todayKey || "").slice(4, 6)) || 0;
  if (Number(m[1]) > curMo) y -= 1;
  return String(y) + String(m[1]).padStart(2, "0") + String(m[2]).padStart(2, "0");
}
/* 도착 시각 후보 ms — e(HHMM) 우선 → actual/actualTime → s(HHMM), 자정 wrap 보정 포함. 없으면 null */
function arrBadgeArriveMs(it, dayKey, nowMs, allowWrap) {
  if (!it) return null;
  const dk = String(dayKey || pvDateKey(0));
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  const tryMs = (raw) => {
    const d = String(raw == null ? "" : raw).replace(/[^0-9]/g, "");
    if (!d) return null;
    if (d.length === 4) return { ms: arrParseKstActualMs(d, dk), hm: true };
    if (d.length === 12 || d.length === 14) return { ms: arrParseKstActualMs(d, dk), hm: false };
    return null;
  };
  let got = tryMs(it.e);
  if (!got || got.ms == null) {
    const actRaw = (it.actual != null) ? it.actual : it.actualTime;
    got = tryMs(actRaw);
  }
  if (!got || got.ms == null) got = tryMs(it.s);
  if (!got || got.ms == null) return null;
  let ms = got.ms;
  if (got.hm && allowWrap !== false) {
    const DAY = 24 * 3600 * 1000;
    /* 2027-01-02 수정: 과거 도착편을 내일 미래 시각으로 점프시켜 거짓 번쩍임을 켜던 덧셈 보정(now - ms > 12h) 제거.
       자정 넘김 보정은 미래로 보이는 시각을 전날로 당기는 아래 한 줄만 유지한다. */
    if (ms - now > 12 * 3600 * 1000) ms -= DAY;         /* 예: 23:58 도착 → 00:02 현재(자정 넘김) */
  }
  return ms;
}
/* e가 없거나 미래 시각일 때 — 최초로 도착 배지 번쩍임을 본 시각을 기억해 최대 5분만 */
function arrFlashStartPeek(fid, dk) {
  if (!fid) return 0;
  const map = arrFlashStartLoad();
  const v = Number(map[String(fid) + "@" + String(dk)]);
  return (v > 0 && isFinite(v)) ? v : 0;
}
function arrFlashClampUntil(fid, dk, now) {
  const map = arrFlashStartLoad();
  const key = fid ? (String(fid) + "@" + String(dk)) : "";
  let start = key ? Number(map[key]) : NaN;
  if (!(start > 0) || !isFinite(start)) {
    start = now;
    if (key) {
      map[key] = start;
      const todayKey = pvDateKey(0);
      const ks = Object.keys(map);
      for (let i = 0; i < ks.length; i++) {
        const at = ks[i].lastIndexOf("@");
        const kd = at >= 0 ? ks[i].slice(at + 1) : "";
        if (kd && kd < todayKey) { try { delete map[ks[i]]; } catch (e) {} }
      }
      arrFlashStartSave(map);
    }
  }
  return start + ARR_BADGE_FLASH_MS;
}
/* 도착편 1건의 착륙·도착 '배지' 번쩍임 판정 — 없으면 null.
   반환 { kind: "land"|"arr", cls: "land-flash"|"arr-flash", until(0=착륙 무한) } */
function arrBadgeFlashStateFor(it, dayKey, nowMs) {
  if (!it) return null;
  const todayKey = pvDateKey(0);
  const dk = String(dayKey || todayKey);
  if (dk !== todayKey) return null;
  const kind = arrStatusKind(it.r != null ? it.r : it.remark);
  if (!kind) return null;
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  if (kind === "land") return { kind: "land", cls: ARR_BADGE_LAND_CLS, until: 0 };
  const fid = normFid(it.f != null ? it.f : (it.fid != null ? it.fid : ""));
  let anchorKey = dk;
  let allowWrap = true;
  if (it._isPrevDay) {
    const pk = arrFlashPrevDayKey(it.day, todayKey);
    if (pk) { anchorKey = pk; allowWrap = false; }
  }
  const arrMs = arrBadgeArriveMs(it, anchorKey, now, allowWrap);
  let until = 0;
  if (arrMs != null && now - arrMs >= 0) {
    /* 2027-01-02 수정: 실제 도착 시각이 이미 5분을 넘긴 과거면 ke_arr_flash_start 기록과 무관하게 즉시 OFF */
    if (now - arrMs > ARR_BADGE_FLASH_MS) return null;
    until = arrMs + ARR_BADGE_FLASH_MS;
    const seenStart = arrFlashStartPeek(fid, dk);
    if (seenStart > 0 && seenStart + ARR_BADGE_FLASH_MS < until) until = seenStart + ARR_BADGE_FLASH_MS;   /* 최초 감지부터 최대 5분 */
  } else {
    until = arrFlashClampUntil(fid, dk, now);
  }
  if (!(until > 0) || now > until) return null;   /* 0~5분 경과(딱 5분 포함)까지 ON, 5분 1초부터 OFF */
  return { kind: "arr", cls: ARR_BADGE_ARR_CLS, until: until };
}
/* 15초 주기 — 화면에 떠 있는 .arr-flash 배지 중 만료된 것만 클래스·data 제거(착륙 land-flash는 대상 아님) */
function arrFlashTick(nowMs) {
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  if (typeof document === "undefined" || !document.querySelectorAll) return 0;
  let nodes;
  try { nodes = document.querySelectorAll(".arr-flash[data-arr-flash-until]") || []; } catch (e) { return 0; }
  let cleared = 0;
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    let until = 0;
    try { until = Number(el.getAttribute("data-arr-flash-until") || "0"); } catch (e1) { until = 0; }
    if (!(until > 0) || now <= until) continue;
    try {
      el.classList.remove(ARR_BADGE_ARR_CLS);
      el.removeAttribute("data-arr-flash-until");
    } catch (e2) {}
    cleared++;
  }
  return cleared;
}
/* 도착 탭 카드 빈 여백 20초 빤짝 — 누른 카드의 도착편(.live-row)에 arr-blink-tap(0.5s × 40) */
let arrTapBlinkTimer = 0;
let arrTapBlinkEls = [];
function arrClearTapBlink() {
  if (arrTapBlinkTimer) { try { clearTimeout(arrTapBlinkTimer); } catch (e0) {} arrTapBlinkTimer = 0; }
  const els = arrTapBlinkEls || [];
  for (let i = 0; i < els.length; i++) {
    try { if (els[i] && els[i].classList) els[i].classList.remove(ARR_BLINK_TAP_CLS); } catch (e1) {}
  }
  arrTapBlinkEls = [];
}
function arrTapBlinkCard(card) {
  if (!card) return false;
  arrClearTapBlink();
  const els = [];
  try {
    const rows = card.querySelectorAll ? card.querySelectorAll(".live-row[data-live-fid]") : [];
    for (let i = 0; i < rows.length; i++) { if (rows[i] && els.indexOf(rows[i]) < 0) els.push(rows[i]); }
  } catch (e0) {}
  if (!els.length && card.classList) els.push(card);
  for (let i = 0; i < els.length; i++) {
    try {
      if (els[i].classList) {
        void els[i].offsetWidth; /* 같은 카드를 다시 눌러도 CSS 애니메이션이 0초→20초 재시작되도록 reflow */
        els[i].classList.add(ARR_BLINK_TAP_CLS);
      }
    } catch (e2) {}
  }
  arrTapBlinkEls = els;
  arrTapBlinkTimer = setTimeout(function () {
    arrTapBlinkTimer = 0;
    const es = arrTapBlinkEls || [];
    for (let i = 0; i < es.length; i++) {
      try { if (es[i] && es[i].classList) es[i].classList.remove(ARR_BLINK_TAP_CLS); } catch (e3) {}
    }
    arrTapBlinkEls = [];
  }, ARR_BLINK_TAP_MS);
  return true;
}
function arrTapBlinkFromEvent(e) {
  if (activeTab !== "arr") return false;
  const t = e && e.target;
  if (!t || !t.closest) return false;
  /* 버튼·링크·입력칸·역할 버튼(메모 등) 등 조작 요소 클릭은 기존 동작만 */
  if (t.closest("button, a, input, textarea, select, label, [role='button'], [role='link'], [data-copy-line], [data-note-open], [data-reg-open], [data-jump-fid], [data-watch-fid], [data-watch-route], [data-sched-toggle], [data-fid-chg]")) return false;
  const card = t.closest("article.item");
  if (!card) return false;
  let rows = [];
  try { rows = card.querySelectorAll ? card.querySelectorAll(".live-row[data-live-fid]") : []; } catch (e0) { rows = []; }
  if (!rows || !rows.length) return false;
  return arrTapBlinkCard(card);
}

/* ===== 2027-01-02: 중국남방항공(CZ) AC넘버별 오븐 팬 수 배지 (28팬 / 32팬 / 48팬) =====
   · 희원님 제공 사진 3장의 CZ 등록기호 목록을 정규화(대소문자·하이픈·마침표·공백 무시, 중복 제거).
   · 실시간 데이터 reg는 'B32LL'·'B8990'처럼 하이픈 없는 형식이고, B-32P0 같은 자리는 0↔O·1↔I 표기 흔들림을 함께 흡수한다.
   · 다른 항공사 같은 등록기호 오탐을 막기 위해 편명이 CZ로 시작할 때만 배지를 단다. */
const CZ_PAN_REGS = {
  "28": ["B-6271", "B-6306"],
  "32": ["B-8966", "B-8641", "B-309J", "B-6553", "B-6342", "B-6581", "B-301A", "B-8990", "B-6897", "B-6318", "B-1803", "B-1847", "B-301J", "B-306H", "B-306J", "B-1652", "B-6683", "B-9952", "B-8546", "B-8548", "B-8996", "B-301V", "B-8997", "B-6578", "B-6628", "B-6679", "B-1092"],
  "48": ["B-324P", "B-30EX", "B-323F", "B-30EW", "B-30FX", "B-32CS", "B-329Z", "B-326L", "B-323S", "B-30EZ", "B-1400", "B-6775", "B-324Q", "B-309X", "B-327H", "B-32L7", "B-32L3", "B-1412", "B-309L", "B-1401", "B-32JL", "B-322A", "B-32L2", "B-32L6", "B-30E5", "B-30MQ", "B-32P0", "B-32P2", "B-32LL", "B-32LN"]
};
function czPanNormReg(reg) {
  return String(reg == null ? "" : reg).toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "0").replace(/I/g, "1");
}
const CZ_PAN_BY_REG = (function () {
  const m = Object.create(null);
  Object.keys(CZ_PAN_REGS).forEach(function (pan) {
    CZ_PAN_REGS[pan].forEach(function (r) {
      const k = czPanNormReg(r);
      if (k && !m[k]) m[k] = pan;
    });
  });
  return m;
})();
function czPanOf(reg, fid) {
  const rk = czPanNormReg(reg);
  if (!rk) return "";
  const f = String(fid == null ? "" : fid).trim();
  if (!/^CZ\d/i.test(f)) return "";
  return CZ_PAN_BY_REG[rk] || "";
}
function czPanBadgeHtml(reg, fid) {
  const pan = czPanOf(reg, fid);
  if (!pan) return "";
  const lbl = pan + "팬";
  const aria = "중국남방항공 오븐 " + lbl;
  return `<span class="cz-pan-badge is-${esc(pan)}" title="${esc(aria)}" aria-label="${esc(aria)}">${esc(lbl)}</span>`;
}
function renderLiveBlock(items) {
  if (!items.length) return "";
  return `<div class="live-box">` + items.map(it => {
    const isArr = it.d === "A";
    const st = it.r || "";
    const arrBlk = isArr ? arrBlinkStateFor(it, pvDateKey(0)) : null;
    const dirLabel = isArr
      ? (/도착/.test(st) ? "도착" : (/착륙/.test(st) ? "착륙" : ""))
      : "출발";
    const dirCls = isArr
      ? (dirLabel === "도착" ? "live-dir-arr" : (dirLabel === "착륙" ? "live-dir-land" : "live-dir-arr"))
      : "live-dir-dep";
    /* 2027-01-02: 출도착 탭(도착 방향)의 착륙·도착 배지만 화려한 번쩍임(land-flash / arr-flash) */
    const badgeFlash = (isArr && activeTab === "arr") ? arrBadgeFlashStateFor(it, pvDateKey(0), Date.now()) : null;
    let stCls = "";
    if (/지연/.test(st)) stCls = "warn";
    else if (/결항|회항/.test(st)) stCls = "bad";
    else if (/도착|착륙|출발|탑승/.test(st)) stCls = "ok";
    const sched = fmtTime(it.s);
    const est = fmtTime(it.e);
    const hasChg = it.e && it.e !== it.s && /^\d{4}$/.test(it.e);
    const timeHtml = hasChg
      ? `<s>${esc(sched)}</s><span class="chg">${esc(est)}</span>`
      : esc(sched);
    const parts = [];
    if (it.t) parts.push(`<span>터미널 <strong>${esc(it.t)}</strong></span>`);
    parts.push(`<span class="gate-red">탑승구 <strong>${esc(it.g || "-")}</strong></span>`);
    if (it.st && it.st !== it.g) parts.push(`<span>주기장 <strong>${esc(it.st)}</strong></span>`);
    if (isArr && it.ap) {
      const rawDur = FLIGHT_DUR["인천|" + it.ap] || "";
      let durMin = 0;
      if (rawDur) {
        const mRet = rawDur.match(/귀국\s*(약\s*[^·]+)/);
        const arrDur = mRet ? mRet[1].trim() : rawDur.trim();
        parts.push(`<span style="color:#CBD5E1">예상 비행시간 <strong>${esc(arrDur)}</strong></span>`);
        const mh = arrDur.match(/(\d+)\s*시간/);
        const mm = arrDur.match(/(\d+)\s*분/);
        durMin = (mh ? Number(mh[1]) * 60 : 0) + (mm ? Number(mm[1]) : 0);
      }
      const etaRaw = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s && /^\d{4}$/.test(it.s) ? it.s : "");
      if (etaRaw && !/도착|착륙|결항|회항/.test(st)) {
        const etaMin = Number(etaRaw.slice(0, 2)) * 60 + Number(etaRaw.slice(2));
        const remMin = diffMinWrap(etaMin, nowKSTMinutes());
        if (remMin > 0 && (durMin === 0 || remMin <= durMin)) {
          const rh = Math.floor(remMin / 60);
          const rm = remMin % 60;
          const remTxt = rh > 0 ? (rm > 0 ? `약 ${rh}시간 ${rm}분` : `약 ${rh}시간`) : `약 ${rm}분`;
          parts.push(`<span style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:6px;background:rgba(14,165,233,0.22);border:1.5px solid #FFFFFF;color:#E0F2FE;font-weight:800">남은 비행시간 ${esc(remTxt)}</span>`);
        }
      }
    }
    /* 2026-12-30: 📐 도면(기종 갤리) 버튼을 카드 안쪽 테두리(실시간 박스) 안 —
       기종(기체번호·기종·좌석) 줄에 [기종] [📐 도면] 으로 모아 둔다. 맨 위 편명 줄에서는 제거. */
    let acRowHtml = "";
    if (it.reg || it.sub) {
      const isKE = String(it.f || "").toUpperCase().startsWith("KE");
      const acMatch = (isKE && it.reg) ? findAcByReg(it.reg) : null;
      const gPill = getGalleySpecPill(it) + getBassinetPill(it, acMatch) + getMealLoadPill(it);
      const acIco = acIconSvg(it.sub);
      const ttlPill = acMatch ? `<span class="live-sub-pill">${acIco}${esc(acMatch.type)} · ${esc(acMatch.ttl)}석</span>` : "";
      const regBtn = it.reg
        ? `<button class="live-reg-btn${(isKE && acMatch) ? "" : " live-reg-plain"}" type="button" data-reg-open="${esc(it.reg)}" aria-label="${esc(it.reg)} 기체 운항 동선 보기" aria-haspopup="dialog" aria-controls="regModal">${esc(it.reg)}</button>`
        : "";
      const subPill = (!acMatch && it.sub) ? `<span class="live-sub-pill">${acIco}${esc(it.sub)}</span>` : "";
      const galleyBtn = galleyJumpBtnHtml({ fid: it.f, reg: it.reg || "", sub: it.sub || "", cls: "live-galley-jump" });
      acRowHtml = `<div class="live-ac-row">${regBtn}${czPanBadgeHtml(it.reg, it.f)}${subPill}${gPill}${ttlPill}${galleyBtn}</div>`;
    }
    let prevHtml = "";
    if (!isArr && it.prev && it.prev.f) {
      const p = it.prev;
      const pSched = fmtTime(p.s);
      const pEst = fmtTime(p.e);
      const pChg = p.e && p.e !== p.s && /^\d{4}$/.test(p.e);
      const pTime = pChg
        ? `<s>${esc(pSched)}</s><span class="chg">${esc(pEst)}</span>`
        : `<strong>${esc(pSched)}</strong>`;
      const todayStr = (liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
      const pDayRaw = p.day ? fmtDayKo(p.day) : todayStr;
      const pDay = pDayRaw ? `${esc(pDayRaw)} ` : "";
      const isPrevOtherDay = !!(pDayRaw && todayStr && pDayRaw !== todayStr);
      const pRoute = p.ap ? `${esc(p.ap)}${p.nm ? " " + esc(p.nm) : ""}` : (p.nm ? esc(p.nm) : "");
      const pLoc = [];
      if (p.g) pLoc.push(`<span class="gate-red">탑승구 ${esc(p.g)}</span>`);
      if (p.st && p.st !== p.g) pLoc.push(`주기장 ${esc(p.st)}`);
      const pFidHtml = isPrevOtherDay
        ? `<span class="live-prev-static" title="전날 운항편이라 오늘 편명으로 이동하지 않아요">${esc(fmtFid4(p.f))}</span><span class="live-prev-lbl prev-day">전날</span>`
        : `<button class="live-prev-btn" type="button" data-jump-fid="${esc(p.f)}" aria-label="${esc(fmtFid4(p.f))} 편명 검색">${esc(fmtFid4(p.f))}</button>`;
      const pGtMin = calcTurnaroundMin(p, it);
      const pGtSched = calcTurnaroundMinSched(p, it);
      prevHtml = `<div class="live-prev">
        <span class="live-prev-lbl">직전 연결편</span>
        ${pFidHtml}
        ${pRoute ? `<span>${pRoute}</span>` : ""}
        <span>${pDay}${pTime} 도착</span>
        ${pLoc.length ? `<span>${pLoc.join(" · ")}</span>` : ""}
        ${groundTimeBadgeHtml(pGtMin, it.sub || "", pGtSched)}
      </div>`;
    } else if (isArr && it.next && it.next.f) {
      const nx = it.next;
      const nSched = fmtTime(nx.s);
      const nEst = fmtTime(nx.e);
      const nChg = nx.e && nx.e !== nx.s && /^\d{4}$/.test(nx.e);
      const nTime = nChg
        ? `<s>${esc(nSched)}</s><span class="chg">${esc(nEst)}</span>`
        : `<strong>${esc(nSched)}</strong>`;
      const todayStr = (liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
      const nDayRaw = nx.day ? fmtDayKo(nx.day) : todayStr;
      const nDay = nDayRaw ? `${esc(nDayRaw)} ` : "";
      const nRoute = nx.ap ? `${esc(nx.ap)}${nx.nm ? " " + esc(nx.nm) : ""}` : (nx.nm ? esc(nx.nm) : "");
      const nLoc = [];
      if (nx.g) nLoc.push(`<span class="gate-red">탑승구 ${esc(nx.g)}</span>`);
      if (nx.st && nx.st !== nx.g) nLoc.push(`주기장 ${esc(nx.st)}`);
      const nGtMin = calcTurnaroundMin(it, nx);
      const nGtSched = calcTurnaroundMinSched(it, nx);
      const nxUrgent = isNextDepUrgentLive(nx);
      prevHtml = `<div class="live-prev" style="border-bottom:2px solid #FFFFFF;padding-bottom:6px;margin-bottom:2px">
        <span class="live-prev-lbl next">다음 연결편</span>
        <span class="live-urgent-tag" data-urgent-tag="next" title="다음 연결 출발편이 90분 이내"${nxUrgent ? "" : " hidden"}>임박</span>
        <button class="live-prev-btn" type="button" data-jump-fid="${esc(nx.f)}" aria-label="${esc(fmtFid4(nx.f))} 편명 검색">${esc(fmtFid4(nx.f))}</button>
        ${nRoute ? `<span>${nRoute}</span>` : ""}
        <span>${nDay}${nTime} 출발</span>
        ${nLoc.length ? `<span>${nLoc.join(" · ")}</span>` : ""}
        ${groundTimeBadgeHtml(nGtMin, it.sub || "", nGtSched)}
      </div>`;
    } else if (isArr) {
      prevHtml = `<div class="live-prev">
        <span class="live-prev-lbl none">연결편 예정없음</span>
        <span class="live-prev-none-txt">다음 연결편 없음</span>
      </div>`;
    }
    const todayLiveStr = (liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
    const itemLiveStr = it.day ? fmtDayKo(it.day) : todayLiveStr;
    const prevDayMd = it._isPrevDay ? fmtDayMd(it.day) : "";
    const prevDayBadge = it._isPrevDay ? `<span class="live-prev-lbl prev-day">${esc(prevDayMd ? `${prevDayMd} 연결편` : "이전 연결편")}</span>` : "";
    const watchPill = (isArr && !it._isPrevDay)
      ? `<button class="live-watch-pill ${isWatchedFid(it.f) ? "watching" : ""}" type="button" data-watch-fid="${esc(it.f)}" aria-label="${esc(it.f)} 도착 알림 ${isWatchedFid(it.f) ? "해제" : "등록"}">${isWatchedFid(it.f) ? (ICO_BELL + " 알림중") : (ICO_BELL_OFF + " 알림")}</button>`
      : "";
    return `<div class="live-row ${getArrCardCls(it.f, isArr, it.ap, "")}${arrBlk ? " " + arrBlk.cls : ""}" data-live-fid="${esc(it.f)}"${arrBlk ? ` data-arr-blink="${arrBlk.kind}" data-arr-blink-until="${arrBlk.until}"` : ""}${arrBlk && arrBlk.kind === "arr" ? ` style="--arr-blink-n:${arrBlk.iter}"` : ""}>
      <div class="live-head">
        <div class="live-left">
          ${dirLabel ? `<span class="live-dir ${dirCls}${badgeFlash ? " " + badgeFlash.cls : ""}"${badgeFlash && badgeFlash.until > 0 ? ` data-arr-flash-until="${badgeFlash.until}"` : ""}>${dirLabel}</span>` : ""}
          <span class="live-fid ${getArrFidCls(it.f, isArr, it.ap, "")}${chgFidHas(it.f) ? " has-chg" : ""}" data-fid-chg="${esc(it.f)}" role="button" tabindex="0" aria-label="${esc(fmtFid4(it.f))} 기종·AC 변경 기록 보기">${esc(fmtFid4(it.f))}${chgDotHtml(it.f)}</span>
          ${isArr ? "" : depChgBadgeHtml(it.f, pvDateKey(0))}
          ${prevDayBadge}
          ${getHagiBadgeHtml(it.f, "", it.ap, "")}
          ${isRemoteStand(it.st || it.g) ? `<span class="badge badge-remote">리모트</span>` : ""}
          ${(() => { const mv = getStandMove(it); return mv ? `<span class="badge badge-move">이동 ${esc(mv.from)}→${esc(mv.to)}</span>` : ""; })()}
          <span class="live-time${isArr ? " arr-time-red" : ""}">${itemLiveStr ? `${esc(itemLiveStr)} ` : ""}${timeHtml}</span>
        </div>
        <div style="display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end">
          ${watchPill}
          ${st ? `<span class="live-status ${stCls}">${esc(st)}</span>` : ""}
          ${getAdsbEstBadgeHtml(it)}
          ${/지연/.test(st) ? getDelayClues(it) : ""}
        </div>
      </div>
      ${acRowHtml}
      <div class="live-details">${parts.join("")}</div>
      ${prevHtml}
    </div>`;
  }).join("") + `</div>`;
}

/* ==== ARRDEP-VIEW-MODE-BLOCK-START ====
   2027-01-02 지시: 출도착 탭 '카드형 보기 ↔ 리스트형 보기' 전환 스위치.
   · 저장: localStorage["ke_arrdep_view_mode"] = "card" | "list" — 값이 없으면 기본 "list"(리스트형, 사용자 추가 지시)
   · 카드형: 기존 renderCard()/pvCardHtml() 출력 100% 그대로.
   · 리스트형: 요약 3줄(.lv-sum — 접힌 상태에서도 핵심 배지 100%) + 누르면 펼쳐지는 상세(.lv-detail = 기존 카드 내용 그대로).
     편명·배지·버튼·링크는 기존 data-* 속성/이벤트를 그대로 재사용한다(data-fid-chg·data-reg-open·data-jump-fid·data-watch-fid ...).
   · 다른 탭(식당·스케쥴·하기·이동·노선·체크·기종·갤리)은 무변경. */
const ARRDEP_VIEW_MODE_LS_KEY = "ke_arrdep_view_mode";
const LV_OPEN_KEYS = Object.create(null);   /* 펼쳐 둔 리스트 항목 key → 1 (2분 자동 갱신·재렌더에도 유지) */
function arrdepViewMode() {
  let v = "";
  try { v = localStorage.getItem(ARRDEP_VIEW_MODE_LS_KEY) || ""; } catch (e) { v = ""; }
  return v === "card" ? "card" : "list";
}
function arrdepIsListMode() {
  return (activeTab === "arr" || activeTab === "dep") && arrdepViewMode() === "list";
}
function arrdepSyncViewSwitchUI() {
  const isDir = (activeTab === "arr" || activeTab === "dep");
  const mode = arrdepViewMode();
  const listOn = isDir && mode === "list";
  const bCard = document.getElementById("viewModeCardBtn");
  const bList = document.getElementById("viewModeListBtn");
  if (bCard) { bCard.classList.toggle("active", mode === "card"); bCard.setAttribute("aria-pressed", mode === "card" ? "true" : "false"); }
  if (bList) { bList.classList.toggle("active", mode === "list"); bList.setAttribute("aria-pressed", mode === "list" ? "true" : "false"); }
  try { if (document.body && document.body.classList) document.body.classList.toggle("view-list", listOn); } catch (e1) {}
  try { if (elList && elList.classList) elList.classList.toggle("view-list", listOn); } catch (e2) {}
}
function setArrDepViewMode(mode) {
  const m = mode === "card" ? "card" : "list";
  try { localStorage.setItem(ARRDEP_VIEW_MODE_LS_KEY, m); } catch (e) {}
  arrdepSyncViewSwitchUI();
  try { render(); } catch (e1) {}
}
function lvIsOpen(key) { return !!(key && LV_OPEN_KEYS[key]); }
function lvToggleOpenEl(el, fromArrTap) {
  if (!el || !el.classList) return false;
  const key = (el.getAttribute && el.getAttribute("data-lv-key")) || "";
  const willOpen = !el.classList.contains("lv-open");
  el.classList.toggle("lv-open", willOpen);
  if (key) { if (willOpen) LV_OPEN_KEYS[key] = 1; else { try { delete LV_OPEN_KEYS[key]; } catch (e0) {} } }
  try {
    const sum = el.querySelector ? el.querySelector(".lv-sum") : null;
    if (sum && sum.setAttribute) sum.setAttribute("aria-expanded", willOpen ? "true" : "false");
    const more = el.querySelector ? el.querySelector(".lv-more-txt") : null;
    if (more) more.textContent = willOpen ? "접기" : "상세";
  } catch (e1) {}
  /* 리스트형에서 펼칠 때도 도착 탭이면 기존 '20초 빤짝' 재현(상세 안 .live-row) */
  if (willOpen && fromArrTap && activeTab === "arr") { try { arrTapBlinkCard(el); } catch (e2) {} }
  return willOpen;
}
function lvStatusClassOf(txt) {
  const s = String(txt || "");
  if (/결항|회항/.test(s)) return "bad";
  if (/지연/.test(s)) return "warn";
  if (/도착|착륙|출발|탑승/.test(s)) return "ok";
  return "";
}
/* 체류 배지 컴팩트형 — '체류 8h54m' (촉박 기준이면 빨강/노랑 + 촉박) */
function lvGroundPill(mins, sub, schedMins) {
  if (mins == null || !isFinite(mins)) return "";
  const total = Math.round(mins);
  const h = Math.floor(total / 60), m = total % 60;
  const txt = h > 0 ? (h + "h" + (m > 0 ? String(m).padStart(2, "0") + "m" : "")) : (m + "m");
  const sev = gtSeverityOf(mins, sub);
  if (!sev) return `<span class="gt-badge lv-gt">체류 ${esc(txt)}</span>`;
  const delayCaused = (schedMins != null && isFinite(schedMins) && schedMins >= gtThresholds(sub).warn);
  const cls = sev === "red" ? " gt-tight" : " gt-watch";
  const tip = "체류 " + formatGroundTime(mins) + (sev === "red" ? " · 촉박" : " · 타이트") + (delayCaused ? " (지연)" : "");
  return `<span class="gt-badge gt-warn${cls}${delayCaused ? " gt-delay" : ""}" title="${esc(tip)}">⚠️ 체류 ${esc(txt)} · 촉박${delayCaused ? " (지연)" : ""}</span>`;
}
/* 리스트형 요약 3줄 (오늘 실시간 편 · 미리보기 예정편 공용). opts: { isPreview, dayKey, open } */
function lvSumHtml(it, r, opts) {
  opts = opts || {};
  const isPrev = !!opts.isPreview;
  const dayKey = opts.dayKey || pvDateKey(0);
  const fid = String(it.f || "");
  const isArr = it.d === "A";
  const st = String(it.r || "");

  /* ── 1줄: 상태 배지(착륙/도착 네온 번쩍임 유지 · 출발 · 지연) + 편명(+주황 점) + AC/기종 변경 + 이동 + 하기 + 왕탑/편탑 + 리모트 + 타이트/촉박 ── */
  let dirLabel = "";
  let dirCls = "";
  if (isArr) {
    if (/도착/.test(st)) dirLabel = "도착";
    else if (/착륙/.test(st)) dirLabel = "착륙";
    dirCls = (dirLabel === "착륙") ? "live-dir-land" : "live-dir-arr";
  } else { dirLabel = "출발"; dirCls = "live-dir-dep"; }
  const badgeFlash = (!isPrev && isArr && activeTab === "arr") ? arrBadgeFlashStateFor(it, dayKey, Date.now()) : null;
  let l1 = "";
  if (dirLabel) l1 += `<span class="live-dir ${dirCls}${badgeFlash ? " " + badgeFlash.cls : ""}"${(badgeFlash && badgeFlash.until > 0) ? ` data-arr-flash-until="${badgeFlash.until}"` : ""}>${dirLabel}</span>`;
  let statusOnL1 = dirLabel;
  if (st && /지연|결항|회항/.test(st) && st !== dirLabel) {
    l1 += `<span class="live-status ${lvStatusClassOf(st)} lv-st-main">${esc(st)}</span>`;
    statusOnL1 = st;
  }
  const fidClsRaw = getArrFidCls(fid, isArr, it.ap, "");
  l1 += `<span class="live-fid lv-fid${fidClsRaw ? " " + fidClsRaw : ""}${chgFidHas(fid) ? " has-chg" : ""}" data-fid-chg="${esc(fid)}" role="button" tabindex="0" aria-label="${esc(fmtFid4(fid))} 기종·AC 변경 기록 보기">${esc(fmtFid4(fid))}${chgDotHtml(fid)}</span>`;
  if (!isArr) l1 += depChgBadgeHtml(fid, dayKey);
  if (!isPrev) {
    const mv = getStandMove(it);
    if (mv) l1 += `<span class="badge badge-move">이동 ${esc(mv.from)}→${esc(mv.to)}</span>`;
  }
  l1 += getHagiBadgeHtml(fid, "", it.ap || "", "");
  l1 += getMealLoadPill(it);
  if (!isPrev && isRemoteStand(it.st || it.g)) l1 += `<span class="badge badge-remote">리모트</span>`;
  if (!isPrev) {
    let gtMins = null;
    if (it.d === "D" && it.prev) gtMins = calcTurnaroundMin(it.prev, it);
    else if (it.d === "A" && it.next) gtMins = calcTurnaroundMin(it, it.next);
    const sev = (gtMins != null) ? gtSeverityOf(gtMins, it.sub) : "";
    if (sev) l1 += `<span class="gt-badge gt-warn ${sev === "red" ? "gt-tight" : "gt-watch"} lv-tight" title="체류 ${esc(formatGroundTime(gtMins))} · ${sev === "red" ? "촉박" : "타이트"}">${sev === "red" ? "촉박" : "타이트"}</span>`;
  }

  /* ── 2줄: 시각(지연 시 취소선/변경시각) + T2 267 + HL8730 · 781 + 노선(SYD→인천 / NRT 도쿄) ── */
  let l2 = "";
  const sTxt = fmtTime(it.s), eTxt = fmtTime(it.e);
  const hasChg = it.e && it.e !== it.s && /^\d{4}$/.test(String(it.e));
  const timeInner = hasChg ? `<s>${esc(sTxt)}</s><span class="chg">${esc(eTxt)}</span>` : esc(sTxt);
  l2 += `<span class="lv-time${isArr ? " arr-time-red" : ""}">${timeInner}</span>`;
  const gateRaw = String(it.g || it.st || "").trim();
  if (it.t || gateRaw) {
    l2 += `<span class="lv-tg">${it.t ? esc(it.t) : ""}${it.t && gateRaw ? " " : ""}${gateRaw ? `<strong class="gate-red">${esc(gateRaw)}</strong>` : ""}</span>`;
  }
  const reg = String(it.reg || "").trim();
  const sub = String(it.sub || "").trim();
  if (reg || sub) {
    let ac = `<span class="lv-ac">`;
    if (reg) ac += `<span class="lv-reg" data-reg-open="${esc(reg)}" role="button" tabindex="0" aria-label="${esc(reg)} 기체 운항 동선 보기">${esc(reg)}</span>`;
    if (reg) ac += czPanBadgeHtml(reg, fid);
    if (reg && sub) ac += `<span class="lv-ac-sep">·</span>`;
    if (sub) ac += `<span class="lv-sub">${esc(sub)}</span>`;
    ac += `</span>`;
    l2 += ac;
  }
  const ap = String(it.ap || (r && r.iata) || "").trim().toUpperCase();
  const nmRaw = String(it.nm || (r && r.dest) || "").trim();
  const city = nmRaw ? nmRaw.split("/")[0].trim() : "";
  if (isArr) {
    if (ap) l2 += `<span class="lv-route">${esc(ap)}→인천</span>`;
  } else if (ap || city) {
    l2 += `<span class="lv-route">${esc((ap + (city ? " " + city : "")).trim())}</span>`;
  }

  /* ── 3줄: 마감예정/탑승중 상태 + 전날 배지 + 직전/다음 연결편 1줄 요약 + 우측 끝 상세 ▾ ── */
  let l3 = "";
  if (st && st !== statusOnL1) {
    const boardCls = /탑승|마감/.test(st) ? " lv-st-board" : "";
    const stCls2 = ("live-status " + lvStatusClassOf(st) + boardCls).replace(/\s+/g, " ").trim();
    l3 += `<span class="${stCls2}">${esc(st)}</span>`;
  }
  let prevDayHtml = "";
  let connHtml = "";
  if (!isPrev) {
    const todayStr = (liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
    if (it._isPrevDay) {
      const md = fmtDayMd(it.day);
      prevDayHtml = `<span class="live-prev-lbl prev-day">${esc(md ? md + " 연결편" : "전날")}</span>`;
    } else if (!isArr && it.prev && it.prev.f) {
      const p = it.prev;
      const pSched = fmtTime(p.s), pEst = fmtTime(p.e);
      const pChg = p.e && p.e !== p.s && /^\d{4}$/.test(String(p.e));
      const pTime = pChg ? `<s>${esc(pSched)}</s><span class="chg">${esc(pEst)}</span>` : esc(pEst || pSched);
      const pDayRaw = p.day ? fmtDayKo(p.day) : todayStr;
      const isOther = !!(pDayRaw && todayStr && pDayRaw !== todayStr);
      if (isOther) prevDayHtml = `<span class="live-prev-lbl prev-day">전날</span>`;
      const pFid = isOther
        ? `<span class="live-prev-static">${esc(fmtFid4(p.f))}</span>`
        : `<button class="live-prev-btn" type="button" data-jump-fid="${esc(p.f)}" aria-label="${esc(fmtFid4(p.f))} 편명 검색">${esc(fmtFid4(p.f))}</button>`;
      const pGt = calcTurnaroundMin(p, it);
      const pGtS = calcTurnaroundMinSched(p, it);
      connHtml = `<span class="lv-conn-lbl">직전</span>${pFid}<span class="lv-conn-time">(${pTime})</span>${lvGroundPill(pGt, it.sub || "", pGtS)}`;
    } else if (isArr && it.next && it.next.f) {
      const nx = it.next;
      const nSched = fmtTime(nx.s), nEst = fmtTime(nx.e);
      const nChg = nx.e && nx.e !== nx.s && /^\d{4}$/.test(String(nx.e));
      const nTime = nChg ? `<s>${esc(nSched)}</s><span class="chg">${esc(nEst)}</span>` : esc(nEst || nSched);
      const nFid = `<button class="live-prev-btn" type="button" data-jump-fid="${esc(nx.f)}" aria-label="${esc(fmtFid4(nx.f))} 편명 검색">${esc(fmtFid4(nx.f))}</button>`;
      const nGt = calcTurnaroundMin(it, nx);
      const nGtS = calcTurnaroundMinSched(it, nx);
      /* 2027-01-02 지시: 다음 연결편 시각 앞에 날짜(1/2) 표시 — 오늘과 다른 날(내일 1/3 등)은 노란색 강조. nx.day 없으면 생략. */
      const nDayMd = nx.day ? fmtDayMd(nx.day) : "";
      const nTodayMd = (liveData && liveData.updated_at) ? fmtDayMd(String(liveData.updated_at).split(" ")[0]) : "";
      const nDayOther = !!(nDayMd && nTodayMd && nDayMd !== nTodayMd);
      const nDayHtml = nDayMd ? `<span class="lv-conn-day${nDayOther ? " lv-conn-day-other" : ""}">${esc(nDayMd)}</span> ` : "";
      connHtml = `<span class="lv-conn-lbl lv-conn-next">다음</span>${nFid}<span class="lv-conn-time">(${nDayHtml}${nTime})</span>${lvGroundPill(nGt, it.sub || "", nGtS)}`;
    } else if (isArr) {
      connHtml = `<span class="live-prev-lbl none">연결편 예정없음</span>`;
    }
  } else if (activeTab === "dep") {
    const dow = dowBadgeHtml(fid, it.d || "D");
    if (dow) l3 += dow;
  }
  const open = !!opts.open;
  const moreHtml = `<span class="lv-more"><span class="lv-more-txt">${open ? "접기" : "상세"}</span><span class="lv-caret" aria-hidden="true">▾</span></span>`;
  return `<div class="lv-sum" data-lv-toggle="1" aria-expanded="${open ? "true" : "false"}" aria-label="${esc(fmtFid4(fid))} 상세 ${open ? "접기" : "펼치기"}">`
    + `<div class="lv-l1">${l1}</div>`
    + `<div class="lv-l2">${l2}</div>`
    + `<div class="lv-l3">${l3}${prevDayHtml}${connHtml}${moreHtml}</div>`
    + `</div>`;
}
/* 실시간 편이 연결되지 않은 노선 카드의 최소 요약 */
function lvNoLiveSumHtml(r, opts) {
  const cardDir = cardRenderDir();
  let dispFlight = (r && r.flight) || "";
  if (cardDir) { try { dispFlight = pickDirFlightLeg(r.flight, r.oldFlight, cardDir).flight; } catch (e0) {} }
  const fid = splitFlightPair(dispFlight).length === 2 ? "" : normFid(dispFlight);
  const isArr = activeTab === "arr";
  const l1 = (isArr ? `<span class="live-dir live-dir-arr">도착</span>` : `<span class="live-dir live-dir-dep">출발</span>`)
    + (fid ? `<span class="live-fid lv-fid">${esc(fmtFid4(fid))}</span>` : "")
    + getHagiBadgeHtml(fid, "", (r && r.iata) || "", (r && r.region) || "");
  const ap = String((r && r.iata) || "").trim().toUpperCase();
  const city = String((r && r.dest) || "").split("/")[0].trim();
  const l2 = `<span class="lv-route">${esc(isArr ? ((ap ? ap + "→" : "") + "인천") : ((ap + (city ? " " + city : "")).trim()))}</span>`;
  const open = !!(opts && opts.open);
  return `<div class="lv-sum" data-lv-toggle="1" aria-expanded="${open ? "true" : "false"}"><div class="lv-l1">${l1}</div><div class="lv-l2">${l2}</div><div class="lv-l3"><span class="lv-more"><span class="lv-more-txt">${open ? "접기" : "상세"}</span><span class="lv-caret" aria-hidden="true">▾</span></span></div></div>`;
}
/* 오늘 출도착 카드 1장 → 리스트형 항목: 요약 3줄 + (숨긴) 기존 카드 본문 그대로 */
function lvTodayRowHtml(r) {
  let full = "";
  try { full = renderCard(r); } catch (e0) { full = ""; }
  if (!full) return "";
  const am = full.match(/^<article([^>]*)>/);
  const origAttrs = am ? am[1] : "";
  const inner = full.replace(/^<article[^>]*>/, "").replace(/<\/article>\s*$/, "");
  const fm = full.match(/class="live-row[^"]*" data-live-fid="([^"]+)"/);
  const fid = fm ? fm[1] : "";
  const it = (fid && liveData && liveData.flights) ? liveData.flights[fid] : null;
  const key = "t:" + pvDateKey(0) + ":" + (fid || (r && r.id) || "");
  const open = lvIsOpen(key);
  let cls = "item lv-item";
  if (it && it.d === "A") { const ac = getArrCardCls(it.f, true, it.ap, ""); if (ac) cls += " " + ac; }
  if (open) cls += " lv-open";
  let extra = origAttrs.replace(/\sclass="[^"]*"/g, "");   /* data-now-times·data-dep-times·data-next-arr 등 그대로 */
  if (it) {
    const arrBlk = (it.d === "A") ? arrBlinkStateFor(it, pvDateKey(0)) : null;
    if (arrBlk) {
      cls += " " + arrBlk.cls;
      extra += ` data-arr-blink="${esc(arrBlk.kind)}" data-arr-blink-until="${arrBlk.until}"`;
      if (arrBlk.kind === "arr") extra += ` style="--arr-blink-n:${arrBlk.iter}"`;
    }
    /* 2027-01-02 지시: 리스트형 요약 카드도 접힌 상태 그대로 화려하게 번쩍임 —
       arrBadgeFlashStateFor() 판정(착륙=도착시까지 무한 / 도착=도착 후 5분)과 arrFlashTick 만료 타이머를 그대로 재사용.
       카드(cls)에 land-flash / arr-flash + data-arr-flash-until 을 붙이고 CSS(.lv-item.land-flash/.arr-flash)가 테두리·배경 쉬머·네온 글로우를 그린다. */
    const cardFlash = (it.d === "A" && activeTab === "arr") ? arrBadgeFlashStateFor(it, pvDateKey(0), Date.now()) : null;
    if (cardFlash) {
      cls += " " + cardFlash.cls;
      if (cardFlash.until > 0) extra += ` data-arr-flash-until="${cardFlash.until}"`;
    }
  }
  const sum = it ? lvSumHtml(it, r, { dayKey: pvDateKey(0), open: open }) : lvNoLiveSumHtml(r, { open: open });
  return `<article class="${cls}"${extra} data-lv-key="${esc(key)}"${fid ? ` data-live-fid="${esc(fid)}"` : ""}>${sum}<div class="lv-detail">${inner}</div></article>`;
}
/* 미리보기(어제·내일) 예정편 1건 → 리스트형 항목 */
function lvPreviewRowHtml(it) {
  if (!it) return "";
  const full = pvCardHtml(it);
  const inner = full.replace(/^<article[^>]*>/, "").replace(/<\/article>\s*$/, "");
  const fid = String(it.f || "");
  const isArr = it.d === "A";
  const key = "p:" + pvSelectedKey() + ":" + fid;
  const open = lvIsOpen(key);
  const sum = lvSumHtml(it, null, { isPreview: true, dayKey: pvSelectedKey(), open: open });
  return `<article class="item pv-item pv-dir-${isArr ? "a" : "d"} lv-item${open ? " lv-open" : ""}" data-live-fid="${esc(fid)}" data-lv-key="${esc(key)}">${sum}<div class="lv-detail">${inner}</div></article>`;
}
function bindArrDepViewModeSwitch() {
  const bCard = document.getElementById("viewModeCardBtn");
  const bList = document.getElementById("viewModeListBtn");
  if (bCard) bCard.addEventListener("click", () => setArrDepViewMode("card"));
  if (bList) bList.addEventListener("click", () => setArrDepViewMode("list"));
}
/* ==== ARRDEP-VIEW-MODE-BLOCK-END ==== */

/* ── 보던 탭·스크롤 위치 기억 (sessionStorage 전용 · 기기/탭마다 따로, localStorage 금지) ──
   자동갱신·배포로 페이지가 리로드돼도 보던 탭과 스크롤 위치를 그대로 되돌린다. */
const KE_TAB_STORE_KEY = "ke_active_tab";
const KE_SCROLL_STORE_KEY = "ke_scroll_y";
const KE_VALID_TABS = ["arr", "dep", "hagi", "move", "route", "watch", "fav", "checklist", "ac", "cafe", "sched"];

function keSessionGet(key) {
  try { return sessionStorage.getItem(key); } catch (e) { return null; }
}
function keSessionSet(key, value) {
  try { sessionStorage.setItem(key, value); } catch (e) {}
}
function keReadSavedTab() {
  const v = keSessionGet(KE_TAB_STORE_KEY);
  return (v && KE_VALID_TABS.indexOf(v) >= 0) ? v : "arr";
}
function keSaveActiveTab(tab) {
  if (KE_VALID_TABS.indexOf(tab) >= 0) keSessionSet(KE_TAB_STORE_KEY, tab);
}
let keScrollSaveTimer = null;
let keRestoringTab = false;
function keSaveScrollNow() {
  let y = 0;
  try { y = Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0)); } catch (e) { y = 0; }
  keSessionSet(KE_SCROLL_STORE_KEY, String(isFinite(y) ? y : 0));
}
function keScheduleScrollSave() {
  if (keScrollSaveTimer) clearTimeout(keScrollSaveTimer);
  keScrollSaveTimer = setTimeout(() => { keScrollSaveTimer = null; keSaveScrollNow(); }, 150);
}
function keResetSavedScroll() {
  if (keScrollSaveTimer) { clearTimeout(keScrollSaveTimer); keScrollSaveTimer = null; }
  keSessionSet(KE_SCROLL_STORE_KEY, "0");
}

let activeTab = keReadSavedTab();
let selectedKind = "ALL";
let selectedRegion = "ALL";
let editingNoteId = null;
let toastTimer = null;

const elQ = document.getElementById("q");
const elClear = document.getElementById("clearBtn");
const elSearchBtn = document.getElementById("searchBtn");
const elList = document.getElementById("resultList");
const elCount = document.getElementById("resultCount");
const elFavCount = document.getElementById("favCount");
const elMemoCount = document.getElementById("memoCount");
const elTabSearch = document.getElementById("tabArr");
const elTabArr = document.getElementById("tabArr");
const elDirSwitch = document.getElementById("dirSwitch");
const elDirSwitchArr = document.getElementById("dirSwitchArr");
const elDirSwitchDep = document.getElementById("dirSwitchDep");
const elTabMemo = document.getElementById("tabMemo");
const elSearchSection = document.getElementById("searchSection");
const elGuideBox = document.getElementById("guideBox");
const elGuideToggle = document.getElementById("guideToggle");
const elToast = document.getElementById("toast");

function isFav(id) {
  try {
    return localStorage.getItem(FAV_PREFIX + id) === "1";
  } catch (e) {
    return false;
  }
}

/* localStorage에 저장된 fav:* 키(접두어 뒤) 목록 — 2026-12-30 전체 해제·개별 삭제용 */
function getFavIdsFromStorage() {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf(FAV_PREFIX) === 0 && localStorage.getItem(k) === "1") out.push(k.slice(FAV_PREFIX.length));
    }
  } catch (e) {}
  return out;
}

/* ───── ⭐ 즐겨찾기 단일 편명(fid) 저장 — 2026-12-30 추가 요청 ─────
   · 새 저장은 왕복 짝편(KE885/886)이 아니라 누른/넣은 딱 그 편명만: localStorage["fav:KE885"] = "1".
   · 예전 구형 키(localStorage["fav:인천-PVG-KE885/886-OZ"] = "1", 노선 id)는 그대로 읽어 호환 유지하고,
     전체 해제·개별 삭제·별 해제로 지워진다. 새로 저장하는 건 항상 단일 편명. */
let favListRendering = false;
let favRenderLegDir = "";
let favRenderEntry = null;
function favIsLegKey(suffix) {
  return /^[A-Z]{2,3}\d{1,4}$/.test(String(suffix || "").trim().toUpperCase());
}

/* 단일 편명 fid → 그 편이 속한 노선과 방향(A 도착 / D 출발). 짝편 노선은 앞=D·뒤=A, 단일 편 노선은 실시간 방향. */
function favLegInfoByFid(fid) {
  const nf = normFid(fid);
  if (!nf) return null;
  let fallback = null;
  const routes = getAllRoutes();
  for (const r of routes) {
    if (!r) continue;
    const legs = splitFlightPair(r.flight);
    if (legs.length === 2) {
      let c = null;
      if (normFid(legs[0]) === nf) c = { route: r, dir: "D" };
      else if (normFid(legs[1]) === nf) c = { route: r, dir: "A" };
      if (c) { if (r.kind === "KE") return c; if (!fallback) fallback = c; }
    } else if (normFid(r.flight) === nf) {
      const inf = favRouteDirInfo(r);
      const d = (inf.A && !inf.D) ? "A" : ((inf.D && !inf.A) ? "D" : "");
      if (d) return { route: r, dir: d };
      if (!fallback) fallback = { route: r, dir: "" };
    }
  }
  return fallback;
}

/* 이 fid가 저장돼 있으면 그 저장 키들(신형 fid 키 + 예전 노선 키 중 이 편을 덮는 것) */
function favKeysForFid(fid) {
  const nf = normFid(fid);
  const out = [];
  if (!nf) return out;
  try {
    if (localStorage.getItem(FAV_PREFIX + nf) === "1") out.push(nf);
  } catch (e) {}
  const suffixes = getFavIdsFromStorage();
  if (!suffixes.length) return out;
  const routes = getAllRoutes();
  for (const suffix of suffixes) {
    if (favIsLegKey(suffix)) continue;
    const r = routes.find(x => x && x.id === suffix);
    if (!r) continue;
    const ls = splitFlightPair(r.flight);
    if (ls.length === 2) {
      if (normFid(ls[0]) === nf || normFid(ls[1]) === nf) out.push(suffix);
    } else if (normFid(r.flight) === nf) out.push(suffix);
  }
  return out;
}
function isFavFid(fid) {
  return favKeysForFid(fid).length > 0;
}

/* 즐겨찾기 목록 항목 — 신형 단일 편명(fid)과 예전 노선 키(legacy)를 모두 해석한다.
   · 신형: { suffix:"KE914", fid:"KE914", dir:"A", route, legacy:false } → 단일 편명 카드
   · 구형: { suffix:"인천-MAD-KE913/914-KE", fid:"", dir:"", route, legacy:true } → 예전처럼 쌍편 카드 */
function getFavEntries() {
  const out = [];
  const routes = getAllRoutes();
  const byId = {};
  const order = {};
  for (let i = 0; i < routes.length; i++) {
    const r = routes[i];
    if (!r || !r.id) continue;
    if (!byId[r.id]) byId[r.id] = r;
    if (order[r.id] === undefined) order[r.id] = i;
  }
  const suffixes = getFavIdsFromStorage();
  for (const suffix of suffixes) {
    if (favIsLegKey(suffix)) {
      const info = favLegInfoByFid(suffix);
      if (!info || !info.route) continue;
      out.push({ suffix, fid: normFid(suffix), dir: info.dir, route: info.route, legacy: false });
    } else {
      const r = byId[suffix];
      if (!r) continue;
      out.push({ suffix, fid: "", dir: "", route: r, legacy: true });
    }
  }
  /* 노선 순서대로 — 같은 노선의 두 다리는 도착(A) 먼저, 출발(D) 나중 */
  out.sort((a, b) => {
    const oa = order[a.route.id] === undefined ? 9999 : order[a.route.id];
    const ob = order[b.route.id] === undefined ? 9999 : order[b.route.id];
    if (oa !== ob) return oa - ob;
    const da = a.legacy ? "" : a.dir, db = b.legacy ? "" : b.dir;
    return da.localeCompare(db) || String(a.suffix).localeCompare(String(b.suffix));
  });
  return out;
}

/* ⭐ 즐겨찾기 개별 삭제(key = fav: 뒤 키: 단일 편명 "KE914" 또는 구형 노선 id) — confirm 없이 즉시 */
function deleteFavByKey(key) {
  if (!key) return;
  let label = "";
  if (favIsLegKey(key)) {
    label = fmtFid4(normFid(key));
  } else {
    const r = getAllRoutes().find(x => x && x.id === key) || null;
    if (r) label = fmtRouteFid4(r.flight);
  }
  try {
    localStorage.removeItem(FAV_PREFIX + key);
  } catch (e) {}
  favChgCacheKey = "";
  showToast(label ? `${label} 삭제했어요` : "즐겨찾기 삭제했어요");
  updateCounts();
  render();
}

function getNote(id) {
  try {
    return localStorage.getItem(NOTE_PREFIX + id) || "";
  } catch (e) {
    return "";
  }
}

function saveNote(id, text) {
  const trimmed = text.trim();
  try {
    if (trimmed) {
      localStorage.setItem(NOTE_PREFIX + id, trimmed);
      showToast("메모 저장했어요");
    } else {
      localStorage.removeItem(NOTE_PREFIX + id);
      showToast("메모 삭제했어요");
    }
  } catch (e) {}
  editingNoteId = null;
  updateCounts();
  render();
}

function deleteNote(id) {
  try {
    localStorage.removeItem(NOTE_PREFIX + id);
    showToast("메모 삭제했어요");
  } catch (e) {}
  editingNoteId = null;
  updateCounts();
  render();
}

function toggleFav(target) {
  if (favIsLegKey(target)) {
    toggleFavFid(target);
    return;
  }
  /* 구형 노선 id(짝편 카드) 토글 — 예전 키 그대로 읽고 지울 때만 쒄다(새 저장은 toggleFavFid) */
  try {
    const key = FAV_PREFIX + target;
    if (localStorage.getItem(key) === "1") {
      localStorage.removeItem(key);
      showToast("즐겨찾기에서 뺐어요");
    } else {
      localStorage.setItem(key, "1");
      showToast("즐겨찾기에 저장했어요");
    }
  } catch (e) {}
  favChgCacheKey = "";
  updateCounts();
  render();
}

/* 단일 편명(fid) 즐겨찾기 토글 — 새로 저장할 땐 fav:<fid> 하나만(짝편 안 따라옴). */
function toggleFavFid(fid) {
  const nf = normFid(fid);
  if (!nf) return;
  const keys = favKeysForFid(nf);
  try {
    if (keys.length) {
      for (const k of keys) localStorage.removeItem(FAV_PREFIX + k);
      showToast("즐겨찾기에서 뺐어요");
    } else {
      localStorage.setItem(FAV_PREFIX + nf, "1");
      showToast("즐겨찾기에 저장했어요");
    }
  } catch (e) {}
  favChgCacheKey = "";
  updateCounts();
  render();
}

function todayKST() {
  const now = new Date(Date.now() + 9 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function cleanupExpiredWatches() {
  const today = todayKST();
  let removed = 0;
  try {
    const toDel = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(WATCH_PREFIX)) {
        if (localStorage.getItem(k) !== today) toDel.push(k);
      } else if (k.startsWith(NOTIFIED_PREFIX)) {
        if (!k.startsWith(NOTIFIED_PREFIX + today + ":")) toDel.push(k);
      }
    }
    for (const k of toDel) {
      localStorage.removeItem(k);
      removed++;
    }
  } catch (e) {}
  return removed;
}

function getWatchedFids() {
  cleanupExpiredWatches();
  const today = todayKST();
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(WATCH_PREFIX) && localStorage.getItem(k) === today) {
        out.push(k.slice(WATCH_PREFIX.length));
      }
    }
  } catch (e) {}
  return out;
}

function isWatchedFid(fid) {
  if (!fid) return false;
  try {
    return localStorage.getItem(WATCH_PREFIX + normFid(fid)) === todayKST();
  } catch (e) {
    return false;
  }
}

function getRouteWatchFids(r) {
  const spec = activeTab === "search" ? parseSpecificFlightQuery(elQ ? elQ.value : "") : null;
  const side = spec ? getSpecificSide(r, spec) : null;
  if (side) return [side.fid];
  const lives = getLiveForRoute(r);
  const arrs = lives.filter(it => it.d === "A").map(it => normFid(it.f));
  if (arrs.length) return arrs;
  if (lives.length) return lives.map(it => normFid(it.f));
  const m = String(r.flight || "").match(/^([A-Z]+)(\d+)(?:\/(\d+))?$/);
  if (!m) return [];
  const res = [normFid(m[1] + m[2])];
  if (m[3]) res.push(normFid(m[1] + m[3]));
  return res;
}

function isRouteWatched(r) {
  const fids = getRouteWatchFids(r);
  return fids.some(f => isWatchedFid(f));
}

function toggleWatchFid(fid) {
  const nf = normFid(fid);
  if (!nf) return;
  cleanupExpiredWatches();
  const today = todayKST();
  try {
    const k = WATCH_PREFIX + nf;
    if (localStorage.getItem(k) === today) {
      localStorage.removeItem(k);
      showToast(`${nf} 관심편 해제`);
    } else {
      localStorage.setItem(k, today);
      showToast(`${nf} 착륙·도착 알림 등록 (자정 초기화)`);
      unlockAudio();
    }
  } catch (e) {}
  updateCounts();
  render();
  checkWatchedFlights();
}

function toggleWatchRoute(id) {
  const r = getAllRoutes().find(x => x.id === id);
  if (!r) return;
  cleanupExpiredWatches();
  const today = todayKST();
  const fids = getRouteWatchFids(r);
  if (!fids.length) return;
  const anyOn = fids.some(f => isWatchedFid(f));
  try {
    if (anyOn) {
      for (const f of fids) localStorage.removeItem(WATCH_PREFIX + f);
      showToast(`${fids.join("·")} 관심편 해제`);
    } else {
      for (const f of fids) localStorage.setItem(WATCH_PREFIX + f, today);
      showToast(`${fids.join("·")} 도착 알림 등록 (자정 초기화)`);
      unlockAudio();
    }
  } catch (e) {}
  updateCounts();
  render();
  checkWatchedFlights();
}

let sharedAudioCtx = null;
function unlockAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
    return sharedAudioCtx;
  } catch (e) {
    return null;
  }
}

const SOUND_TYPE_KEY = "alert_sound_type";
const SOUND_IDS = ["bell", "airport", "siren", "beep", "horn", "phone", "sonar", "ding", "fanfare", "twotone"];
function getAlertSoundType() {
  try {
    const v = localStorage.getItem(SOUND_TYPE_KEY) || "bell";
    return SOUND_IDS.includes(v) ? v : "bell";
  } catch (e) {
    return "bell";
  }
}
function syncSoundPickerUI() {
  const cur = getAlertSoundType();
  let curLbl = "";
  document.querySelectorAll("#soundPicker [data-sound]").forEach(el => {
    const isAct = el.dataset.sound === cur;
    el.classList.toggle("active", isAct);
    if (isAct) curLbl = el.textContent.trim();
  });
  const lblEl = document.getElementById("soundPickerCurLabel");
  if (lblEl) lblEl.textContent = curLbl ? `(${curLbl})` : "";
}
document.getElementById("soundPickerToggle")?.addEventListener("click", () => {
  const pkr = document.getElementById("soundPicker");
  const arr = document.getElementById("soundPickerArrow");
  const btn = document.getElementById("soundPickerToggle");
  if (!pkr) return;
  const isOpen = pkr.style.display === "grid";
  pkr.style.display = isOpen ? "none" : "grid";
  if (arr) arr.textContent = isOpen ? "▼" : "▲";
  if (btn) btn.setAttribute("aria-expanded", String(!isOpen));
});

function playAlertChime(soundOverride) {
  try {
    if (navigator.vibrate) navigator.vibrate([300, 100, 300, 100, 350]);
  } catch (e) {}
  const ctx = unlockAudio();
  if (!ctx) return false;
  const kind = soundOverride || getAlertSoundType();
  try {
    // Loud, clear alert bus: 2.6x makeup boost into a soft-clipping limiter (no volume-pressing compressor)
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(2.6, ctx.currentTime);
    let tailNode;
    if (ctx.createWaveShaper) {
      const shaper = ctx.createWaveShaper();
      const CURVE_N = 2048;
      const curve = new Float32Array(CURVE_N);
      for (let i = 0; i < CURVE_N; i++) {
        const x = (i / (CURVE_N - 1)) * 2 - 1;
        curve[i] = Math.tanh(x * 1.15);
      }
      shaper.curve = curve;
      try { shaper.oversample = "4x"; } catch (e) {}
      masterGain.connect(shaper);
      tailNode = shaper;
    } else if (ctx.createDynamicsCompressor) {
      // Fallback brick-wall limiter after the boost
      const lim = ctx.createDynamicsCompressor();
      lim.threshold.setValueAtTime(-3, ctx.currentTime);
      lim.knee.setValueAtTime(0, ctx.currentTime);
      lim.ratio.setValueAtTime(20, ctx.currentTime);
      lim.attack.setValueAtTime(0.002, ctx.currentTime);
      lim.release.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(lim);
      tailNode = lim;
    } else {
      tailNode = masterGain;
    }
    tailNode.connect(ctx.destination);
    const out = masterGain;
    const start = ctx.currentTime + 0.02;

    if (kind === "airport") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      [0, 1.05].forEach(off => {
        notes.forEach((f, idx) => {
          const t = start + off + idx * 0.24;
          const osc = ctx.createOscillator(), osc2 = ctx.createOscillator(), osc3 = ctx.createOscillator();
          const g = ctx.createGain(), g2 = ctx.createGain(), g3 = ctx.createGain();
          osc.type = "triangle"; osc2.type = "triangle"; osc3.type = "sine";
          osc.frequency.setValueAtTime(f, t); osc2.frequency.setValueAtTime(f * 2, t); osc3.frequency.setValueAtTime(f * 3, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(0.30, t + 0.015);
          g.gain.setValueAtTime(0.30, t + 0.10);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.58);
          g2.gain.setValueAtTime(0.12, t);
          g3.gain.setValueAtTime(0.06, t);
          osc.connect(g); osc2.connect(g2); g2.connect(g); osc3.connect(g3); g3.connect(g); g.connect(out);
          osc.start(t); osc2.start(t); osc3.start(t); osc.stop(t + 0.6); osc2.stop(t + 0.6); osc3.stop(t + 0.6);
        });
      });
    } else if (kind === "siren") {
      [0, 0.55, 1.1].forEach(off => {
        const t = start + off;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(750, t);
        osc.frequency.linearRampToValueAtTime(1650, t + 0.26);
        osc.frequency.linearRampToValueAtTime(750, t + 0.52);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.30, t + 0.02);
        g.gain.setValueAtTime(0.30, t + 0.46);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.54);
        osc.connect(g); g.connect(out);
        osc.start(t); osc.stop(t + 0.55);
      });
    } else if (kind === "beep") {
      [0, 0.2, 0.4, 0.72, 0.92, 1.12].forEach(off => {
        const t = start + off;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1800, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.28, t + 0.01);
        g.gain.setValueAtTime(0.28, t + 0.11);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(g); g.connect(out);
        osc.start(t); osc.stop(t + 0.15);
      });
    } else if (kind === "horn") {
      // Loud dual-detuned stadium/airport airhorn
      [0, 0.45].forEach(off => {
        const t = start + off;
        [233.08, 293.66, 349.23, 466.16].forEach(f => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
          g.gain.setValueAtTime(0.11, t + 0.30);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
          osc.connect(g); g.connect(out);
          osc.start(t); osc.stop(t + 0.38);
        });
      });
    } else if (kind === "phone") {
      // Classic metallic twin-bell phone ring
      [0, 0.62].forEach(burst => {
        for (let i = 0; i < 6; i++) {
          const t = start + burst + i * 0.07;
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(i % 2 === 0 ? 1480 : 1244, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(0.36, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
          osc.connect(g); g.connect(out);
          osc.start(t); osc.stop(t + 0.07);
        }
      });
    } else if (kind === "sonar") {
      // Cockpit / radar triple high ping
      [0, 0.35, 0.70].forEach((off, idx) => {
        const t = start + off;
        const f = 1046.5 + idx * 320;
        const osc = ctx.createOscillator(), osc2 = ctx.createOscillator();
        const g = ctx.createGain(), g2 = ctx.createGain();
        osc.type = "sine"; osc2.type = "triangle";
        osc.frequency.setValueAtTime(f, t); osc2.frequency.setValueAtTime(f * 2, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.32, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        g2.gain.setValueAtTime(0.32, t);
        osc.connect(g); osc2.connect(g2); g2.connect(g); g.connect(out);
        osc.start(t); osc2.start(t); osc.stop(t + 0.38); osc2.stop(t + 0.38);
      });
    } else if (kind === "ding") {
      // Bright hotel desk triple ding
      [0, 0.28, 0.56].forEach(off => {
        const t = start + off;
        [2093, 3136].forEach((f, idx) => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = idx === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.32 : 0.13, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
          osc.connect(g); g.connect(out);
          osc.start(t); osc.stop(t + 0.44);
        });
      });
    } else if (kind === "fanfare") {
      // Bold brass fanfare (C5-C5-G5-C6)
      [[523.25, 0, 0.14], [523.25, 0.17, 0.14], [783.99, 0.34, 0.18], [1046.5, 0.56, 0.55]].forEach(([f, off, dur]) => {
        const t = start + off;
        const osc = ctx.createOscillator(), osc2 = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sawtooth"; osc2.type = "square";
        osc.frequency.setValueAtTime(f, t); osc2.frequency.setValueAtTime(f * 0.5, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.19, t + 0.02);
        g.gain.setValueAtTime(0.19, t + dur * 0.8);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(g); osc2.connect(g); g.connect(out);
        osc.start(t); osc2.start(t); osc.stop(t + dur + 0.02); osc2.stop(t + dur + 0.02);
      });
    } else if (kind === "twotone") {
      // Loud European hi-lo 2-tone siren (삐-뽀-삐-뽀)
      [0, 0.36, 0.72, 1.08].forEach((off, idx) => {
        const t = start + off;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(idx % 2 === 0 ? 960 : 720, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.exponentialRampToValueAtTime(0.30, t + 0.015);
        g.gain.setValueAtTime(0.30, t + 0.32);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        osc.connect(g); g.connect(out);
        osc.start(t); osc.stop(t + 0.36);
      });
    } else {
      const notes = [880, 1174.66, 1567.98, 2093.0];
      [0, 0.55, 1.15].forEach(offset => {
        notes.forEach((freq, idx) => {
          const t = start + offset + idx * 0.095;
          const osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator();
          const gain = ctx.createGain(), g2 = ctx.createGain();
          osc1.type = "triangle"; osc2.type = "square";
          osc1.frequency.setValueAtTime(freq, t); osc2.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.exponentialRampToValueAtTime(0.34, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          g2.gain.setValueAtTime(0.30, t);
          osc1.connect(gain); osc2.connect(g2); g2.connect(gain); gain.connect(out);
          osc1.start(t); osc2.start(t); osc1.stop(t + 0.3); osc2.stop(t + 0.3);
        });
      });
    }
    return true;
  } catch (e) {
    return false;
  }
}

document.getElementById("soundPicker")?.addEventListener("click", e => {
  const b = e.target.closest("[data-sound]");
  if (!b) return;
  const kind = b.dataset.sound;
  try { localStorage.setItem(SOUND_TYPE_KEY, kind); } catch (err) {}
  syncSoundPickerUI();
  playAlertChime(kind);
  showToast(`알림음 변경: ${b.textContent.trim()}`);
});
syncSoundPickerUI();

let alertBannerActive = false;
function showAlertBanner(msg, sub) {
  const b = document.getElementById("alertBanner");
  const m = document.getElementById("alertBannerMsg");
  const s = document.getElementById("alertBannerSub");
  if (!b || !m || !s) return;
  m.textContent = msg;
  s.textContent = sub;
  b.classList.add("show");
  alertBannerActive = true;
}

function hhmmToMin(hhmm) {
  const s = String(hhmm || "").trim();
  if (s.length !== 4 || !/^\d{4}$/.test(s)) return null;
  return parseInt(s.slice(0, 2), 10) * 60 + parseInt(s.slice(2, 4), 10);
}

function fmtHhmm(hhmm) {
  const s = String(hhmm || "").trim();
  return (s.length === 4 && /^\d{4}$/.test(s)) ? `${s.slice(0, 2)}:${s.slice(2, 4)}` : s;
}

function calcDelayMinutes(it) {
  if (!it) return 0;
  const sm = hhmmToMin(it.s);
  const em = hhmmToMin(it.e);
  if (sm == null || em == null) return 0;
  let diff = em - sm;
  if (diff < -720) diff += 1440;
  return (diff > 0 && diff < 720) ? diff : 0;
}

/* 2026-12-31 지시: 스케쥴(ke_sched_fids)에 등록된 편명·오늘 운항 중인 연결 도착편도
   🔔 수동 관심편(watch:편명)과 같은 상태 변화 알림(착륙·도착·지연·결항·회항·출발) 대상으로 자동 포함한다. */
function getSchedAlertFids() {
  const out = [];
  const add = function (f) { const nf = normFid(f || ""); if (nf && out.indexOf(nf) < 0) out.push(nf); };
  let fids = [];
  try { fids = loadSchedFids(); } catch (e) { fids = []; }
  for (let i = 0; i < fids.length; i++) add(fids[i]);
  try {
    if (fids.length && liveData && liveData.flights) {
      /* 오늘 운항 중인 연결 도착편 — 출발편의 prev 포인터가 가리키는 도착편 + 스케쥴 연결쌍의 도착편 */
      for (let i = 0; i < fids.length; i++) {
        const rec = liveData.flights[fids[i]];
        if (rec && rec.prev && rec.prev.f) {
          const pf = normFid(rec.prev.f);
          const pRec = liveData.flights[pf];
          if (pf && pRec && pRec.d === "A") add(pf);
        }
      }
      const model = buildSchedModel(fids);
      for (let i = 0; i < (model.pairs || []).length; i++) {
        const af = normFid(model.pairs[i].arrFid || "");
        if (af && liveData.flights[af] && liveData.flights[af].d === "A") add(af);
      }
    }
  } catch (e2) {}
  return out;
}

/* 2027-01-01 지시(사용자: "스케쥴엔 왜 9로나와?" → "응 등록된편수로만"): 🔔 스케쥴 탭 숫자 배지·알림 등록 문구는
   수동 알림(getWatchedFids) + 스케쥴에 실제로 등록된 편명(loadSchedFids)을 편명 Set으로 합친 목록(중복 제거)만 센다.
   · 알림 감시 대상은 기존대로 getSchedAlertFids()(오늘 운항 중인 미등록 연결 도착편 포함)를 쓰지만,
     카운트에는 그 연결 도착편까지 더해 8+1=9처럼 부풀리지 않고 실제 등록 편수만 보여 준다. 예: 32조 8편 등록 → 스케쥴 8. */
function getAllAlertFids() {
  const out = [];
  const seen = {};
  const add = function (f) { const nf = normFid(f || ""); if (nf && !seen[nf]) { seen[nf] = 1; out.push(nf); } };
  try {
    const w = getWatchedFids();
    for (let i = 0; i < w.length; i++) add(w[i]);
  } catch (e1) {}
  let schedList = [];
  try { schedList = loadSchedFids(); } catch (e2) { schedList = []; }
  for (let i = 0; i < schedList.length; i++) add(schedList[i]);
  return out;
}

/* 2027-01-01 숨은 버그 가드: 새로 스케쥴에 넣은 편명은 다음 검사에서 '첫 관측'으로 조용히 기준값만 저장하게
   오늘의 baseKey를 지운다 — 예전 스케쥴(baseKey만 남음)에서 돌아온 편이 이미 '도착'인데도
   새 전환인 척 거짓 도착 깜빡임을 내는 엣지 케이스 방지. */
function resetNotifiedBaseForFids(fids) {
  try {
    const today = todayKST();
    const arr = fids || [];
    for (let i = 0; i < arr.length; i++) {
      const nf = normFid(arr[i] || "");
      if (!nf) continue;
      localStorage.removeItem(`${NOTIFIED_PREFIX}${today}:${nf}:base`);
    }
  } catch (e) {}
}

/* 2027-01-01 숨은 버그 가드: 이 페이지 세션에서 처음 관측한 편 + 5분 넘게 끊긴 검사는 기준값만 저장하고 조용히 지나간다.
   · 앱을 닫았다 다시 열었을 때(페이지 새로고침 → SCHED_OBS_SEEN 초기화) 이미 '도착' 등으로 바뀌어 있던 편이
     새 전환인 척 거짓 깜빡임·알림을 내는 엣지 케이스 방지(localStorage baseKey 만 남아 있던 경우)
   · 폰 잠금·백그라운드로 5분 넘게 폴링이 끊겼다 돌아온 검사도 같은 이유로 기준값만 저장
   · 정상 2분 폴링(120초)은 5분 미만이라 그대로 실시간 감지 */
const SCHED_OBS_SEEN = Object.create(null);
let schedObsLastAt = 0;
const SCHED_OBS_GAP_MS = 300000;

function checkWatchedFlights() {
  cleanupExpiredWatches();
  try { schedTabGlowRender(); } catch (eGlow0) {}
  if (!liveData || !liveData.flights) return;
  const today = todayKST();
  const nowChk = Date.now();
  const coldGap = !schedObsLastAt || (nowChk - schedObsLastAt > SCHED_OBS_GAP_MS);
  schedObsLastAt = nowChk;
  /* 편명 Set으로 합쳐 1번만 검사 — 🔔 수동 등록 + 🗓️ 스케쥴 등록이 겹쳐도 중복 알림 0 */
  const schedList = getSchedAlertFids();
  const schedSet = {};
  for (let si = 0; si < schedList.length; si++) schedSet[schedList[si]] = 1;
  const watched = getWatchedFids();
  const fidSet = [];
  const seen = {};
  for (let wi = 0; wi < watched.length; wi++) { if (!seen[watched[wi]]) { seen[watched[wi]] = 1; fidSet.push(watched[wi]); } }
  for (let sj = 0; sj < schedList.length; sj++) { if (!seen[schedList[sj]]) { seen[schedList[sj]] = 1; fidSet.push(schedList[sj]); } }
  const hits = [];
  /* 2026-12-31 지시: 스케쥴 등록 도착편(연결 도착편 포함)이 착륙·지연·도착으로 바뀌면 하단 스케쥴 탭(#tabSched) 60초 화려한 깜빡임 */
  const schedGlowHits = [];
  for (const fid of fidSet) {
    const it = liveData.flights[fid];
    if (!it) continue;
    const inSched = !!schedSet[fid];
    const st = String(it.r || "");
    const adLabel = it.d === "A" ? "도착" : "출발";
    const delayMin = calcDelayMinutes(it);
    /* 2026-12-31: 초기 등록·첫 관측(그 편 오늘 첫 검사)은 기준값만 저장하고 조용히 지나간다 */
    const baseKey = `${NOTIFIED_PREFIX}${today}:${fid}:base`;
    let isFirst = false;
    try {
      isFirst = localStorage.getItem(baseKey) !== "1";
      if (isFirst) localStorage.setItem(baseKey, "1");
    } catch (e) {}
    /* 첫 관측 · 이 페이지 세션 첫 관측 · 앱이 5분 넘게 끊겼다 돌아온 검사면 '기준값만 저장' — 거짓 전환 알림·깜빡임 금지 */
    const seenInSession = !!SCHED_OBS_SEEN[fid];
    SCHED_OBS_SEEN[fid] = 1;
    const silent = isFirst || coldGap || !seenInSession;

    // 1) 착륙 / 도착 / 결항 / 회항 / 출발 알림 — 2027-01-01: 방향별로 분리(도착편은 도착·착륙, 출발편은 출발만)
    let stage = "";
    if (/결항/.test(st)) stage = "결항";
    else if (/회항/.test(st)) stage = "회항";
    else if (it.d === "D") { if (/출발/.test(st)) stage = "출발"; }
    else if (/도착/.test(st)) stage = "도착";
    else if (/착륙/.test(st)) stage = "착륙";
    if (stage) {
      const nKey = `${NOTIFIED_PREFIX}${today}:${fid}:${stage}`;
      try {
        if (localStorage.getItem(nKey) !== "1") {
          localStorage.setItem(nKey, "1");
          if (!silent) {
            hits.push({ it, label: stage, detail: "" });
            const gk = schedTabGlowKindFor(it, stage, inSched);
            if (gk) schedGlowHits.push({ kind: gk, label: stage, f: it.f || fid });
          }
        }
      } catch (e) {}
    }

    // 2) 출발 / 도착 지연 알림
    const isDelayed = /지연/.test(st) || delayMin >= 5;
    if (isDelayed) {
      const dTag = it.e || it.s || "delay";
      const dKey = `${NOTIFIED_PREFIX}${today}:${fid}:delay:${dTag}`;
      try {
        if (localStorage.getItem(dKey) !== "1") {
          localStorage.setItem(dKey, "1");
          if (!silent) {
            const timeInfo = (it.s && it.e && it.s !== it.e)
              ? `${fmtHhmm(it.s)} → ${fmtHhmm(it.e)}`
              : fmtHhmm(it.e || it.s);
            hits.push({
              it,
              label: `${adLabel} 지연`,
              detail: delayMin >= 5 ? `${timeInfo} (+${delayMin}분)` : timeInfo
            });
            const gkd = schedTabGlowKindFor(it, `${adLabel} 지연`, inSched);
            if (gkd) schedGlowHits.push({ kind: gkd, label: `${adLabel} 지연`, f: it.f || fid });
          }
        }
      } catch (e) {}
    }

    // 3) 탑승구 / 주기장 변경 알림
    const curG = String(it.g || "").trim();
    const curSt = String(it.st || "").trim();
    if (curG || curSt) {
      const locKey = `${NOTIFIED_PREFIX}${today}:${fid}:lastloc`;
      try {
        const prevRaw = localStorage.getItem(locKey);
        const curVal = `${curG}|${curSt}`;
        if (prevRaw && prevRaw !== curVal && !silent) {
          const [oldG, oldSt] = prevRaw.split("|");
          const chg = [];
          if (oldG && curG && oldG !== curG) chg.push(`탑승구 ${oldG}→${curG}`);
          if (oldSt && curSt && oldSt !== curSt) chg.push(`주기장 ${oldSt}→${curSt}`);
          if (chg.length) {
            hits.push({ it, label: "탑승구·주기장 변경", detail: chg.join(" · ") });
          }
        }
        if (prevRaw !== curVal) localStorage.setItem(locKey, curVal);
      } catch (e) {}
    }

    // 4) 기체변경 (AC넘버 변경) 알림 — 스케쥴 등록편은 schedProcessLiveChanges가 AC변경 배지·알림을 맡으므로 중복 방지로 건너뛴다
    const curReg = String(it.reg || "").trim().toUpperCase();
    if (curReg) {
      const regKey = `${NOTIFIED_PREFIX}${today}:${fid}:lastreg`;
      try {
        const prevReg = localStorage.getItem(regKey) || "";
        if (prevReg && prevReg !== curReg && !silent && !inSched) {
          hits.push({ it, label: "기체변경", detail: `${prevReg} → ${curReg}` });
        }
        if (prevReg !== curReg) localStorage.setItem(regKey, curReg);
      } catch (e) {}
    }
  }
  if (hits.length) {
    const first = hits[0];
    const loc = [first.it.t, first.it.g ? `탑승구 ${first.it.g}` : ""].filter(Boolean).join(" · ");
    const msg = hits.length === 1
      ? `${first.it.f} (${first.it.nm || first.it.ap || ""}) ${first.label}!`
      : `관심편 ${hits.length}건 알림 (${hits.map(h => `${h.it.f} ${h.label}`).join(", ")})`;
    const sub = [first.detail, loc].filter(Boolean).join(" · ") || "인천공항 실시간 상태 확인";
    showAlertBanner(msg, sub);
    playAlertChime();
  }
  /* 2026-12-31 지시: 스케쥴 도착편 착륙·지연·도착 전환 → 하단 스케쥴 탭 60초 깜빡임 시작(지연 > 착륙 > 도착 우선) */
  if (schedGlowHits.length) {
    const gPick = schedGlowHits[schedTabGlowPickIdx(schedGlowHits)];
    try { schedTabGlowStart(gPick.kind, `${gPick.f} ${gPick.label}`); } catch (eGlow1) {}
  }
}

/* ───── 2026-12-31 지시: 스케쥴 착륙·지연·도착 + 2027-01-01 '출발' 전환 시 하단 '스케쥴' 탭(#tabSched) 1분 화려한 깜빡임
   · 대상: ke_sched_fids(스케쥴 등록편) + 오늘 운항 중인 연결 도착편(getSchedAlertFids와 같은 대상).
     도착편(it.d === "A")은 지연·착륙·도착 · 출발편(it.d === "D")은 지연·출발 (절대 도착을 출발에 섞지 않는다).
   · 발동: checkWatchedFlights()의 기존 baseKey/전환 감지(hits)와 같은 순간 — 첫 관측·초기 등록·장시간 끊긴 뒤 첫 검사는 기준값만 저장하고 조용히 지나간다.
   · 지속: 60초(60,000ms) · localStorage["ke_sched_tab_glow"]에 만료 시각(until)을 저장해 새로고침·폴링에도 남은 시간만큼만 유지, 1분 지나면 자동 정지.
   · 상태 색: 착륙=노랑(glow-land) · 도착=초록(glow-arr) · 지연=강렬한 빨강/주황(glow-delay) · 출발=파랑/하늘(glow-dep) + 탭 위 작은 배지(편명+상태: 'RS115 출발').
   · 스케쥴 탭을 이미 보고 있을 때 그 탭을 한 번 더 누르면 깔끔하게 해제. 기존 sched 카드 빤짝임(착륙 무한/도착 3분)은 그대로 둔다. */
const SCHED_TAB_GLOW_KEY = "ke_sched_tab_glow";
const SCHED_TAB_GLOW_MS = 60000;
/* 2027-01-01 지시: 상단 '깜빡임 테스트' 미리보기 — 실제와 같은 schedTabGlowStart를 10초만 · 착륙→도착→지연→출발 순서 */
const SCHED_TAB_GLOW_PREVIEW_MS = 10000;
const SCHED_TAB_GLOW_PREVIEW_ORDER = ["land", "arr", "delay", "dep"];
let schedGlowPreviewStep = 0;
let schedTabGlowTimer = 0;
const SCHED_TAB_GLOW_META = {
  land: { cls: "glow-land", badge: "착륙" },
  arr: { cls: "glow-arr", badge: "도착" },
  delay: { cls: "glow-delay", badge: "지연" },
  dep: { cls: "glow-dep", badge: "출발" }
};
const SCHED_TAB_GLOW_PRIO = { delay: 4, land: 3, arr: 2, dep: 1 };
/* 알림 라벨 → 깜빡임 상태(지연 > 착륙 > 도착 > 출발) — 해당 없으면 "" */
function schedTabGlowKindOfLabel(label) {
  const s = String(label || "");
  if (/지연/.test(s)) return "delay";
  if (/착륙/.test(s)) return "land";
  if (/도착/.test(s)) return "arr";
  if (/출발/.test(s)) return "dep";
  return "";
}
/* 그 편이 깜빡임 대상인지 — 스케쥴 알림 대상(inSched) + 방향에 맞는 상태만:
   도착편(d==="A")은 지연·착륙·도착만(절대 dep 아님) · 출발편(d==="D")은 지연·출발만(절대 arr/land 아님) */
function schedTabGlowKindFor(it, label, inSched) {
  if (!inSched || !it) return "";
  const k = schedTabGlowKindOfLabel(label);
  if (!k) return "";
  if (it.d === "A") return (k === "delay" || k === "land" || k === "arr") ? k : "";
  if (it.d === "D") return (k === "delay" || k === "dep") ? k : "";
  return "";
}
/* 여러 감지가 겹치면 우선순위(지연 > 착륙 > 도착 > 출발)가 가장 높은 항목의 인덱스 */
function schedTabGlowPickIdx(list) {
  let best = 0;
  for (let i = 1; i < (list || []).length; i++) {
    if ((SCHED_TAB_GLOW_PRIO[list[i].kind] || 0) > (SCHED_TAB_GLOW_PRIO[list[best].kind] || 0)) best = i;
  }
  return best;
}
function schedTabGlowState() {
  try {
    const raw = localStorage.getItem(SCHED_TAB_GLOW_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (!o || typeof o.until !== "number" || !SCHED_TAB_GLOW_META[o.kind]) return null;
    return o;
  } catch (e) { return null; }
}
function schedTabGlowStop() {
  if (schedTabGlowTimer) { try { clearTimeout(schedTabGlowTimer); } catch (e) {} schedTabGlowTimer = 0; }
  try { localStorage.removeItem(SCHED_TAB_GLOW_KEY); } catch (e2) {}
  const el = document.getElementById("tabSched");
  if (el) {
    el.classList.remove("tab-glow");
    el.classList.remove("glow-land");
    el.classList.remove("glow-arr");
    el.classList.remove("glow-delay");
    el.classList.remove("glow-dep");
    el.removeAttribute("data-glow-kind");
    el.removeAttribute("title");
  }
  const badge = document.getElementById("schedTabGlowBadge");
  if (badge) badge.textContent = "";
  try { schedGlowToastSync(null, null); } catch (ePrvGl) {}
  try { schedGlowPreviewSyncButton(null); } catch (ePrv0) {}
}
/* 2027-01-01 지시: 탭 위 배지에 어느 편명 때문에 깜빡이는지 — 편명+상태('RS115 출발') · 미리보기는 상태만('출발') */
function schedTabGlowBadgeText(st, meta) {
  if (!st || !meta) return "";
  const label = String(st.label || "").trim();
  if (st.pv || !label) return meta.badge;
  const m = label.match(/^([A-Z]{1,3}\d{1,4}[A-Z]?)\s/);
  return m ? `${m[1]} ${meta.badge}` : meta.badge;
}
/* 2027-01-01 지시: 탭바 바로 위 한 줄 안내('🔔 RS115 출발 · 스케쥴 탭 확인') — 좁은 화면에서도 원인이 바로 보이게 */
function schedGlowToastSync(st, meta) {
  const el = document.getElementById("schedGlowToast");
  if (!el) return;
  if (!st || !meta) {
    el.classList.remove("show");
    el.removeAttribute("data-glow-kind");
    el.textContent = "";
    return;
  }
  const label = String(st.label || "").trim();
  if (st.pv) el.textContent = `깜빡임 미리보기 · ${meta.badge}`;
  else el.textContent = `🔔 ${label || meta.badge} · 스케쥴 탭 확인`;
  el.setAttribute("data-glow-kind", st.kind || "");
  el.classList.add("show");
}
/* 미리보기 중일 때 '깜빡임 테스트' 버튼을 상태색으로 켜짐 표시 */
function schedGlowPreviewSyncButton(st) {
  const btn = document.getElementById("glowTestBtn");
  if (!btn) return;
  const on = !!(st && st.pv);
  btn.classList.toggle("pv-on", on);
  btn.classList.toggle("pv-land", on && st.kind === "land");
  btn.classList.toggle("pv-arr", on && st.kind === "arr");
  btn.classList.toggle("pv-delay", on && st.kind === "delay");
  btn.classList.toggle("pv-dep", on && st.kind === "dep");
  btn.setAttribute("aria-pressed", on ? "true" : "false");
}
/* 남은 시간만큼만 깜빡임 적용 — until이 지났으면 즉시 해제(타이머 재설정) */
function schedTabGlowRender(nowMs) {
  const now = (typeof nowMs === "number") ? nowMs : Date.now();
  const st = schedTabGlowState();
  if (!st) { schedTabGlowStop(); return false; }
  const remain = st.until - now;
  if (remain <= 0) { schedTabGlowStop(); return false; }
  if (schedTabGlowTimer) { try { clearTimeout(schedTabGlowTimer); } catch (e) {} schedTabGlowTimer = 0; }
  schedTabGlowTimer = setTimeout(function () { schedTabGlowTimer = 0; schedTabGlowRender(); }, remain + 30);
  const el = document.getElementById("tabSched");
  const meta = SCHED_TAB_GLOW_META[st.kind];
  if (el) {
    el.classList.add("tab-glow");
    el.classList.toggle("glow-land", st.kind === "land");
    el.classList.toggle("glow-arr", st.kind === "arr");
    el.classList.toggle("glow-delay", st.kind === "delay");
    el.classList.toggle("glow-dep", st.kind === "dep");
    el.setAttribute("data-glow-kind", st.kind);
    el.setAttribute("title", `${st.label || meta.badge} · 스케쥴 탭 확인 (${Math.ceil(remain / 1000)}초)`);
  }
  const badge = document.getElementById("schedTabGlowBadge");
  if (badge) badge.textContent = schedTabGlowBadgeText(st, meta);
  try { schedGlowToastSync(st, meta); } catch (eGTo) {}
  try { schedGlowPreviewSyncButton(st); } catch (ePrv1) {}
  return true;
}
/* 착륙/도착/지연/출발 전환 감지 시 호출 — 지금부터 60초. 진행 중 새 전환이 오면 새 상태로 다시 60초
   · 4번째 인자 durationMs(선택)로 길이를 바꿀 수 있다(미리보기 10초) · 5번째 isPreview는 미리보기 표시용 */
function schedTabGlowStart(kind, label, nowMs, durationMs, isPreview) {
  if (!SCHED_TAB_GLOW_META[kind]) return false;
  const now = (typeof nowMs === "number") ? nowMs : Date.now();
  const dur = (typeof durationMs === "number" && durationMs > 0) ? durationMs : SCHED_TAB_GLOW_MS;
  const obj = { until: now + dur, kind: kind, label: label || "", at: now };
  if (isPreview) obj.pv = 1;
  try { localStorage.setItem(SCHED_TAB_GLOW_KEY, JSON.stringify(obj)); } catch (e) {}
  schedTabGlowRender(now);
  return true;
}
/* 새로고침·첫 로드 때 남은 시간만큼 이어서 깜빡임 */
function schedTabGlowResume(nowMs) { return schedTabGlowRender(nowMs); }
try { schedTabGlowResume(); } catch (eGlowInit) {}
document.addEventListener("visibilitychange", function () {
  if (!document.visibilityState || document.visibilityState === "visible") {
    try { schedTabGlowRender(); } catch (eGlowVis) {}
  }
});

function updateCounts() {
  const favN = getFavEntries().length;
  let memoN = 0;
  for (const r of ROUTES) {
    if (getNote(r.id)) memoN++;
  }
  if (elFavCount) elFavCount.textContent = String(favN);
  if (elMemoCount) elMemoCount.textContent = String(memoN);

  const wFids = getWatchedFids();
  /* 2026-12-31 지시: 🔔 스케쥴 탭 숫자 배지 · '알림 등록 N건' 문구 = 수동 알림 + 스케쥴에 실제 등록된 편명 합집합(중복 제거)
     2027-01-01 지시: 미등록 연결 도착편(getSchedAlertFids)은 카운트에 넣지 않는다 — 등록된 편수로만 표시 */
  let alertN = wFids.length;
  try { alertN = getAllAlertFids().length; } catch (eAll) { alertN = wFids.length; }
  updateFilterOptionLabels();
  const wtCnt = document.getElementById("watchTabCount");
  if (wtCnt) wtCnt.textContent = String(alertN);
  const wbTxt = document.getElementById("watchBarText");
  if (wbTxt) {
    wbTxt.innerHTML = alertN
      ? `<span class="watch-bar-jump" style="cursor:pointer">알림 등록 <strong>${alertN}</strong>건 모아보기 ›</span>`
      : `<span class="watch-bar-jump" style="cursor:pointer">알림 등록 <strong>0</strong>건 · 탭해서 바로 등록</span>`;
  }
  const elClearAll = document.getElementById("watchClearAllBtn");
  if (elClearAll) elClearAll.style.display = wFids.length ? "" : "none";
  const elFavClearAll = document.getElementById("favClearAllBtn");
  if (elFavClearAll) elFavClearAll.style.display = getFavEntries().length ? "" : "none";
  if (typeof chgUpdateBadge === "function") chgUpdateBadge();
  if (typeof issueUpdateBadge === "function") issueUpdateBadge();
  if (typeof updateFavChangeDots === "function") updateFavChangeDots();
  if (activeTab === "sched") {
    renderWatchTab();
  }
}

function resolveWatchFidInput(raw) {
  const s = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!s) return "";
  const mFull = s.match(/^([A-Z]{2})0*(\d+)$/);
  if (mFull) return mFull[1] + mFull[2];
  const mNum = s.match(/^0*(\d+)$/);
  if (mNum) {
    const num = mNum[1];
    if (liveData && liveData.flights) {
      for (const k of Object.keys(liveData.flights)) {
        if (k.match(/^[A-Z]+0*(\d+)$/) && RegExp.$1 === num) return k;
      }
    }
    return "KE" + num;
  }
  return s;
}

/* ───── ⭐ 즐겨찾기·관심편 정렬 (시간순 · 도착시간순 · 출발시간순 · 편명순) — 2026-12-30 ─────
   · 선택값은 localStorage["ke_fav_sort"] · localStorage["ke_watch_sort"]에 저장(재접속 유지, 기본 "time").
   · 시간 키: 변경 e(4자리) 우선, 없으면 예정 s, 실시간 데이터·시각이 없는 편은 Infinity(맨 뒤).
   · 도착시간순: 도착(d==="A") 우선 + 시간 오름차순 → 그다음 나머지. 출발시간순: 출발(d==="D") 우선 → 그다음 나머지.
   · 편명순: 항공사 알파벳 + 숫자 자연 정렬(KE602 < KE770 < KE885 < KE913 < KE914 < KE2021 < RS96 < RS297). */
const FAV_SORT_STORE_KEY = "ke_fav_sort";
const WATCH_SORT_STORE_KEY = "ke_watch_sort";
function normSortMode(v) {
  return (v === "time" || v === "arr" || v === "dep" || v === "fid") ? v : "time";
}
let favSortMode = "time";
let watchSortMode = "time";
try { favSortMode = normSortMode(localStorage.getItem(FAV_SORT_STORE_KEY)); } catch (e0) {}
try { watchSortMode = normSortMode(localStorage.getItem(WATCH_SORT_STORE_KEY)); } catch (e0) {}

/* live 항목의 정렬 시각(분) — 변경 e 우선, 없으면 예정 s, 없으면 Infinity */
function flightSortMinutes(live) {
  if (!live) return Infinity;
  const raw = (live.e && /^\d{4}$/.test(live.e)) ? live.e : ((live.s && /^\d{4}$/.test(live.s)) ? live.s : "");
  if (!raw) return Infinity;
  return Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
}
function fidNaturalParts(fid) {
  const s = String(fid || "").trim().toUpperCase().replace(/\s+/g, "");
  const m = s.match(/^([A-Z]+)0*(\d+)(.*)$/);
  if (!m) return { pfx: s, num: Number.MAX_SAFE_INTEGER, rest: "" };
  return { pfx: m[1], num: parseInt(m[2], 10), rest: m[3] || "" };
}
function cmpFidNatural(a, b) {
  const pa = fidNaturalParts(a), pb = fidNaturalParts(b);
  if (pa.pfx !== pb.pfx) return pa.pfx < pb.pfx ? -1 : 1;
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.rest !== pb.rest) return pa.rest < pb.rest ? -1 : 1;
  return 0;
}
/* 단일 편명 fid 정렬 정보 — 실시간 d 없으면 노선의 방향(favLegInfoByFid)으로 보완, 시각 없으면 Infinity */
function fidSortInfo(fid) {
  const nf = normFid(fid);
  const lv = (liveData && liveData.flights && nf) ? liveData.flights[nf] : null;
  let dir = (lv && (lv.d === "A" || lv.d === "D")) ? lv.d : "";
  if (!dir) {
    const leg = (typeof favLegInfoByFid === "function") ? favLegInfoByFid(nf) : null;
    if (leg && (leg.dir === "A" || leg.dir === "D")) dir = leg.dir;
  }
  const t = flightSortMinutes(lv);
  return { fid: nf, t: t, dir: dir, hasA: dir === "A", hasD: dir === "D",
    tA: dir === "A" ? t : Infinity, tD: dir === "D" ? t : Infinity };
}
function watchRowSortInfo(row) {
  return fidSortInfo(row && row.fid);
}
/* 즐겨찾기 항목 정렬 정보 — 단일 편명(fid)과 구형 노선 키(legacy) 모두 */
function favEntrySortInfo(e) {
  if (!e) return { fid: "", t: Infinity, dir: "", hasA: false, hasD: false, tA: Infinity, tD: Infinity };
  if (!e.legacy) return fidSortInfo(e.fid);
  const r = e.route;
  const lives = getLiveForRoute(r);
  const inf = favRouteDirInfo(r);
  let t = Infinity, tA = Infinity, tD = Infinity;
  for (const lv of lives) {
    const lt = flightSortMinutes(lv);
    if (lt < t) t = lt;
    if (lv.d === "A" && lt < tA) tA = lt;
    if (lv.d === "D" && lt < tD) tD = lt;
  }
  const legs = splitFlightPair(r && r.flight);
  const fid = normFid((legs.length ? legs[0] : (r && r.flight)) || "");
  const dir = (inf.A && !inf.D) ? "A" : ((inf.D && !inf.A) ? "D" : "");
  return { fid: fid, t: t, dir: dir, hasA: !!inf.A, hasD: !!inf.D,
    tA: inf.A ? tA : Infinity, tD: inf.D ? tD : Infinity };
}
/* mode: "time" | "arr" | "dep" | "fid" — rows를 정렬한 새 배열 반환(원본 유지) */
function sortFavWatchRows(rows, mode, infoFn) {
  const m = normSortMode(mode);
  const dec = (rows || []).map((row, i) => ({ row: row, i: i, info: infoFn(row) }));
  dec.sort((a, b) => {
    const ia = a.info, ib = b.info;
    if (m === "fid") return cmpFidNatural(ia.fid, ib.fid) || (a.i - b.i);
    if (m === "arr" || m === "dep") {
      const dk = m === "arr" ? "A" : "D";
      const tk = m === "arr" ? "tA" : "tD";
      const ga = (ia.dir === dk || ia["has" + dk]) ? 0 : 1;
      const gb = (ib.dir === dk || ib["has" + dk]) ? 0 : 1;
      if (ga !== gb) return ga - gb;
      const ta = ga === 0 ? ia[tk] : ia.t;
      const tb = gb === 0 ? ib[tk] : ib.t;
      if (ta < tb) return -1;
      if (ta > tb) return 1;
      return cmpFidNatural(ia.fid, ib.fid) || (a.i - b.i);
    }
    if (ia.t < ib.t) return -1;
    if (ia.t > ib.t) return 1;
    return cmpFidNatural(ia.fid, ib.fid) || (a.i - b.i);
  });
  return dec.map(x => x.row);
}
function syncFavSortUI() {
  const sel = document.getElementById("favSortSelect");
  if (!sel) return;
  if (sel.value !== favSortMode) sel.value = favSortMode;
  sel.classList.toggle("active", favSortMode !== "time");
}
function syncWatchSortUI() {
  const sel = document.getElementById("watchSortSelect");
  if (!sel) return;
  if (sel.value !== watchSortMode) sel.value = watchSortMode;
  sel.classList.toggle("active", watchSortMode !== "time");
}
function setFavSortMode(mode) {
  favSortMode = normSortMode(mode);
  try { localStorage.setItem(FAV_SORT_STORE_KEY, favSortMode); } catch (e) {}
  syncFavSortUI();
  renderFavSection();
}
function setWatchSortMode(mode) {
  watchSortMode = normSortMode(mode);
  try { localStorage.setItem(WATCH_SORT_STORE_KEY, watchSortMode); } catch (e) {}
  syncWatchSortUI();
  renderWatchTab();
}
(function bindFavWatchSortSelects() {
  const fs = document.getElementById("favSortSelect");
  if (fs) fs.addEventListener("change", e => setFavSortMode(e && e.target ? e.target.value : "time"));
  const ws = document.getElementById("watchSortSelect");
  if (ws) ws.addEventListener("change", e => setWatchSortMode(e && e.target ? e.target.value : "time"));
})();

function renderWatchTab() {
  const elWL = document.getElementById("watchList");
  const elWC = document.getElementById("watchListCount");
  if (!elWL || !elWC) return;
  syncWatchSortUI();
  const fids = getWatchedFids();
  elWC.innerHTML = `등록된 알림 <strong>${fids.length}</strong>건`;
  if (!fids.length) {
    let schedAlertN = 0;
    /* 2027-01-01 지시: 여기도 스케쥴에 실제로 등록된 편수(loadSchedFids)만 센다 — 미등록 연결 도착편까지 더하지 않는다 */
    try { schedAlertN = loadSchedFids().length; } catch (eSA) {}
    elWL.innerHTML = `<div class="empty"><strong>등록된 알림 편명이 없어요</strong>`
      + (schedAlertN
        ? `스케쥴에 등록된 <b>${schedAlertN}</b>편이 자동 알림 대상이에요.<br>여기에 직접 알림을 추가하려면 위 입력창에 편명을 넣어 보세요.`
        : `위 입력창에 편명(예: KE718)을 넣거나<br>편명 조회 카드의 🔕 버튼을 눌러 등록해 보세요.`)
      + `</div>`;
    return;
  }
  const rows = sortFavWatchRows(fids.map(fid => {
    const live = liveData && liveData.flights ? liveData.flights[fid] : null;
    return { fid, live };
  }), watchSortMode, watchRowSortInfo);

  elWL.innerHTML = rows.map(({ fid, live }) => {
    if (!live) {
      return `<article class="item watch-card-item ${getArrCardCls(fid, true, "", "")}">
        <div class="watch-card-head">
          <div class="watch-card-title">
            <span class="watch-card-fid ${getArrFidCls(fid, true, "", "")}">${esc(fmtFid4(fid))}</span>
            <span class="watch-card-route">오늘 인천 실시간 정보 대기 중</span>
          </div>
          <div class="watch-card-actions">
            ${copyBtnHtml(fmtFid4(fid), "copy-btn-sm")}
            <button class="watch-del-btn" type="button" data-unwatch-fid="${esc(fid)}">해제</button>
          </div>
        </div>
      </article>`;
    }
    const isArrWatch = live.d === "A";
    const placeTxt = [live.nm, live.ap].filter(Boolean).join(" ");
    const routeTxt = placeTxt
      ? (isArrWatch ? `${placeTxt} ✈ 인천` : `인천 ✈ ${placeTxt}`)
      : (isArrWatch ? "인천 도착" : "인천 출발");
    /* 실시간 알림 카드도 출발 90분 이하 편·그 연결 도착편이면 같은 빨간 깜빡이(오늘 기준) */
    const wUrgent = isArrWatch ? isNextDepUrgentLive(live.next) : isDepUrgentLive(live);
    const wDepTimes = (!isArrWatch && !/출발|결항|회항/.test(String(live.r || "")))
      ? [((live.e && /^\d{4}$/.test(live.e)) ? live.e : ((live.s && /^\d{4}$/.test(live.s)) ? live.s : ""))].filter(t => /^\d{4}$/.test(t))
      : [];
    const wNextArr = (isArrWatch && isNextDepToday(live.next)) ? ` data-next-arr="${esc(normFid(fid))}"` : "";
    return `<article class="item watch-card-item${wUrgent ? " card-dep-urgent" : ""}"${wDepTimes.length ? ` data-dep-times="${wDepTimes.join(",")}"` : ""}${wNextArr}>
      <div class="watch-card-head">
        <div class="watch-card-title">
          <span class="watch-card-fid">${esc(fmtFid4(fid))}</span>
          <span class="watch-card-route">${esc(routeTxt)}</span>
        </div>
        <div class="watch-card-actions">
          ${copyBtnHtml(buildCopyLine(live), "copy-btn-sm")}
          <button class="watch-del-btn" type="button" data-unwatch-fid="${esc(fid)}">해제</button>
        </div>
      </div>
      ${renderLiveBlock([live])}
    </article>`;
  }).join("");
}

/* ───── ⭐ 즐겨찾기 방향 필터 (전체 · 도착 · 출발) — 2026-12-30 ─────
   · favDirFilter("ALL" | "A" | "D")는 localStorage["ke_fav_dir"]에 저장(재접속 유지, 기본 전체).
   · 왕복 두 다리 노선(KE913/914)은 도착 모드에서 도착 다리 KE914, 출발 모드에서 출발 다리 KE913 단일 편명으로 표시.
   · 단일 방향 노선(RS96 도착 전용 · RS297 출발 전용, liveData에서 만든 외항사 노선)은 그 방향 모드에만 표시.
   · 별 해제(data-fav=r.id)는 어느 모드에서든 왕복 노선 id 그대로 동작한다. */
const FAV_DIR_STORE_KEY = "ke_fav_dir";
let favDirFilter = "ALL";
try {
  const v0 = localStorage.getItem(FAV_DIR_STORE_KEY);
  if (v0 === "ALL" || v0 === "A" || v0 === "D") favDirFilter = v0;
} catch (e0) {}

/* 노선이 가진 방향(도착 A / 출발 D) — 왕복 두 다리 노선은 둘 다, 단일 편명 노선은 그 편의 d 방향만. 알 수 없으면 둘 다. */
function favRouteDirInfo(r) {
  if (!r) return { A: false, D: false };
  const legs = splitFlightPair(r.flight);
  if (legs.length === 2) return { A: true, D: true };
  const dirs = {};
  if (Array.isArray(r._live)) {
    for (const it of r._live) { if (it && (it.d === "A" || it.d === "D")) dirs[it.d] = 1; }
  }
  if (!dirs.A && !dirs.D) {
    const nf = normFid(r.flight);
    const lv = (liveData && liveData.flights && nf) ? liveData.flights[nf] : null;
    if (lv && (lv.d === "A" || lv.d === "D")) dirs[lv.d] = 1;
  }
  if (!dirs.A && !dirs.D) {
    const st = (typeof keWeekInfo === "function") ? keWeekInfo(r.flight) : null;
    if (st && (st.dir === "A" || st.dir === "D")) dirs[st.dir] = 1;
  }
  if (!dirs.A && !dirs.D) return { A: true, D: true };
  return { A: !!dirs.A, D: !!dirs.D };
}
function favRouteMatchesDir(r, dir) {
  if (dir !== "A" && dir !== "D") return true;
  const inf = favRouteDirInfo(r);
  return dir === "A" ? !!inf.A : !!inf.D;
}
/* renderCard가 쓸 방향 모드 — 즐겨찾기 단일 편명 카드는 그 편 방향(favRenderLegDir),
   그 밖에 출도착 탭은 각자 방향, 알림·별의 예전 노예 카드는 필터가 도착/출발일 때만 */
function cardRenderDir() {
  if (favRenderLegDir) return favRenderLegDir;
  if (activeTab === "arr") return "A";
  if (activeTab === "dep") return "D";
  if ((activeTab === "watch" || activeTab === "fav") && (favDirFilter === "A" || favDirFilter === "D")) return favDirFilter;
  return "";
}
function syncFavDirSwitchUI() {
  const pairs = [["favDirAll", "ALL"], ["favDirArr", "A"], ["favDirDep", "D"]];
  for (const p of pairs) {
    const b = document.getElementById(p[0]);
    if (!b) continue;
    const on = favDirFilter === p[1];
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  }
}
function setFavDirFilter(dir) {
  if (dir !== "A" && dir !== "D") dir = "ALL";
  favDirFilter = dir;
  try { localStorage.setItem(FAV_DIR_STORE_KEY, dir); } catch (e) {}
  syncFavDirSwitchUI();
  renderFavSection();
}
function renderFavSection() {
  const elFL = document.getElementById("favList");
  if (!elFL) return;
  /* 2026-12-30: 즐겨찾기는 단일 편명(fid) 단위 — 구형 노선 키(legacy)는 예전처럼 통째로 1건 */
  const allRows = getFavEntries();
  const cnt = document.getElementById("favCount");
  if (cnt) cnt.textContent = String(allRows.length);
  let nArr = 0, nDep = 0;
  for (const e of allRows) {
    if (e.legacy) {
      const inf = favRouteDirInfo(e.route);
      if (inf.A) nArr++;
      if (inf.D) nDep++;
    } else if (e.dir === "A") nArr++;
    else if (e.dir === "D") nDep++;
  }
  const cAll = document.getElementById("favDirCntAll");
  if (cAll) cAll.textContent = String(allRows.length);
  const cArr = document.getElementById("favDirCntArr");
  if (cArr) cArr.textContent = String(nArr);
  const cDep = document.getElementById("favDirCntDep");
  if (cDep) cDep.textContent = String(nDep);
  syncFavDirSwitchUI();
  syncFavSortUI();
  const elFavClearAll = document.getElementById("favClearAllBtn");
  if (elFavClearAll) elFavClearAll.style.display = allRows.length ? "" : "none";
  if (!allRows.length) {
    elFL.innerHTML = `<div class="empty"><strong>저장된 즐겨찾기가 없어요</strong>편명 조회 카드의 ⭐ 별 버튼을 누르면 여기에 모여요.<br><span class="key-note-yellow">즐겨찾기는 자정에 지워지지 않고 계속 보관돼요.</span></div>`;
    return;
  }
  const dir = (favDirFilter === "A" || favDirFilter === "D") ? favDirFilter : "ALL";
  const rows = sortFavWatchRows(dir === "ALL" ? allRows : allRows.filter(e => e.legacy ? favRouteMatchesDir(e.route, dir) : e.dir === dir), favSortMode, favEntrySortInfo);
  if (!rows.length) {
    const dTxt = dir === "A" ? "도착" : "출발";
    elFL.innerHTML = `<div class="empty"><strong>${dTxt} 방향 즐겨찾기가 없어요</strong>저장된 즐겨찾기 중 ${dTxt} 운항이 있는 편이 없어요.<br>다른 방향을 보거나 위의 <b>전체</b>를 눌러 보세요.</div>`;
    return;
  }
  elFL.innerHTML = "";
  favListRendering = true;
  try {
    elFL.innerHTML = rows.map(e => {
      favRenderEntry = e;
      favRenderLegDir = e.legacy ? "" : e.dir;
      try { return renderCard(e.route); }
      finally { favRenderLegDir = ""; favRenderEntry = null; }
    }).join("");
  } finally {
    favListRendering = false;
  }
}
(function bindFavDirSwitch() {
  const bAll = document.getElementById("favDirAll");
  if (bAll) bAll.addEventListener("click", () => setFavDirFilter("ALL"));
  const bArr = document.getElementById("favDirArr");
  if (bArr) bArr.addEventListener("click", () => setFavDirFilter("A"));
  const bDep = document.getElementById("favDirDep");
  if (bDep) bDep.addEventListener("click", () => setFavDirFilter("D"));
})();

function showToast(msg) {
  elToast.textContent = msg;
  elToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elToast.classList.remove("show"), 1600);
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function matchQuery(r, raw) {
  if (!raw) return true;
  const tokens = raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;

  const liveRegs = getLiveForRoute(r).map(x => (x.reg || "") + " " + (x.sub || "")).join(" ");
  const hay = [
    r.flight,
    r.oldFlight,
    r.airlineName || "대한항공",
    r.origin,
    r.dest,
    r.iata,
    r.region,
    r.section,
    r.note,
    liveRegs,
    getNote(r.id)
  ].join(" ").toLowerCase();

  const hayCompact = hay.replace(/[\s/()-]/g, "");

  return tokens.every(tok => {
    const compact = tok.replace(/[\s/()-]/g, "");
    if (hay.includes(tok) || hayCompact.includes(compact)) return true;
    // Smart flight number matching (e.g. KE15 -> KE015, 202 -> OZ202)
    const mPrefix = compact.match(/^(ke|oz|cz|am|bx|rs)?0*(\d+)$/);
    if (mPrefix) {
      const pfx = mPrefix[1];
      const num = mPrefix[2];
      if (pfx === "oz") {
        const ozLow = r.oldFlight.toLowerCase();
        return !!ozLow && (ozLow.includes("oz" + num) || ozLow.includes("oz0" + num) || r.nums.includes(num));
      }
      if (pfx) {
        const flLow = r.flight.toLowerCase();
        return flLow.startsWith(pfx) && (flLow.includes(pfx + num) || flLow.includes(pfx + "0" + num) || flLow.includes(pfx + "00" + num) || r.nums.includes(num));
      }
      return r.nums.includes(num);
    }
    return false;
  });
}

let arrOnly1h = false;
let delayedOnly = false;
let tightOnly = false;
function isArrWithin1h(it) {
  if (!it || it.d !== "A") return false;
  if (/결항|회항/.test(it.r || "")) return false;
  const raw = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s && /^\d{4}$/.test(it.s) ? it.s : "");
  if (!raw) return false;
  const arrMin = Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
  const diff = diffMinWrap(arrMin, nowKSTMinutes());
  return diff >= -15 && diff <= 60;
}
function isDelayedInDir(lv, dir) {
  return !!lv && lv.d === dir && isDelayedLive(lv);
}
/* ⚠️ 촉박 연결편 — 출발편은 직전 도착편과(prev), 도착편은 다음 출발편과(next)의 체류가
   기종 체급 기준(광동체 <100·빨강 <75 / 협동체 <75·빨강 <55) 미만인 편 */
function isTightTurnLive(it) {
  if (!it || it._isPrevDay) return false;
  if (it.d === "D") {
    if (!it.prev) return false;
    return gtSeverityOf(calcTurnaroundMin(it.prev, it), it.sub) !== "";
  }
  if (it.d === "A") {
    if (!it.next) return false;
    return gtSeverityOf(calcTurnaroundMin(it, it.next), it.sub) !== "";
  }
  return false;
}
function dirLiveCounts() {
  let arr = 0, dep = 0;
  if (liveData && liveData.flights) {
    for (const k in liveData.flights) {
      const it = liveData.flights[k];
      if (!it) continue;
      if (it.d === "A") arr++;
      else if (it.d === "D") dep++;
    }
  }
  const a = (liveData && typeof liveData.arr_count === "number") ? liveData.arr_count : arr;
  const d = (liveData && typeof liveData.dep_count === "number") ? liveData.dep_count : dep;
  return { arr: a, dep: d };
}
function syncDirSwitchUI() {
  const isArr = activeTab === "arr";
  const isDep = activeTab === "dep";
  if (elDirSwitchArr) {
    elDirSwitchArr.classList.toggle("active", isArr);
    elDirSwitchArr.setAttribute("aria-selected", String(isArr));
  }
  if (elDirSwitchDep) {
    elDirSwitchDep.classList.toggle("active", isDep);
    elDirSwitchDep.setAttribute("aria-selected", String(isDep));
  }
  const dirKey = isDep ? "dep" : "arr";
  if (elDirSwitch) elDirSwitch.dataset.dir = dirKey;
  const elSearchSection = document.getElementById("searchSection");
  if (elSearchSection) elSearchSection.dataset.dir = dirKey;
  const cntArr = document.getElementById("dirCountArr");
  const cntDep = document.getElementById("dirCountDep");
  const hasLive = !!(liveData && liveData.flights);
  const counts = dirLiveCounts();
  if (cntArr) cntArr.textContent = hasLive ? `(${counts.arr})` : "";
  if (cntDep) cntDep.textContent = hasLive ? `(${counts.dep})` : "";
}
function syncArr1hUI() {
  syncDirSwitchUI();
  /* 2027-01-02 지시: '1시간 내 도착'·'촉박 연결편만' 모아보기 제거 → 남는 '지연편만 모아보기' 한 칸을 예전 촉박 칸처럼 꽉 차게 */
  const bar = document.getElementById("delayBar");
  const dBtn = document.getElementById("delayedOnlyBtn");
  const dCntEl = document.getElementById("delayedCount");
  const dirTab = activeTab === "arr" || activeTab === "dep";
  if (bar) bar.style.display = dirTab ? "flex" : "none";
  if (!dBtn) return;
  const map = (liveData && liveData.flights) || {};
  if (dCntEl) {
    const wantDir = activeTab === "dep" ? "D" : "A";
    let cnt = 0;
    for (const k in map) { if (isDelayedInDir(map[k], wantDir)) cnt++; }
    dCntEl.textContent = `(${cnt}편)`;
  }
  dBtn.style.display = dirTab ? "" : "none";
  if (delayedOnly) {
    dBtn.style.background = "#0369A1";
    dBtn.style.borderColor = "#FFFFFF";
    dBtn.style.color = "#FFFFFF";
    if (dCntEl) dCntEl.style.color = "#E0F2FE";
  } else {
    dBtn.style.background = "rgba(14,165,233,0.14)";
    dBtn.style.borderColor = "#38BDF8";
    dBtn.style.color = "#E0F2FE";
    if (dCntEl) dCntEl.style.color = "#7DD3FC";
  }
  dBtn.setAttribute("aria-pressed", delayedOnly ? "true" : "false");
}
document.getElementById("delayedOnlyBtn")?.addEventListener("click", () => {
  delayedOnly = !delayedOnly;
  arrOnly1h = false; tightOnly = false;   /* 2027-01-02: 제거된 모아보기 상태가 남아 필터를 잠그지 않게 항상 해제 */
  syncArr1hUI();
  render();
});

let arrSortMode = "time_asc";
let depSortMode = "time_asc";
try {
  arrSortMode = sessionStorage.getItem("arrSortMode") || "time_asc";
  depSortMode = sessionStorage.getItem("depSortMode") || "time_asc";
} catch (e) {}
function syncSortUI() {
  const sel = document.getElementById("dirSortSelect");
  if (!sel) return;
  const isDepMode = activeTab === "dep";
  if (sel.options) {
    const ascLbl = isDepMode ? "출발시간 빠른순" : "도착시간 빠른순";
    const descLbl = isDepMode ? "출발시간 늦은순" : "도착시간 늦은순";
    for (let i = 0; i < sel.options.length; i++) {
      const op = sel.options[i];
      if (op.value === "time_asc" && op.textContent !== ascLbl) op.textContent = ascLbl;
      else if (op.value === "time_desc" && op.textContent !== descLbl) op.textContent = descLbl;
    }
  }
  const want = isDepMode ? depSortMode : arrSortMode;
  if (sel.value !== want) sel.value = want;
  sel.classList.toggle("active", want !== "time_asc");
}
document.getElementById("dirSortSelect")?.addEventListener("change", e => {
  const val = e.target.value || "time_asc";
  if (activeTab === "arr") {
    arrSortMode = val;
    try { sessionStorage.setItem("arrSortMode", val); } catch (err) {}
  } else if (activeTab === "dep") {
    depSortMode = val;
    try { sessionStorage.setItem("depSortMode", val); } catch (err) {}
  }
  render();
});

// ── 출발·도착 탭: 필터 드롭다운 (기존 가로 스크롤 칩 → 한 줄 select) ──
function filterSelectValueFromState() {
  if (selectedKind !== "ALL") return "k:" + selectedKind;
  if (selectedRegion !== "ALL") return "r:" + selectedRegion;
  return "k:ALL";
}
function setFilterOptionText(sel, value, text) {
  if (!sel || !sel.options) return;
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === value) {
      if (sel.options[i].textContent !== text) sel.options[i].textContent = text;
      return;
    }
  }
}
function updateFilterOptionLabels() {
  const sel = document.getElementById("filterSelect");
  if (!sel) return;
  const hasLive = !!(liveData && liveData.flights);
  const others = hasLive ? getOtherAirlineRoutes() : [];
  const liveOnly = hasLive ? getLiveOnlyRoutes() : [];
  const routeN = (typeof ROUTES !== "undefined" && ROUTES) ? ROUTES.length : 0;
  const keMatched = (hasLive && routeN) ? ROUTES.filter(r => getLiveForRoute(r).length > 0).length : 0;
  setFilterOptionText(sel, "k:ALL", `전체 ${routeN + others.length + liveOnly.length}`);
  setFilterOptionText(sel, "k:WATCH", `관심편 ${getWatchedFids().length}`);
  setFilterOptionText(sel, "k:LIVE", `오늘 인천 실시간 ${keMatched + others.length + liveOnly.length}`);
  setFilterOptionText(sel, "k:DOM", `국내선 ${liveOnly.filter(r => r.kind === "DOM").length}`);
  for (const kind of ["OZ", "KE"]) {
    const n = (routeN ? ROUTES.filter(r => r.kind === kind).length : 0) + liveOnly.filter(r => r.kind === kind).length;
    setFilterOptionText(sel, "k:" + kind, `${kind === "OZ" ? "구 OZ 변경" : "기존 KE"} ${n}`);
  }
  for (const code of Object.keys(OTHER_AIRLINES)) {
    const meta = OTHER_AIRLINES[code];
    const cnt = others.filter(r => r.kind === code).length;
    setFilterOptionText(sel, "k:" + code, `${meta ? meta.short : code} ${cnt}`);
  }
}
function syncFilterUI() {
  const sel = document.getElementById("filterSelect");
  if (!sel) return;
  const want = filterSelectValueFromState();
  if (sel.value !== want) sel.value = want;
  sel.classList.toggle("active", selectedKind !== "ALL" || selectedRegion !== "ALL");
}
document.getElementById("filterSelect")?.addEventListener("change", e => {
  const val = (e && e.target && e.target.value) || "k:ALL";
  if (val.indexOf("r:") === 0) {
    selectedRegion = val.slice(2) || "ALL";
    selectedKind = "ALL";
  } else {
    selectedKind = val.slice(2) || "ALL";
    selectedRegion = "ALL";
  }
  syncFilterUI();
  render();
});
function routeDurMin(r, wantDir) {
  const key = (r.origin || "인천") + "|" + (r.iata || "");
  const txt = (typeof FLIGHT_DUR !== "undefined" && (FLIGHT_DUR[key] || FLIGHT_DUR["인천|" + (r.iata || "")])) || "";
  if (!txt) return null;
  const pick = wantDir === "A"
    ? (txt.match(/귀국\s*약\s*(\d+)시간\s*(\d+)분/) || txt.match(/약\s*(\d+)시간\s*(\d+)분/))
    : (txt.match(/출발\s*약\s*(\d+)시간\s*(\d+)분/) || txt.match(/약\s*(\d+)시간\s*(\d+)분/));
  return pick ? Number(pick[1]) * 60 + Number(pick[2]) : null;
}
function dirMetric(r, wantDir, mode) {
  if (mode === "dur_desc" || mode === "dur_asc") {
    const d = routeDurMin(r, wantDir);
    if (d !== null) return d;
    return mode === "dur_desc" ? -1 : 99999;
  }
  const lvs = getLiveForRoute(r).filter(it => it.d === wantDir);
  if (mode === "fid_asc") {
    const f = lvs.length ? String(lvs[0].f || "") : String(r.flight || "");
    const m = f.match(/^([A-Z]+)(\d+)$/i);
    return m ? (m[1].toUpperCase() + String(Number(m[2])).padStart(5, "0")) : f;
  }
  if (mode === "gate_asc") {
    let minG = 99999;
    for (const it of lvs) {
      const m = String(it.g || "").match(/(\d+)/);
      if (m) minG = Math.min(minG, Number(m[1]));
    }
    return minG;
  }
  let best = mode === "time_desc" ? -1 : 9999;
  for (const it of lvs) {
    const tStr = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s || "");
    if (!/^\d{4}$/.test(tStr)) continue;
    const tMin = Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2));
    if (mode === "time_desc") { if (tMin > best) best = tMin; }
    else { if (tMin < best) best = tMin; }
  }
  return best;
}

/* ===== 공통 검색 순위 — 검색어가 있을 때만 각 탭 정렬의 첫 번째 키로 쓴다 =====
   0: 편명 완전 일치 (KE834 ↔ KE834 · 숫자만 834 ↔ KE834 · 묶음 "KE833/834"의 각 편명)
   1: 편명 접두/포함 일치 (예: 83 → KE834, KE83 → KE833)
   2: 그 외 필드 일치 (도시·공항코드·게이트·기체번호·기종·연결편·메모 등)
   같은 순위 안에서는 각 탭의 기존 정렬 기준을 그대로 따른다. */
function flightSearchRank(qRaw, fids) {
  const tokens = String(qRaw || "").trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return 2;
  const list = [];
  const pushFid = s => { if (s && list.indexOf(s) < 0) list.push(s); };
  for (const rawF of (Array.isArray(fids) ? fids : [fids])) {
    const s = String(rawF || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!s) continue;
    let pfx = "";
    // "KE833/834" · "KE833/KE834" 같은 묶음 편명은 각 편명으로 나눠 판정
    for (const part of s.split(/[\/,·+]+/)) {
      const p = part.replace(/[^A-Z0-9]/g, "");
      if (!p) continue;
      const m = p.match(/^([A-Z]{2,3})0*(\d+)$/);
      if (m) { pfx = m[1]; pushFid(m[1] + String(parseInt(m[2], 10))); }
      else if (/^0*\d+$/.test(p) && pfx) pushFid(pfx + String(parseInt(p, 10)));
    }
  }
  if (!list.length) return 2;
  let best = 2;
  for (const tok of tokens) {
    const q = tok.replace(/[^A-Z0-9]/g, "");
    if (!q) continue;
    const isNum = /^\d{1,4}$/.test(q);
    const qNum = isNum ? String(parseInt(q, 10)) : "";
    const qm = q.match(/^([A-Z]{2,3})0*(\d+)$/);
    const qFid = qm ? (qm[1] + String(parseInt(qm[2], 10))) : "";
    for (const fid of list) {
      const fm = fid.match(/^([A-Z]{2,3})(\d+)$/);
      const fNumRaw = fm ? fm[2] : "";
      const fNum = fNumRaw ? String(parseInt(fNumRaw, 10)) : "";
      const fPad = fm ? (fm[1] + fNumRaw.padStart(3, "0")) : fid;
      // 0) 편명 완전 일치
      if (fid === q || fPad === q || (qFid && (fid === qFid || fPad === qFid))) return 0;
      if (isNum && qNum && fNum && fNum === qNum) return 0;
      // 1) 편명 접두/포함 일치
      if (fid.indexOf(q) === 0 || fPad.indexOf(q) === 0 || fid.indexOf(q) >= 0 || fPad.indexOf(q) >= 0) best = 1;
      else if (isNum && qNum && fNum && (fNum.indexOf(qNum) === 0 || fNum.indexOf(qNum) >= 0 || fNumRaw.indexOf(q) >= 0)) best = 1;
    }
  }
  return best;
}

/* 출도착(도착/출발) 카드용 — 그날 실시간 편명(방향 필터) + 노선표 왕복 묶음 편명.
   구 OZ 편명(oldFlight)은 현재 편명이 아니므로 여기 넣지 않고(그 외 필드 = 2순위) 우선순위를 낮춘다. */
function routeFlightSearchRank(r, qRaw, wantDir) {
  const fids = [];
  for (const it of getLiveForRoute(r)) {
    if (!wantDir || it.d === wantDir) fids.push(it.f);
  }
  if (r.flight) fids.push(r.flight);
  return flightSearchRank(qRaw, fids);
}

function getFiltered() {
  syncArr1hUI();
  syncSortUI();
  syncFilterUI();
  const q = elQ.value;
  const out = getAllRoutes().filter(r => {
    if (activeTab === "fav") return isFav(r.id) || getRouteFavFids(r).some(f => isFavFid(f));
    /* 2027-01-02 지시: '1시간 내 도착'·'촉박 연결편만' 모아보기 필터 제거 — '지연편만'만 유지 */
    if ((activeTab === "arr" || activeTab === "dep") && delayedOnly) {
      const delayedDir = activeTab === "arr" ? "A" : "D";
      const lvsDelayed = getLiveForRoute(r).filter(it => isDelayedInDir(it, delayedDir));
      if (!lvsDelayed.length) return false;
    }
    if (selectedKind === "WATCH") {
      if (!isRouteWatched(r)) return false;
    } else if (selectedKind === "LIVE") {
      if (!getLiveForRoute(r).length) return false;
    } else if (selectedKind !== "ALL" && r.kind !== selectedKind) {
      return false;
    }
    if (selectedRegion !== "ALL" && r.region !== selectedRegion) return false;
    if (!matchQuery(r, q)) return false;
    if (activeTab === "arr" || activeTab === "dep") {
      const wantDir = activeTab === "arr" ? "A" : "D";
      /* 2027-01-01: 검색어가 가리킨 정적 노선 다리 편명의 실제 방향이 이 탭과 반대면 숨김 (예: 출발 탭 '2180' → KE2180은 도착편이라 숨김) */
      if (routeQueryTargetsOppositeDir(r, q, wantDir)) return false;
      /* 2027-01-01: 계절(시즌) 분할 중복 카드 — 현재 시즌 카드만 남기고 비시즌 중복 카드는 숨김 (검색 시에도 1장만) */
      if (isOffSeasonDupCard(r, wantDir)) return false;
      const lvs = getLiveForRoute(r);
      if (lvs.length) return lvs.some(it => it.d === wantDir);
      return false;
    }
    return true;
  });
  if (activeTab === "arr") {
    // 기본순(default)도 도착·착륙 완료 여부로 하단 이동 없이 순수 도착시간 오름차순
    const arrSortKey = r => {
      const lvs = getLiveForRoute(r).filter(it => it.d === "A");
      let minT = 9999;
      for (const it of lvs) {
        const tStr = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s || "");
        const tMin = /^\d{4}$/.test(tStr) ? (Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2))) : 9999;
        if (tMin < minT) minT = tMin;
      }
      return { minT };
    };
    out.sort((a, b) => {
      if (q.trim()) {
        const ra = routeFlightSearchRank(a, q, "A");
        const rb = routeFlightSearchRank(b, q, "A");
        if (ra !== rb) return ra - rb;
      }
      if (arrSortMode === "time_asc") return dirMetric(a, "A", "time_asc") - dirMetric(b, "A", "time_asc");
      if (arrSortMode === "time_desc") return dirMetric(b, "A", "time_desc") - dirMetric(a, "A", "time_desc");
      if (arrSortMode === "fid_asc") return String(dirMetric(a, "A", "fid_asc")).localeCompare(String(dirMetric(b, "A", "fid_asc")));
      if (arrSortMode === "gate_asc") return dirMetric(a, "A", "gate_asc") - dirMetric(b, "A", "gate_asc");
      if (arrSortMode === "dur_desc") return dirMetric(b, "A", "dur_desc") - dirMetric(a, "A", "dur_desc");
      if (arrSortMode === "dur_asc") return dirMetric(a, "A", "dur_asc") - dirMetric(b, "A", "dur_asc");
      const ka = arrSortKey(a);
      const kb = arrSortKey(b);
      if (ka.minT !== kb.minT) return ka.minT - kb.minT;
      return String(a.flight || "").localeCompare(String(b.flight || ""));
    });
  } else if (activeTab === "dep") {
    out.sort((a, b) => {
      if (q.trim()) {
        const ra = routeFlightSearchRank(a, q, "D");
        const rb = routeFlightSearchRank(b, q, "D");
        if (ra !== rb) return ra - rb;
      }
      // 기본순(default)·time_asc 모두 출발 완료 여부와 무관하게 순수 출발시간 오름차순
      if (depSortMode === "default" || depSortMode === "time_asc") return dirMetric(a, "D", "time_asc") - dirMetric(b, "D", "time_asc");
      if (depSortMode === "time_desc") return dirMetric(b, "D", "time_desc") - dirMetric(a, "D", "time_desc");
      if (depSortMode === "fid_asc") return String(dirMetric(a, "D", "fid_asc")).localeCompare(String(dirMetric(b, "D", "fid_asc")));
      if (depSortMode === "gate_asc") return dirMetric(a, "D", "gate_asc") - dirMetric(b, "D", "gate_asc");
      if (depSortMode === "dur_desc") return dirMetric(b, "D", "dur_desc") - dirMetric(a, "D", "dur_desc");
      if (depSortMode === "dur_asc") return dirMetric(a, "D", "dur_asc") - dirMetric(b, "D", "dur_asc");
      return 0;
    });
  }
  return out;
}

/* 노선 방향 헤더 — 출발 모드: 인천 ✈ [도시] [IATA] / 도착 모드: [도시] [IATA] ✈ 인천 */
function routeDirLineHtml(origin, dest, iata, isArrival) {
  const plane = `<svg class="glyph glyph-sm" aria-hidden="true" style="color: var(--faint)"><use href="#glyph-plane"></use></svg>`;
  const iataPill = iata ? `<span class="iata">${esc(iata)}</span>` : "";
  if (isArrival) {
    return `<span>${esc(dest)}</span>
      ${iataPill}
      ${plane}
      <span class="route-origin">${esc(origin)}</span>`;
  }
  return `<span class="route-origin">${esc(origin)}</span>
      ${plane}
      <span>${esc(dest)}</span>
      ${iataPill}`;
}

/* 카드 헤더 dur-pill — 도착 모드(A)는 '귀국 약 …', 출발 모드(D)는 '출발 약 …'만. 방향 값이 없는 단거리·병기 모드는 원문 그대로 */
function flightDurForDir(origin, iata, dir) {
  const raw = FLIGHT_DUR[origin + "|" + iata] || "";
  if (!raw) return "";
  if (dir === "A") {
    const m = raw.match(/귀국\s*(약\s*[^·]+)/);
    return m ? m[1].trim() : raw.trim();
  }
  if (dir === "D") {
    const m = raw.match(/출발\s*(약\s*[^·]+)/);
    return m ? m[1].trim() : raw.trim();
  }
  return raw;
}

/* ==== CHANGES-PREVIEW-BLOCK-START ====
   2026-12-30 — ① liveData.changes(변경 로그) 모달 ② 출도착 날짜 세그먼트(2일전·1일전·오늘·1일후·2일후)
   · changes: {at,f,d,k,old,new} 최신순 최대 120건 — 헤더 '🔔 변경 N' → 전체화면 모달(필터 칩·편명 검색)
   · live_preview(1일후·2일후)·live_past(1일전·2일전): localStorage 별도 키 — 읽기 전용(절대 setItem 하지 않음)
   · 날짜 세그먼트: 5칸 하나로 묶음, 기본값은 언제나 '오늘' — 고른 날짜는 탭별 sessionStorage(ke_arr_day / ke_dep_day)
   · '오늘'을 고르면 기존 render()·getFiltered() 경로를 100% 그대로 탄다. */
const KE_PREVIEW_LS_KEY = "live_preview";
const KE_PAST_LS_KEY = "live_past";
const KE_ARR_DAY_KEY = "ke_arr_day";
const KE_DEP_DAY_KEY = "ke_dep_day";
/* 2027-01-02 지시: 날짜 선택은 '어제 · 오늘 · 내일' 3개만 — 2일전/2일후 버튼 제거, 예전 저장값(m2·p2)은 오늘로 폴백 */
const PV_DAY_VALUES = ["m1", "today", "p1"];
const PV_DAY_OFFSET = { m2: -2, m1: -1, today: 0, p1: 1, p2: 2 };
const PV_DAY_LABEL = { m1: "어제", today: "오늘", p1: "내일" };
const PV_CHIP_PAIRS = [["pvChipM1", "m1"], ["pvChipToday", "today"], ["pvChipP1", "p1"]];
function pvDayStoreKey(tab) { return (tab === "dep") ? KE_DEP_DAY_KEY : KE_ARR_DAY_KEY; }
function pvReadSavedDay(tab) {
  const v = keSessionGet(pvDayStoreKey(tab));
  if (v === "m2" || v === "p2") return "today";   /* 2027-01-02: 제거된 2일전·2일후 상태값은 오늘로 폴백 */
  return (v && PV_DAY_VALUES.indexOf(v) >= 0) ? v : "today";
}
let previewDay = pvReadSavedDay(activeTab === "dep" ? "dep" : "arr");
let previewRawCache = null;
let previewObjCache = null;
let pastRawCache = null;
let pastObjCache = null;

function pvIsPreview() { return previewDay !== "today"; }

/* KST 오늘 기준 offset일 뒤 날짜의 YYYYMMDD 키 */
function pvDateKey(offsetDays) {
  const tk = todayKST();
  const y = Number(tk.slice(0, 4)), m = Number(tk.slice(5, 7)), d = Number(tk.slice(8, 10));
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return String(dt.getUTCFullYear()) + mm + dd;
}
function pvSelectedKey() { return pvDateKey(PV_DAY_OFFSET[previewDay] || 0); }
function pvMdLabel(key) { return String(key || "").slice(4, 6) + "/" + String(key || "").slice(6, 8); }

/* live_preview(1일후·2일후) 읽기 전용 파서 — 원문 문자열 기준 캐시(같은 값이면 재파싱 안 함) */
function getPreviewData() {
  let raw = null;
  try { raw = localStorage.getItem(KE_PREVIEW_LS_KEY); } catch (e) { return null; }
  if (!raw) { previewRawCache = null; previewObjCache = null; return null; }
  if (raw === previewRawCache) return previewObjCache;
  let obj = null;
  try { obj = JSON.parse(raw); } catch (e2) { obj = null; }
  previewRawCache = raw;
  previewObjCache = (obj && typeof obj === "object" && !Array.isArray(obj)) ? obj : null;
  return previewObjCache;
}
/* live_past(1일전·2일전) 읽기 전용 파서 — 같은 규칙 */
function getPastData() {
  let raw = null;
  try { raw = localStorage.getItem(KE_PAST_LS_KEY); } catch (e) { return null; }
  if (!raw) { pastRawCache = null; pastObjCache = null; return null; }
  if (raw === pastRawCache) return pastObjCache;
  let obj = null;
  try { obj = JSON.parse(raw); } catch (e2) { obj = null; }
  pastRawCache = raw;
  pastObjCache = (obj && typeof obj === "object" && !Array.isArray(obj)) ? obj : null;
  return pastObjCache;
}
/* 고른 날짜의 자료 원본 — 오늘은 liveData(기존 경로), 1·2일전은 live_past, 1·2일후는 live_preview */
function pvDataFor(day) {
  if (day === "m2" || day === "m1") return getPastData();
  if (day === "p1" || day === "p2") return getPreviewData();
  return null;
}

function pvUpdateChipLabels() {
  for (let i = 0; i < PV_CHIP_PAIRS.length; i++) {
    const el = document.getElementById(PV_CHIP_PAIRS[i][0]);
    if (el) el.textContent = PV_DAY_LABEL[PV_CHIP_PAIRS[i][1]];
  }
}
function pvSyncChipsUI() {
  for (let i = 0; i < PV_CHIP_PAIRS.length; i++) {
    const el = document.getElementById(PV_CHIP_PAIRS[i][0]);
    if (!el) continue;
    const on = previewDay === PV_CHIP_PAIRS[i][1];
    el.classList.toggle("active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  }
  /* 날짜 세그먼트가 바뀌면 가운데 스크롤 버튼 라벨(지금/중간)도 즉시 맞춘다 */
  if (typeof syncScrollNavMidLabel === "function") syncScrollNavMidLabel();
}
/* 미리보기 모드에서만 오늘 전용 컨트롤(1시간·지연 버튼, 필터 선택)을 숨기고, 오늘이면 원래대로 되돌린다 */
function pvSyncModeUI() {
  pvUpdateChipLabels();
  pvSyncChipsUI();
  const isPrev = pvIsPreview();
  const fr = document.getElementById("filterRow");
  if (fr && (isPrev || fr.style.display === "none")) fr.style.display = isPrev ? "none" : "";
  const bar = document.getElementById("delayBar");
  if (bar && isPrev) bar.style.display = "none";
}
function setPreviewDay(day) {
  if (PV_DAY_VALUES.indexOf(day) < 0) day = "today";
  previewDay = day;
  keSessionSet(pvDayStoreKey(activeTab === "dep" ? "dep" : "arr"), day);
  pvSyncModeUI();
  if (activeTab === "arr" || activeTab === "dep") render();
}
/* 탭 전환 시 그 탭이 마지막으로 고른 날짜로 (없으면 '오늘' 기본) */
function pvSyncActiveDayForTab(tab) {
  if (tab !== "arr" && tab !== "dep") return;
  previewDay = pvReadSavedDay(tab);
}
(function bindPreviewChips() {
  for (let i = 0; i < PV_CHIP_PAIRS.length; i++) {
    const el = document.getElementById(PV_CHIP_PAIRS[i][0]);
    if (el) el.addEventListener("click", () => setPreviewDay(PV_CHIP_PAIRS[i][1]));
  }
  pvUpdateChipLabels();
  pvSyncChipsUI();
})();

/* 미리보기 검색: 편명(flightSearchRank) 우선 + 공항코드·도시명·기체번호·기종·탑승구 */
function pvMatchQuery(it, qRaw) {
  const q = String(qRaw || "").trim().toUpperCase();
  if (!q) return true;
  if (flightSearchRank(q, [it.f]) < 2) return true;
  const hay = [it.ap, it.nm, it.reg, it.sub, it.t, it.g, it.st].join(" ").toUpperCase();
  const toks = q.split(/\s+/).filter(Boolean);
  if (!toks.length) return true;
  for (let i = 0; i < toks.length; i++) { if (hay.indexOf(toks[i]) < 0) return false; }
  return true;
}

function pvGetRows() {
  const dir = activeTab === "dep" ? "D" : "A";
  const key = pvSelectedKey();
  const data = pvDataFor(previewDay);
  const arr = (data && Array.isArray(data[key])) ? data[key] : [];
  const q = String(elQ ? elQ.value : "").trim();
  const rows = [];
  for (let i = 0; i < arr.length; i++) {
    const it = arr[i];
    if (!it || typeof it !== "object") continue;
    if (it.d !== dir) continue;
    if (!pvMatchQuery(it, q)) continue;
    rows.push({ it: it, i: i, rank: q ? flightSearchRank(q, [it.f]) : 2 });
  }
  rows.sort((a, b) => {
    if (q && a.rank !== b.rank) return a.rank - b.rank;
    const sa = String(a.it.s || "9999"), sb = String(b.it.s || "9999");
    if (sa !== sb) return sa < sb ? -1 : 1;
    const fa = String(a.it.f || ""), fb = String(b.it.f || "");
    if (fa !== fb) return fa < fb ? -1 : 1;
    return a.i - b.i;
  });
  return { key: key, dir: dir, hasData: arr.length > 0, total: arr.length, rows: rows };
}

/* 예정 / 변경 시각 — e(변경)·s(예정). 다르면 '예정 → 변경' */
function pvTimeHtml(it) {
  const sTxt = fmtTime(it.s);
  const eTxt = it.e ? fmtTime(it.e) : "";
  let h = `<span class="pv-time-main"><span class="pv-tlbl">예정</span> <strong class="pv-tval">${esc(sTxt)}</strong></span>`;
  if (eTxt && eTxt !== sTxt) {
    h += `<span class="pv-tsep" aria-hidden="true">→</span><span class="pv-time-main pv-time-chg"><span class="pv-tlbl">변경</span> <strong class="pv-tval">${esc(eTxt)}</strong></span>`;
  }
  return `<div class="pv-time-row">${h}</div>`;
}

function pvMetaHtml(it, extraHtml) {
  const chips = [];
  if (it.r) chips.push(`<span class="pv-chip pv-status"><span class="pv-ck">상태</span> ${esc(it.r)}</span>`);
  if (it.c) chips.push(`<span class="pv-chip pv-carousel"><span class="pv-ck">수취대</span> ${esc(it.c)}</span>`);
  if (it.sub) chips.push(`<span class="pv-chip pv-sub"><span class="pv-ck">기종</span> ${esc(it.sub)}</span>`);
  if (it.reg) chips.push(`<span class="pv-chip pv-reg"><span class="pv-ck">기체번호</span> ${esc(it.reg)}</span>`);
  if (it.g) chips.push(`<span class="pv-chip pv-gate"><span class="pv-ck">탑승구</span> ${esc(it.g)}</span>`);
  if (it.t) chips.push(`<span class="pv-chip pv-term"><span class="pv-ck">터미널</span> ${esc(it.t)}</span>`);
  if (it.st) chips.push(`<span class="pv-chip pv-stand"><span class="pv-ck">주기장</span> ${esc(it.st)}</span>`);
  return (chips.length || extraHtml) ? `<div class="pv-meta-row">${chips.join("")}${extraHtml || ""}</div>` : "";
}

function pvCardHtml(it) {
  const isArr = it.d === "A";
  const fid = String(it.f || "");
  const isKE = !!normKeFid(fid);
  const hagi = isKE ? getHagiBadgeHtml(fid, "", it.ap || "", "") : "";
  // 운항요일 배지는 '출발' 탭(과 '노선' 탭)에만 — 도착 탭 미리보기에는 표시하지 않는다 (미리보기 데이터에 날씨 없음 → 헤더 자리)
  const dow = (activeTab === "dep") ? dowBadgeHtml(fid, it.d || "D") : "";
  const galleyBtn = galleyJumpBtnHtml({ fid: fid, reg: it.reg || "", sub: it.sub || "", cls: "pv-galley-jump" });
  const dirBadge = isArr
    ? '<span class="pv-dir-badge pv-dir-a">🛬 도착</span>'
    : '<span class="pv-dir-badge pv-dir-d">🛫 출발</span>';
  return `<article class="item pv-item pv-dir-${isArr ? "a" : "d"}" data-live-fid="${esc(fid)}">
    <div class="pv-top">
      <div class="pv-fid-row">
        <span class="flight-code pv-fid${chgFidHas(fid) ? " has-chg" : ""}" data-fid-chg="${esc(fid)}" role="button" tabindex="0" aria-label="${esc(fmtFid4(fid))} 기종·AC 변경 기록 보기">${esc(fmtFid4(fid))}${chgDotHtml(fid)}</span>
        ${isArr ? "" : depChgBadgeHtml(fid, pvSelectedKey())}
        ${dirBadge}
        ${hagi}
        ${dow}
        ${copyBtnHtml(buildCopyLine(it), "copy-btn-sm")}
        ${schedToggleBtnHtml(fid, { cls: "sched-toggle-sm" })}
      </div>
      ${pvTimeHtml(it)}
    </div>
    <div class="route-line pv-route">${routeDirLineHtml("인천", it.nm || it.ap || "", it.ap || "", isArr)}</div>
    ${pvMetaHtml(it, galleyBtn ? `<span class="pv-jump-btns">${galleyBtn}</span>` : "")}
  </article>`;
}

function renderPreview() {
  pvSyncModeUI();
  try { arrdepSyncViewSwitchUI(); } catch (eLv) {}
  const info = pvGetRows();
  const isArrTab = activeTab === "arr";
  const isDepTab = activeTab === "dep";
  const dayLabel = PV_DAY_LABEL[previewDay] || "오늘";
  const label = isArrTab
    ? `<span class="dir-dot" aria-hidden="true"></span>도착 · ${dayLabel} (${pvMdLabel(info.key)}) `
    : `<span class="dir-dot" aria-hidden="true"></span>출발 · ${dayLabel} (${pvMdLabel(info.key)}) `;
  /* 방향 스위치 편수도 이 날짜 기준으로 */
  const data = pvDataFor(previewDay);
  const dirData = data ? data[info.key] : null;
  if (Array.isArray(dirData)) {
    let na = 0, nd = 0;
    for (let i = 0; i < dirData.length; i++) {
      const x = dirData[i];
      if (!x) continue;
      if (x.d === "A") na++;
      else if (x.d === "D") nd++;
    }
    const cntArr = document.getElementById("dirCountArr");
    const cntDep = document.getElementById("dirCountDep");
    if (cntArr) cntArr.textContent = `(${na})`;
    if (cntDep) cntDep.textContent = `(${nd})`;
  }
  if (elClear) elClear.classList.toggle("show", elQ.value.length > 0);
  if (elCount) {
    elCount.classList.toggle("dir-arr", isArrTab);
    elCount.classList.toggle("dir-dep", isDepTab);
    elCount.innerHTML = label + `<strong>${info.rows.length}</strong>건`;
  }
  if (!info.hasData) {
    elList.innerHTML = `<div class="empty"><strong>${dayLabel} (${pvMdLabel(info.key)}) 운항 자료를 준비 중이에요.</strong>자료가 준비되면 여기에 표시돼요.</div>`;
    return;
  }
  if (!info.rows.length) {
    elList.innerHTML = `<div class="empty"><strong>${dayLabel}에서 일치하는 편명이 없어요</strong>예정시각순 목록입니다. 편명·공항·도시를 바꿔 검색해 보세요.</div>`;
    return;
  }
  const lvListOn = arrdepIsListMode();
  elList.innerHTML = lvListOn ? info.rows.map(r => lvPreviewRowHtml(r.it)).join("") : info.rows.map(r => pvCardHtml(r.it)).join("");
}

/* ── ① 변경 로그 모달 (liveData.changes) ── */
let chgKind = "ALL";
let chgKeOnly = false;   // 빠른 필터: KE로 시작하는 편만
let chgGsOnly = false;   // 빠른 필터: 게이트·주기장 변경만
const CHG_QUICK_IDS = [["chgChipKeOnly", "ke"], ["chgChipGsOnly", "gs"]];
const CHG_KIND_META = {
  g: { label: "게이트", cls: "g" },
  st: { label: "주기장", cls: "st" },
  e: { label: "시간", cls: "e" },
  r: { label: "상태", cls: "r" },
  c: { label: "수취대", cls: "c" },
  x: { label: "출구", cls: "x" }
};
const CHG_CHIP_IDS = [["chgChipAll", "ALL"], ["chgChipG", "g"], ["chgChipSt", "st"], ["chgChipE", "e"], ["chgChipR", "r"], ["chgChipCx", "cx"]];
const CHG_CNT_IDS = { ALL: "chgCntAll", g: "chgCntG", st: "chgCntSt", e: "chgCntE", r: "chgCntR", cx: "chgCntCx" };

function getChanges() {
  return (liveData && Array.isArray(liveData.changes)) ? liveData.changes : [];
}
function chgKindOf(c) {
  const k = String((c && c.k) || "");
  return CHG_KIND_META[k] ? k : "";
}
function chgKindLabel(c) {
  const k = chgKindOf(c);
  return k ? CHG_KIND_META[k].label : "변경";
}
function chgMatchKind(c, kind) {
  if (kind === "ALL") return true;
  const k = String((c && c.k) || "");
  if (kind === "cx") return k === "c" || k === "x";
  return k === kind;
}
/* 예정시각(e) 값은 0722 → 07:22 로 보기 좋게 */
function chgValText(c, v) {
  const s = (v === null || v === undefined || v === "") ? "-" : String(v);
  if (c && (c.k === "e" || c.k === "s") && /^\d{4}$/.test(s)) return fmtTime(s);
  return s;
}
function chgQuery() {
  const el = document.getElementById("chgSearch");
  return el ? String(el.value || "").trim() : "";
}
function chgUpdateBadge() {
  const el = document.getElementById("chgCount");
  const n = getChanges().length;
  if (el) el.textContent = String(n);
  const btn = document.getElementById("chgOpenBtn");
  if (btn) btn.title = "오늘 바뀐 내역 " + n + "건";
}
function chgRowHtml(c) {
  const k = chgKindOf(c);
  const meta = CHG_KIND_META[k] || { label: "변경", cls: "n" };
  const fid = String(c.f || "");
  const isKE = !!normKeFid(fid);
  const hagi = isKE ? getHagiBadgeHtml(fid, "", "", "") : "";
  const dirHtml = c.d === "D"
    ? '<span class="chg-dir chg-dir-d">🛫 출발</span>'
    : '<span class="chg-dir chg-dir-a">🛬 도착</span>';
  const oldTxt = chgValText(c, c.old);
  const newTxt = chgValText(c, c.new);
  return `<div class="chg-item chg-k-${meta.cls}">
    <div class="chg-item-top">
      <span class="chg-at">${esc(c.at || "--:--")}</span>
      <span class="chg-fid">${esc(fmtFid4(fid))}</span>
      ${dirHtml}
      <span class="chg-kind chg-kind-${meta.cls}">${esc(meta.label)}</span>
      ${hagi}
    </div>
    <div class="chg-change">
      <span class="chg-old">${esc(oldTxt)}</span>
      <span class="chg-arrow" aria-hidden="true">→</span>
      <span class="chg-new">${esc(newTxt)}</span>
    </div>
  </div>`;
}
function renderChgList() {
  const listEl = document.getElementById("chgList");
  if (!listEl) return;
  const all = getChanges();
  const counts = { ALL: all.length, g: 0, st: 0, e: 0, r: 0, cx: 0, ke: 0, gs: 0 };
  for (let i = 0; i < all.length; i++) {
    const c = all[i];
    if (!c) continue;
    const k = String(c.k || "");
    if (counts[k] !== undefined) counts[k]++;
    if (k === "c" || k === "x") counts.cx++;
    if (/^KE/i.test(String(c.f || ""))) counts.ke++;
    if (k === "g" || k === "st") counts.gs++;
  }
  for (let i = 0; i < CHG_CHIP_IDS.length; i++) {
    const el = document.getElementById(CHG_CHIP_IDS[i][0]);
    if (!el) continue;
    const on = chgKind === CHG_CHIP_IDS[i][1];
    el.classList.toggle("active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  }
  Object.keys(CHG_CNT_IDS).forEach(k => {
    const el = document.getElementById(CHG_CNT_IDS[k]);
    if (el) el.textContent = String(counts[k] || 0);
  });
  const elCntKe = document.getElementById("chgCntKe");
  if (elCntKe) elCntKe.textContent = String(counts.ke || 0);
  const elCntGs = document.getElementById("chgCntGs");
  if (elCntGs) elCntGs.textContent = String(counts.gs || 0);
  for (let i = 0; i < CHG_QUICK_IDS.length; i++) {
    const qel = document.getElementById(CHG_QUICK_IDS[i][0]);
    if (!qel) continue;
    const qon = (CHG_QUICK_IDS[i][1] === "ke") ? chgKeOnly : chgGsOnly;
    qel.classList.toggle("active", qon);
    qel.setAttribute("aria-pressed", qon ? "true" : "false");
  }
  const metaEl = document.getElementById("chgMeta");
  if (metaEl) metaEl.textContent = all.length
    ? ("오늘 " + all.length + "건 · 최신 " + String(all[0].at || "--:--") + " · 최대 120건")
    : "오늘 0건";
  if (!all.length) {
    listEl.innerHTML = `<div class="empty"><strong>오늘 바뀐 내역이 아직 없어요.</strong>게이트·주기장·예정시각·상태·수취대·출구가 바뀌면 여기에 모여요.</div>`;
    return;
  }
  const q = chgQuery().toUpperCase();
  const toks = q ? q.split(/\s+/).filter(Boolean) : [];
  const rows = [];
  for (let i = 0; i < all.length; i++) {
    const c = all[i];
    if (!c || typeof c !== "object") continue;
    if (!chgMatchKind(c, chgKind)) continue;
    if (chgKeOnly && !/^KE/i.test(String(c.f || ""))) continue;
    if (chgGsOnly && !(String(c.k || "") === "g" || String(c.k || "") === "st")) continue;
    let rank = 2;
    if (q) {
      rank = flightSearchRank(q, [c.f]);
      if (rank >= 2) {
        const hay = [c.f, c.old, c.new, chgKindLabel(c), c.at, c.d === "D" ? "출발" : "도착"].join(" ").toUpperCase();
        let hit = toks.length > 0;
        for (let t = 0; t < toks.length; t++) { if (hay.indexOf(toks[t]) < 0) { hit = false; break; } }
        if (!hit) continue;
      }
    }
    rows.push({ c: c, i: i, rank: q ? rank : 2 });
  }
  rows.sort((a, b) => (q && a.rank !== b.rank) ? a.rank - b.rank : a.i - b.i);
  if (!rows.length) {
    listEl.innerHTML = `<div class="empty"><strong>조건에 맞는 변경 내역이 없어요</strong>필터나 검색어를 바꿔 보세요.</div>`;
    return;
  }
  listEl.innerHTML = rows.map(r => chgRowHtml(r.c)).join("");
}
function openChgModal() {
  const modal = document.getElementById("chgModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("chg-lock");
  updateScrollNav();
  pushModalHistory("chgModal");
  renderChgList();
  /* 변경 로그를 열어 확인한 시점의 최신 변경 시각을 sessionStorage에만 기억 → 즐겨찾기 빨간 점 해제 기준 */
  chgFavSeenMark();
  updateFavChangeDots();
}
function closeChgModal(fromPopstate) {
  const modal = document.getElementById("chgModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("chg-lock");
  updateScrollNav();
  if (fromPopstate !== true) backModalHistory("chgModal");
  try { refreshOpenViewAfterAdsbGround(); } catch (e) {}
  updateFavChangeDots();
}
function setChgKind(kind) {
  chgKind = kind || "ALL";
  renderChgList();
}
(function bindChgModal() {
  const btn = document.getElementById("chgOpenBtn");
  if (btn) btn.addEventListener("click", openChgModal);
  const cl = document.getElementById("chgClose");
  if (cl) cl.addEventListener("click", () => closeChgModal(false));
  const bb = document.getElementById("chgBottomBack");
  if (bb) bb.addEventListener("click", () => closeChgModal(false));
  const tb = document.getElementById("chgTopBack");
  if (tb) tb.addEventListener("click", () => closeChgModal(false));
  const modal = document.getElementById("chgModal");
  if (modal) modal.addEventListener("click", ev => { if (ev.target === ev.currentTarget) closeChgModal(false); });
  for (let i = 0; i < CHG_CHIP_IDS.length; i++) {
    const el = document.getElementById(CHG_CHIP_IDS[i][0]);
    if (el) el.addEventListener("click", () => setChgKind(CHG_CHIP_IDS[i][1]));
  }
  for (let i = 0; i < CHG_QUICK_IDS.length; i++) {
    const qel = document.getElementById(CHG_QUICK_IDS[i][0]);
    if (!qel) continue;
    qel.addEventListener("click", () => {
      if (CHG_QUICK_IDS[i][1] === "ke") chgKeOnly = !chgKeOnly;
      else chgGsOnly = !chgGsOnly;
      renderChgList();
    });
  }
  const inp = document.getElementById("chgSearch");
  if (inp) {
    inp.addEventListener("input", renderChgList);
    bindSearchEnter(inp, renderChgList);
  }
  const sc = document.getElementById("chgSearchClear");
  if (sc) sc.addEventListener("click", () => { if (inp) inp.value = ""; renderChgList(); });
  document.addEventListener("keydown", ev => { if (ev && ev.key === "Escape") closeChgModal(false); });
  chgUpdateBadge();
})();
/* ==== CHANGES-PREVIEW-BLOCK-END ==== */

/* ==== ISSUE-MODAL-BLOCK-START ====
   ③ 오늘 지연·결항·회항 모아보기 — liveData.flights 중 r에 지연·결항·회항이 든 도착+출발 전체.
   필터(전체/지연/결항/회항 + KE만 토글)·편명 검색(flightSearchRank)·방향·GGK/KE 하기·운항요일·예정→변경·탑승구·주기장·터미널. */
let issueKind = "ALL";   // ALL | 지연 | 결항 | 회항
let issueKeOnly = false; // KE로 시작하는 편만
const ISSUE_CHIP_IDS = [["issueChipAll", "ALL"], ["issueChipDelay", "지연"], ["issueChipCancel", "결항"], ["issueChipDivert", "회항"]];
const ISSUE_CNT_IDS = { ALL: "issueCntAll", "지연": "issueCntDelay", "결항": "issueCntCancel", "회항": "issueCntDivert" };

function issueKindOf(it) {
  const st = String((it && it.r) || "");
  if (/결항/.test(st)) return "결항";
  if (/회항/.test(st)) return "회항";
  if (/지연/.test(st)) return "지연";
  return "";
}
function getIssueItems() {
  const out = [];
  if (!liveData || !liveData.flights) return out;
  for (const k of Object.keys(liveData.flights)) {
    const it = liveData.flights[k];
    if (!it) continue;
    const kind = issueKindOf(it);
    if (!kind) continue;
    out.push({ it: it, kind: kind });
  }
  return out;
}
function issueTimeMin(it) {
  const raw = (it.e && /^\d{4}$/.test(it.e)) ? it.e : ((it.s && /^\d{4}$/.test(it.s)) ? it.s : "");
  if (!/^\d{4}$/.test(raw)) return 9999;
  return Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
}
function issueUpdateBadge() {
  const n = getIssueItems().length;
  const el = document.getElementById("issueCount");
  if (el) el.textContent = String(n);
  const btn = document.getElementById("issueOpenBtn");
  if (btn) btn.title = "오늘 지연·결항·회항 " + n + "편";
  return n;
}
function issueQuery() {
  const el = document.getElementById("issueSearch");
  return el ? String(el.value || "").trim() : "";
}
function issueRowHtml(it, kind) {
  const kcls = kind === "결항" ? "cancel" : (kind === "회항" ? "divert" : "delay");
  const isArr = it.d === "A";
  const dirHtml = isArr
    ? '<span class="chg-dir chg-dir-a">🛬 도착</span>'
    : '<span class="chg-dir chg-dir-d">🛫 출발</span>';
  const fid = String(it.f || "");
  const hagi = normKeFid(fid) ? getHagiBadgeHtml(fid, "", it.ap || "", "") : "";
  const place = [it.nm, it.ap].filter(Boolean).join(" ");
  const routeTxt = place ? (isArr ? `${place} ✈ 인천` : `인천 ✈ ${place}`) : (isArr ? "인천 도착" : "인천 출발");
  const sTxt = fmtTime(it.s);
  const eTxt = (it.e && /^\d{4}$/.test(it.e)) ? fmtTime(it.e) : "";
  const timeHtml = (eTxt && eTxt !== sTxt)
    ? `예정 <s class="issue-oldtime">${esc(sTxt)}</s><span class="issue-arrow" aria-hidden="true">→</span>변경 <strong class="issue-newtime">${esc(eTxt)}</strong>`
    : `예정 <strong class="issue-newtime">${esc(sTxt)}</strong>`;
  const loc = [];
  if (it.g) loc.push(`<span class="issue-gate">탑승구 <strong>${esc(it.g)}</strong></span>`);
  if (it.st && it.st !== it.g) loc.push(`<span>주기장 <strong>${esc(it.st)}</strong></span>`);
  if (it.t) loc.push(`<span>터미널 <strong>${esc(it.t)}</strong></span>`);
  const clues = getDelayClues(it);
  return `<div class="issue-item issue-k-${kcls}">
    <div class="issue-top">
      <span class="issue-status issue-st-${kcls}">${esc(kind)}</span>
      ${dirHtml}
      <span class="chg-fid issue-fid">${esc(fmtFid4(fid))}</span>
      ${hagi}
    </div>
    <div class="issue-route">${esc(routeTxt)}</div>
    <div class="issue-time">${timeHtml}</div>
    <div class="issue-loc">${loc.join('<span class="issue-dot" aria-hidden="true">·</span>')}${clues ? `<span class="issue-dot" aria-hidden="true">·</span>${clues}` : ""}</div>
  </div>`;
}
function renderIssueList() {
  const listEl = document.getElementById("issueList");
  if (!listEl) return;
  const all = getIssueItems();
  const counts = { ALL: all.length, "지연": 0, "결항": 0, "회항": 0, ke: 0 };
  for (let i = 0; i < all.length; i++) {
    const x = all[i];
    if (counts[x.kind] !== undefined) counts[x.kind]++;
    if (/^KE/i.test(String(x.it.f || ""))) counts.ke++;
  }
  for (let i = 0; i < ISSUE_CHIP_IDS.length; i++) {
    const el = document.getElementById(ISSUE_CHIP_IDS[i][0]);
    if (!el) continue;
    const on = issueKind === ISSUE_CHIP_IDS[i][1];
    el.classList.toggle("active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
  }
  Object.keys(ISSUE_CNT_IDS).forEach(k => {
    const el = document.getElementById(ISSUE_CNT_IDS[k]);
    if (el) el.textContent = String(counts[k] || 0);
  });
  const elCntKe = document.getElementById("issueCntKe");
  if (elCntKe) elCntKe.textContent = String(counts.ke || 0);
  const qel = document.getElementById("issueChipKeOnly");
  if (qel) {
    qel.classList.toggle("active", issueKeOnly);
    qel.setAttribute("aria-pressed", issueKeOnly ? "true" : "false");
  }
  const metaEl = document.getElementById("issueMeta");
  if (metaEl) metaEl.textContent = all.length
    ? ("오늘 " + all.length + "편 · 지연 " + counts["지연"] + " · 결항 " + counts["결항"] + " · 회항 " + counts["회항"])
    : "오늘 0편";
  if (!all.length) {
    listEl.innerHTML = `<div class="empty"><strong>오늘 지연·결항·회항 편이 없어요 👍</strong>도착·출발 편 상태가 지연·결항·회항으로 바뀌면 여기에 모여요.</div>`;
    return;
  }
  const q = issueQuery().toUpperCase();
  const toks = q ? q.split(/\s+/).filter(Boolean) : [];
  const rows = [];
  for (let i = 0; i < all.length; i++) {
    const x = all[i];
    const it = x.it;
    if (issueKind !== "ALL" && x.kind !== issueKind) continue;
    if (issueKeOnly && !/^KE/i.test(String(it.f || ""))) continue;
    let rank = 2;
    if (q) {
      rank = flightSearchRank(q, [it.f]);
      if (rank >= 2) {
        const hay = [it.f, it.ap, it.nm, it.g, it.st, it.t, it.r, it.reg, x.kind].join(" ").toUpperCase();
        let hit = toks.length > 0;
        for (let t = 0; t < toks.length; t++) { if (hay.indexOf(toks[t]) < 0) { hit = false; break; } }
        if (!hit) continue;
      }
    }
    const tMin = issueTimeMin(it);
    rows.push({ it: it, kind: x.kind, i: i, tMin: tMin, rank: q ? rank : 2 });
  }
  rows.sort((a, b) => {
    if (q && a.rank !== b.rank) return a.rank - b.rank;
    if (a.tMin !== b.tMin) return a.tMin - b.tMin;
    return String(a.it.f || "").localeCompare(String(b.it.f || ""));
  });
  if (!rows.length) {
    listEl.innerHTML = `<div class="empty"><strong>조건에 맞는 지연·결항·회항 편이 없어요</strong>필터나 검색어를 바꿔 보세요.</div>`;
    return;
  }
  listEl.innerHTML = rows.map(r => issueRowHtml(r.it, r.kind)).join("");
}
function openIssueModal() {
  const modal = document.getElementById("issueModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("issue-lock");
  updateScrollNav();
  pushModalHistory("issueModal");
  renderIssueList();
}
function closeIssueModal(fromPopstate) {
  const modal = document.getElementById("issueModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("issue-lock");
  updateScrollNav();
  if (fromPopstate !== true) backModalHistory("issueModal");
}
function setIssueKind(kind) {
  issueKind = ISSUE_KINDS.indexOf(kind) >= 0 ? kind : "ALL";
  renderIssueList();
}
const ISSUE_KINDS = ["지연", "결항", "회항"];
(function bindIssueModal() {
  const btn = document.getElementById("issueOpenBtn");
  if (btn) btn.addEventListener("click", openIssueModal);
  const cl = document.getElementById("issueClose");
  if (cl) cl.addEventListener("click", () => closeIssueModal(false));
  const bb = document.getElementById("issueBottomBack");
  if (bb) bb.addEventListener("click", () => closeIssueModal(false));
  const tb = document.getElementById("issueTopBack");
  if (tb) tb.addEventListener("click", () => closeIssueModal(false));
  const modal = document.getElementById("issueModal");
  if (modal) modal.addEventListener("click", ev => { if (ev.target === ev.currentTarget) closeIssueModal(false); });
  for (let i = 0; i < ISSUE_CHIP_IDS.length; i++) {
    const el = document.getElementById(ISSUE_CHIP_IDS[i][0]);
    if (el) el.addEventListener("click", () => setIssueKind(ISSUE_CHIP_IDS[i][1]));
  }
  const keEl = document.getElementById("issueChipKeOnly");
  if (keEl) keEl.addEventListener("click", () => { issueKeOnly = !issueKeOnly; renderIssueList(); });
  const inp = document.getElementById("issueSearch");
  if (inp) {
    inp.addEventListener("input", renderIssueList);
    bindSearchEnter(inp, renderIssueList);
  }
  const sc = document.getElementById("issueSearchClear");
  if (sc) sc.addEventListener("click", () => { if (inp) inp.value = ""; renderIssueList(); });
  document.addEventListener("keydown", ev => { if (ev && ev.key === "Escape") closeIssueModal(false); });
  issueUpdateBadge();
})();
/* ==== ISSUE-MODAL-BLOCK-END ==== */



/* ==== COPY-LINE BLOCK-START ====
   한 줄 복사 버튼 공용 헬퍼 (2026-12-30) · 2027-01-02 시간대 피크 그래프 제거 */
function copyBtnHtml(text, extraCls, tagName) {
  const t = String(text || "");
  const cls = "copy-btn" + (extraCls ? " " + extraCls : "");
  if (tagName === "span") {
    return `<span class="${cls}" role="button" tabindex="0" data-copy-line="${esc(t)}" aria-label="한 줄 복사" title="한 줄 복사">${ICO_COPY}</span>`;
  }
  return `<button class="${cls}" type="button" data-copy-line="${esc(t)}" aria-label="한 줄 복사" title="한 줄 복사">${ICO_COPY}</button>`;
}
/* ───── 🗓️ 스케쥴 등록/해제 토글 버튼 (2026-12-30) — 도착·출발 카드에서 1탭 등록
   · 저장 위치: localStorage["ke_sched_fids"] (SCHED 블록의 schedFids와 같은 키 · 단일 편명만 저장 · 짝편 아님)
   · SCHED 블록(let schedFids)보다 renderCard가 먼저 돌 수 있어 읽기는 저장소를 직접 본다.
   · 토글 쓰기·화면 갱신은 SCHED 블록의 toggleSchedFidFromCard()가 schedFids·저장소를 함께 맞춘다. */
const SCHED_CARD_LS_KEY = "ke_sched_fids";
const ICO_CAL_PLUS = '<svg class="glyph" aria-hidden="true" focusable="false"><use href="#glyph-cal-plus"></use></svg>';
const ICO_CAL_CHECK = '<svg class="glyph" aria-hidden="true" focusable="false"><use href="#glyph-cal-check"></use></svg>';
function isSchedFidOn(fid) {
  const nf = normFid(fid);
  if (!nf) return false;
  try {
    const raw = localStorage.getItem(SCHED_CARD_LS_KEY);
    if (!raw) return false;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return false;
    for (let i = 0; i < arr.length; i++) { if (normFid(arr[i]) === nf) return true; }
  } catch (e) {}
  return false;
}
function schedToggleBtnHtml(fid, opts) {
  const nf = normFid(fid);
  if (!nf || !/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf)) return "";
  const on = isSchedFidOn(nf);
  const extra = (opts && opts.cls) ? " " + opts.cls : "";
  const disp = fmtFid4(nf);
  const aria = on ? (disp + " 스케쥴에서 빼기") : (disp + " 스케쥴에 등록");
  const tip = on ? "스케쥴 해제" : "스케쥴 등록";
  return `<button class="sched-toggle-btn${extra}${on ? " on" : ""}" type="button" data-sched-toggle="${esc(nf)}" aria-pressed="${on ? "true" : "false"}" aria-label="${esc(aria)}" title="${tip}">${on ? ICO_CAL_CHECK : ICO_CAL_PLUS}</button>`;
}
function updateSchedToggleButtons(fid, on) {
  const nf = normFid(fid);
  if (!nf) return;
  let btns = [];
  try { btns = document.querySelectorAll("[data-sched-toggle]"); } catch (e) { btns = []; }
  for (let i = 0; i < btns.length; i++) {
    const b = btns[i];
    if (normFid(b.getAttribute("data-sched-toggle") || "") !== nf) continue;
    b.classList.toggle("on", !!on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    const disp = fmtFid4(nf);
    b.setAttribute("aria-label", on ? (disp + " 스케쥴에서 빼기") : (disp + " 스케쥴에 등록"));
    b.setAttribute("title", on ? "스케쥴 해제" : "스케쥴 등록");
    if (b.innerHTML !== (on ? ICO_CAL_CHECK : ICO_CAL_PLUS)) b.innerHTML = on ? ICO_CAL_CHECK : ICO_CAL_PLUS;
  }
}
/* 한 줄 복사 문자열 — 도착: KE498(DEL) 06:00→05:56 T2 236 · HL7207(789) · GGK 하기 · 착륙
   없는 필드는 생략, 예정과 변경이 같으면 시각 하나만, 구 OZ 편명이 있으면 편명 뒤에 (구 OZ101). */
function buildCopyLine(it) {
  if (!it || typeof it !== "object") return "";
  const fidRaw = String(it.f || "");
  if (!fidRaw) return "";
  const ap = String(it.ap || "").trim().toUpperCase();
  let head = fmtFid4(fidRaw) + (ap ? "(" + ap + ")" : "");
  const oldOz = oldOzFidFor(fidRaw);
  if (oldOz) head += " (구 " + fmtFid4(oldOz) + ")";
  const front = [head];
  const s4 = /^\d{4}$/.test(String(it.s || "")) ? String(it.s) : "";
  const e4 = /^\d{4}$/.test(String(it.e || "")) ? String(it.e) : "";
  let timeTxt = "";
  if (s4 && e4 && s4 !== e4) timeTxt = fmtTime(s4) + "→" + fmtTime(e4);
  else if (e4) timeTxt = fmtTime(e4);
  else if (s4) timeTxt = fmtTime(s4);
  if (timeTxt) front.push(timeTxt);
  const tg = [String(it.t || "").trim(), String(it.g || "").trim()].filter(Boolean).join(" ");
  if (tg) front.push(tg);
  const rest = [];
  const reg = String(it.reg || "").trim();
  const sub = String(it.sub || "").trim();
  if (reg || sub) rest.push(reg && sub ? reg + "(" + sub + ")" : (reg || sub));
  const isKE = !!normKeFid(fidRaw);
  /* 2027-01-01 사용자 지시: 국내선편도 모두 KE 하기 — 복사 한 줄에도 똑같이 넣는다 */
  if (isKE) rest.push(isGgkFlight(fidRaw, ap, "") ? "GGK 하기" : "KE 하기");
  const r = String(it.r || "").trim();
  if (r) rest.push(r);
  return front.join(" ") + (rest.length ? " · " + rest.join(" · ") : "");
}
/* 실시간 정보가 없는 노선 카드용 최소 복사 문자열 */
function buildCopyLineFromRoute(r, dispFlight) {
  if (!r) return "";
  const flight = String(dispFlight || r.flight || "");
  if (!flight) return "";
  const legs = splitFlightPair(flight);
  const fid = legs.length ? legs[0] : flight;
  const ap = String(r.iata || "").trim().toUpperCase();
  let head = fmtRouteFid4(flight) + (ap ? "(" + ap + ")" : "");
  const oldOz = oldOzFidFor(fid);
  if (oldOz) head += " (구 " + fmtFid4(oldOz) + ")";
  const rest = [];
  if (normKeFid(fid)) rest.push(isGgkFlight(fid, ap, r.region || "") ? "GGK 하기" : "KE 하기");
  return head + (rest.length ? " · " + rest.join(" · ") : "");
}
/* 하기 탭 카드용 — 실시간 편은 buildCopyLine, 주간편(미운항 포함)은 운항 상태를 덧붙인다 */
function buildCopyLineHagi(it, live, off, days) {
  let t = buildCopyLine(it);
  if (!live) t += " · " + (off ? ("오늘 미운항" + (days ? "(" + days + ")" : "")) : "오늘 운항 예정");
  return t;
}
/* 클립보드 복사 — navigator.clipboard 우선, 미지원·실패 시 textarea + execCommand 폴백.
   성공하면 토스트 '복사됨!' + 버튼 잠깐 ✓. */
function copyFlightLine(text, btnEl, onDone) {
  const txt = String(text || "");
  if (!txt) return;
  let restored = false;
  const done = () => {
    if (restored) return;
    restored = true;
    showToast("복사됨!");
    try { if (typeof onDone === "function") onDone(); } catch (eOn) {}
    if (btnEl && btnEl.classList) {
      try {
        btnEl.classList.add("copied");
        if (!btnEl.__copyHtml) btnEl.__copyHtml = btnEl.innerHTML || ICO_COPY;
        btnEl.innerHTML = ICO_CHECK;
        setTimeout(() => {
          try {
            btnEl.classList.remove("copied");
            if (btnEl.innerHTML === ICO_CHECK) btnEl.innerHTML = btnEl.__copyHtml || ICO_COPY;
          } catch (e) {}
        }, 1200);
      } catch (e) {}
    }
  };
  const fallback = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.left = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      try { ta.focus(); } catch (e0) {}
      try { ta.select(); } catch (e1) {}
      try { if (ta.setSelectionRange) ta.setSelectionRange(0, txt.length); } catch (e2) {}
      let ok = false;
      try { ok = !!(document.execCommand && document.execCommand("copy")); } catch (e3) { ok = false; }
      try { document.body.removeChild(ta); } catch (e4) {}
      if (ok) done();
      else showToast("복사 실패 · 길게 눌러 선택해 주세요");
    } catch (e5) {
      showToast("복사 실패");
    }
  };
  try {
    if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      const p = navigator.clipboard.writeText(txt);
      if (p && typeof p.then === "function") p.then(done, fallback);
      else done();
      return;
    }
  } catch (e6) {}
  fallback();
}
/* ==== COPY-LINE BLOCK-END ==== */

/* #favList(즐겨찾기 목록)에 카드를 그리는 중인지 — 이때만 카드에 개별 삭제 버튼을 붙인다 */
function renderCard(r) {
  /* 2026-12-30: 즐겨찾기(알림·별) 방향 필터(도착/출발)도 출도착 탭과 같은 방향 모드로 카드를 그린다 —
     도착 모드는 도착 다리 단일 편명(KE914), 출발 모드는 출발 다리 단일 편명(KE913), 전체(ALL)는 기존처럼 짝편 그대로. */
  const cardDir = cardRenderDir();
  const durText = flightDurForDir(r.origin, r.iata, cardDir);
  const memo = getNote(r.id);
  const isEditing = editingNoteId === r.id;
  const isDirTab = (activeTab === "arr" || activeTab === "dep");
  const spec = isDirTab ? parseSpecificFlightQuery(elQ.value) : null;
  const side = spec ? getSpecificSide(r, spec) : null;
  /* 도착·출발 탭 카드와 즐겨찾기 방향(도착/출발) 카드는 각자 자기 방향 편명 1개만 기재 — 도착(A)은 도착 다리(KE740), 출발(D)은 출발 다리(KE739).
     구 OZ(oldFlight) 표기도 같은 다리만 짝지어 old-route 줄에 그대로 노란 계열로 유지한다(구 OZ 변경 배지·하기·노선 태그는 무변경).
     즐겨찾기(알림·별의 watch/fav) 전체 모드 카드는 도착·출발 두 줄을 한 카드에 담으므로 짝편 제목 그대로 둔다. */
  let dispFlight = side ? side.flight : r.flight;
  let dispOld = side ? side.oldFlight : r.oldFlight;
  if (!side && cardDir) {
    const dirLeg = pickDirFlightLeg(r.flight, r.oldFlight, cardDir);
    dispFlight = dirLeg.flight;
    dispOld = dirLeg.old;
  }
  /* ⭐ 즐겨찾기 상태·대상 — 2026-12-30부터 단일 편명(fid)만 저장·표시한다.
     · 짝편(KE913/914)으로 보이는 카드(예전 노선 즐겨찾기)만 예전처럼 노선 id로 토글한다.
     · 도착 탭 카드(KE914) → fav:KE914, 출발 탭 카드(KE913) → fav:KE913 하나만 저장. */
  const dispLegs = splitFlightPair(dispFlight);
  const isPairCard = dispLegs.length === 2;
  const dispFid = isPairCard ? "" : normFid(dispFlight);
  const favTarget = isPairCard ? r.id : dispFid;
  const saved = isPairCard ? isFav(r.id) : isFavFid(dispFid);
  const favChgSt = saved ? getFavChangeState() : null;
  const favChgOn = saved && !!(isPairCard ? (favChgSt.routes && favChgSt.routes[r.id]) : (favChgSt.fids && favChgSt.fids[dispFid]));
  let liveItems = getLiveForRoute(r, spec);
  if (cardDir === "A") {
    liveItems = liveItems.filter(it => it.d === "A").slice().sort((a, b) => {
      const ta = (a.e && /^\d{4}$/.test(a.e)) ? a.e : (a.s || "9999");
      const tb = (b.e && /^\d{4}$/.test(b.e)) ? b.e : (b.s || "9999");
      return ta.localeCompare(tb) || String(a.f || "").localeCompare(String(b.f || ""));
    });
  } else if (cardDir === "D") liveItems = liveItems.filter(it => it.d === "D");
  if (isDirTab && selectedKind === "WATCH" && !spec) {
    const wOnly = liveItems.filter(it => isWatchedFid(it.f));
    if (wOnly.length) liveItems = wOnly;
  }
  if (isDirTab && delayedOnly) liveItems = liveItems.filter(it => isDelayedLive(it));
  /* ⏱ '지금' 점프용 — 오늘 도착·출발 카드의 이착륙 시각(변경 e 우선, 없으면 예정 s). 전날 연결편(_isPrevDay)은 제외 */
  const nowTimes = [];
  if (isDirTab) {
    const seenNowT = {};
    for (let i = 0; i < liveItems.length; i++) {
      const it = liveItems[i];
      if (!it || it._isPrevDay) continue;
      const tRaw = (it.e && /^\d{4}$/.test(String(it.e))) ? String(it.e) : ((it.s && /^\d{4}$/.test(String(it.s))) ? String(it.s) : "");
      if (!/^\d{4}$/.test(tRaw) || seenNowT[tRaw]) continue;
      seenNowT[tRaw] = 1;
      nowTimes.push(tRaw);
    }
  }
  const nowTimesAttr = nowTimes.length ? ` data-now-times="${nowTimes.join(",")}"` : "";
  const wxSource = liveItems.find(it => it && it.wx);
  const wxHtml = weatherBadgeHtml(wxSource);
  /* ⑥ 운항요일 배지 — 사용자 확정: '출발' 탭과 '노선' 탭에만 표시(외항사 포함 운항요일 데이터가 있으면).
     출발 탭은 날씨(현지 기상) 배지 바로 옆, 날씨가 없어도 같은 줄(route-line)에 그대로 표시. 도착 탭·알림·별 등에는 표시하지 않는다. */
  let routeDowHtml = "";
  if (activeTab === "dep") {
    const seenDow = {};
    routeDowHtml = liveItems.map(it => (it && !it._isPrevDay) ? dowBadgeHtml(it.f, it.d) : "").filter(h => {
      if (!h || seenDow[h]) return false;
      seenDow[h] = true;
      return true;
    }).join("");
  }
  /* ⑦ 출발 90분 이하 빨간 깜빡임 — 출발편 카드 자체(기존) + 그 직전 도착 연결편(next 이 오늘 urgent 출발).
     · 오늘(liveData) 기준, 판정은 isDepUrgentLive / isNextDepUrgentLive 단일 소스 재사용.
     · 1·2일 전/후 미리보기 날짜는 renderPreview(pvCardHtml)를 타므로 여기서는 오늘만 적용한다.
     · 알림·별 탭(실시간 알림·즐겨찾기)도 오늘 실시간 데이터이므로 같은 규칙을 적용한다. */
  const depUrgentToday = (activeTab === "arr" || activeTab === "dep") ? !pvIsPreview() : (activeTab === "watch" || activeTab === "fav");
  const depUrgent = depUrgentToday && liveItems.some(it => it && (it.d === "D" ? isDepUrgentLive(it) : (it.d === "A" ? isNextDepUrgentLive(it.next) : false)));
  const depCandTimes = depUrgentToday ? liveItems.filter(it => it && it.d === "D" && !it._isPrevDay && !/출발|결항|회항/.test(String(it.r || ""))).map(it => (it.e && /^\d{4}$/.test(it.e)) ? it.e : ((it.s && /^\d{4}$/.test(it.s)) ? it.s : "")).filter(t => /^\d{4}$/.test(t)) : [];
  const nextArrFids = depUrgentToday ? liveItems.filter(it => it && it.d === "A" && isNextDepToday(it.next)).map(it => normFid(it.f)).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i) : [];
  const galleyFirst = liveItems[0] || null;
  const galleyBtn = galleyJumpBtnHtml({ fid: (galleyFirst && galleyFirst.f) || dispFlight, reg: (galleyFirst && galleyFirst.reg) || "", sub: (galleyFirst && galleyFirst.sub) || "", cls: "card-galley-jump" });
  const otherMeta = OTHER_AIRLINES[r.kind];
  const isDomRoute = (r.kind === "DOM" || isDomesticLive({ x: r.x, ap: r.iata }));
  const badgeHtml = otherMeta
    ? `<span class="badge ${otherMeta.cls}">${esc(otherMeta.name)}</span>`
    : (isDomRoute
        ? '<span class="badge badge-dom">국내선</span>'
        : (r.kind === "OZ"
            ? '<span class="badge badge-oz">구 OZ 변경</span>'
            : '<span class="badge badge-ke">기존 KE</span>'));
  const oldHtml = dispOld
    ? `<div class="old-route"><span>${esc(fmtRouteFid4(dispOld))}</span><svg class="glyph glyph-sm" aria-hidden="true"><use href="#glyph-arrow-right"></use></svg><span>${esc(fmtRouteFid4(dispFlight))}</span></div>`
    : "";
  const noteDisplay = r.note
    ? r.note.replace(/^구\s*OZ\d+(?:\/\d+)?\s*·?\s*/, "").trim()
    : "";
  const copySrcIt = liveItems.find(it => it && !it._isPrevDay) || liveItems[0] || null;
  const copyText = copySrcIt ? buildCopyLine(copySrcIt) : buildCopyLineFromRoute(r, dispFlight);
  /* ⭐ 즐겨찾기 목록(#favList) 카드에만 개별 삭제 버튼 — 다른 탭 카드에는 붙지 않는다.
     지우는 키는 이 카드의 저장 키(단일 편명 fid 또는 예전 노선 키) */
  const favDelKey = favRenderEntry ? favRenderEntry.suffix : favTarget;
  const favDelBtnHtml = favListRendering
    ? `<button class="fav-del-btn" type="button" data-fav-del="${esc(favDelKey)}" aria-label="${esc(fmtRouteFid4(dispFlight))} 즐겨찾기에서 삭제">삭제</button>`
    : "";

  let memoArea = "";
  if (isEditing) {
    memoArea = `<div class="note-editor" data-editor="${esc(r.id)}">
      <textarea class="note-textarea" id="noteInput" placeholder="예: 2터미널 · 주기장 231 · 주의사항">${esc(memo)}</textarea>
      <div class="note-editor-actions">
        ${memo ? `<button class="note-act note-act-del" type="button" data-note-del="${esc(r.id)}">삭제</button>` : ""}
        <button class="note-act" type="button" data-note-cancel="1">닫기</button>
        <button class="note-act note-act-save" type="button" data-note-save="${esc(r.id)}">저장</button>
      </div>
    </div>`;
  } else if (memo) {
    memoArea = `<div class="note-box" data-note-open="${esc(r.id)}" role="button" tabindex="0" aria-label="메모 수정">${esc(memo)}</div>`;
  }

  return `<article class="item${favListRendering ? " fav-card" : ""}${depUrgent ? " card-dep-urgent" : ""}"${depCandTimes.length ? ` data-dep-times="${depCandTimes.join(",")}"` : ""}${nextArrFids.length ? ` data-next-arr="${esc(nextArrFids.join(","))}"` : ""}${nowTimesAttr}>
    <div class="item-top">
      <div class="flight-main">
        <div class="flight-row">
          ${dispFid ? `<span class="flight-code${chgFidHas(dispFid) ? " has-chg" : ""}" data-fid-chg="${esc(dispFid)}" role="button" tabindex="0" aria-label="${esc(fmtRouteFid4(dispFlight))} 기종·AC 변경 기록 보기">${esc(fmtRouteFid4(dispFlight))}${chgDotHtml(dispFid)}</span>` : `<span class="flight-code">${esc(fmtRouteFid4(dispFlight))}</span>`}
          ${badgeHtml}
          ${copyBtnHtml(copyText, "copy-btn-sm")}
        </div>
        ${oldHtml}
        ${getCardHagiRowHtml(r, dispFlight, side)}
      </div>
      <div class="card-actions">
        ${(isDirTab && dispFid) ? schedToggleBtnHtml(dispFid) : ""}
        <button class="watch-btn ${isRouteWatched(r) ? "watching" : ""}" type="button" data-watch-route="${esc(r.id)}" aria-label="${isRouteWatched(r) ? "관심편 알림 해제" : "관심편 알림 등록"}">${isRouteWatched(r) ? ICO_BELL : ICO_BELL_OFF}</button>
        <button class="memo-btn ${memo ? "has-note" : ""}" type="button" data-note-open="${esc(r.id)}" aria-label="${memo ? "메모 수정" : "메모 추가"}">
          <svg class="glyph glyph-sm" aria-hidden="true"><use href="#glyph-pencil"></use></svg>
        </button>
      </div>
    </div>
    <div class="route-line">
      ${routeDirLineHtml(r.origin, r.dest, r.iata, cardDir === "A")}
      ${durText ? `<span class="dur-pill" title="기상·항로에 따라 달라질 수 있는 평균 예정 비행시간">${esc(durText)}</span>` : ""}
      ${wxHtml}
      ${routeDowHtml}
    </div>
    ${renderLiveBlock(liveItems) || (galleyBtn ? `<div class="live-box live-box-jump"><div class="live-ac-row">${galleyBtn}</div></div>` : "")}
    <div class="meta-line">
      <span class="meta-note">${noteDisplay ? esc(noteDisplay) : esc(r.section)}</span>
      <span class="meta-region">${esc(r.region)}</span>
    </div>
    ${memoArea}
  </article>`;
}

function render() {
  if (activeTab === "route") { renderRouteTab(); return; }
  if (activeTab === "sched") {
    renderSchedTab();
    renderWatchTab();
    return;
  }
  if (activeTab === "watch" || activeTab === "fav") {
    renderWatchTab();
    return;
  }
  /* 내일·모레 미리보기 — '오늘'이면 아래 기존 경로를 100% 그대로 탄다 */
  if ((activeTab === "arr" || activeTab === "dep") && pvIsPreview()) { renderPreview(); return; }
  pvSyncModeUI();
  try { arrdepSyncViewSwitchUI(); } catch (eLv) {}
  const rows = getFiltered();
  elClear.classList.toggle("show", elQ.value.length > 0);
  const isArrTab = activeTab === "arr";
  const isDepTab = activeTab === "dep";
  const label = activeTab === "fav" ? "즐겨찾기 " : isArrTab ? `<span class="dir-dot" aria-hidden="true"></span>도착 ` : isDepTab ? `<span class="dir-dot" aria-hidden="true"></span>출발 ` : "조회 결과 ";
  if (elCount) {
    elCount.classList.toggle("dir-arr", isArrTab);
    elCount.classList.toggle("dir-dep", isDepTab);
    elCount.innerHTML = label + `<strong>${rows.length}</strong>건`;
  }

  if (!rows.length) {
    if (activeTab === "fav") {
      elList.innerHTML = `<div class="empty"><strong>저장된 즐겨찾기가 없어요</strong>편명 조회 화면에서 별 모양을 누르면 여기에 모여요.</div>`;
    } else if (activeTab === "memo") {
      elList.innerHTML = `<div class="empty"><strong>저장된 메모가 없어요</strong>편명 카드의 연필 아이콘을 눌러 간단한 메모를 남겨 보세요.</div>`;
    } else {
      elList.innerHTML = `<div class="empty"><strong>일치하는 노선이 없어요</strong>예: OZ202, KE015, 202, LAX, 하네다, 방콕처럼 입력해 보세요.</div>`;
    }
    return;
  }

  const lvListOn = arrdepIsListMode();
  elList.innerHTML = lvListOn ? rows.map(lvTodayRowHtml).join("") : rows.map(renderCard).join("");
  if (editingNoteId) {
    const inp = document.getElementById("noteInput");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  }
}


function updateClear() {
  if (elClear) elClear.classList.toggle("show", elQ.value.length > 0);
}

function getAllLiveItems() {
  if (!liveData) return [];
  if (liveData.flights) return Object.values(liveData.flights);
  return [...(liveData.arr || []), ...(liveData.dep || [])];
}

function switchTab(tab, arg) {
  let trackArg = "";
  /* 2026-12-30 통합: '알림·별'(watch) · '즐겨찾기'(fav) 탭은 스케쥴 탭으로 합쳤다 —
     예전에 저장된 탭(sessionStorage)·남은 호출은 모두 'sched'로 보낸다. */
  if (tab === "watch" || tab === "fav") tab = "sched";
  if (tab === "track") {
    // 통합 전 '위치' 탭 호출 호환 — 이동·위치 탭의 맨 위 실시간 위치 조회로 연결
    tab = "move";
    if (arg) trackArg = (typeof arg === "object") ? String(arg.fid || arg.query || "") : String(arg);
  } else if (tab === "move" && arg) {
    trackArg = (typeof arg === "object") ? String(arg.fid || arg.query || "") : String(arg);
  }
  if (tab === "search") {
    const qv = (elQ && elQ.value || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const found = qv ? getAllLiveItems().find(it => String(it.f || "").toUpperCase() === qv || String(it.f || "").toUpperCase().replace(/^KE0+/, "KE") === qv.replace(/^KE0+/, "KE")) : null;
    tab = (found && found.d === "D") ? "dep" : "arr";
  }
  if (tab === "galley") {
    // 통합 전 '갤리' 탭 호출 호환 — 기종·갤리 탭의 '도면 있음' 필터로 연결
    tab = "ac";
    selectedGalley = "GALLEY";
  }
  // 사용자가 다른 탭을 직접 눌러 옮겨 가면 점프 복귀 상태(히스토리·복귀 바)를 깔끔히 해제한다
  if (!tabJumpBusy && !keRestoringTab && tabJumpStack.length) {
    const topJump = tabJumpStack[tabJumpStack.length - 1];
    if (topJump && topJump.targetTab !== tab) keClearTabJumpHistory();
  }
  activeTab = tab;
  /* 2027-01-02 지시: 스케쥴 탭일 때만 상단 고정 헤더(히어로·배너·시계·날씨·라이브바) 숨김 → 세로 공간 확보. 다른 탭은 즉시 복원, 탭 메뉴는 그대로 */
  try { document.body.classList.toggle("is-sched-tab", tab === "sched"); } catch (eSchedHdr) {}
  keSaveActiveTab(tab);
  /* 도착·출발 탭은 저마다 고른 날짜(ke_arr_day / ke_dep_day)로 — 새 세션이면 둘 다 '오늘' 기본 */
  if (typeof pvSyncActiveDayForTab === "function") pvSyncActiveDayForTab(tab);
  if (!keRestoringTab) keResetSavedScroll();
  editingNoteId = null;
  const elTabHagi = document.getElementById("tabHagi");
  const elHagiSection = document.getElementById("hagiSection");
  const elTabMove = document.getElementById("tabMove");
  const elMoveSection = document.getElementById("moveSection");
  const elTabWatch = document.getElementById("tabWatch");
  const elWatchSection = document.getElementById("watchSection");
  const elTabSched = document.getElementById("tabSched");
  const elSchedSection = document.getElementById("schedSection");
  const elFavSection = document.getElementById("favSection");
  const elTabAc = document.getElementById("tabAc");
  const elAcSection = document.getElementById("acSection");
  const elTabChecklist = document.getElementById("tabChecklist");
  const elChecklistSection = document.getElementById("checklistSection");
  const elTabCafe = document.getElementById("tabCafe");
  const elCafeSection = document.getElementById("cafeSection");
  const elTabRoute = document.getElementById("tabRoute");
  const elRouteSection = document.getElementById("routeSection");
  const elResultBar = document.querySelector(".wrap > .result-bar");
  const isDirTab = (tab === "arr" || tab === "dep");
  if (elTabArr) {
    elTabArr.classList.toggle("active", isDirTab);
    elTabArr.setAttribute("aria-selected", String(isDirTab));
  }
  syncDirSwitchUI();
  if (typeof arrdepSyncViewSwitchUI === "function") arrdepSyncViewSwitchUI();
  if (elTabHagi) {
    elTabHagi.classList.toggle("active", tab === "hagi");
    elTabHagi.setAttribute("aria-selected", String(tab === "hagi"));
  }
  if (elTabMove) {
    elTabMove.classList.toggle("active", tab === "move");
    elTabMove.setAttribute("aria-selected", String(tab === "move"));
  }
  const isUnifiedTab = false;  /* 2026-12-30: 알림·별 통합 탭 제거 — 스케쥴 탭이 🔔 실시간 알림까지 함께 보여 준다 */
  if (elTabWatch) {
    elTabWatch.classList.toggle("active", isUnifiedTab);
    elTabWatch.setAttribute("aria-selected", String(isUnifiedTab));
  }
  if (elTabSched) {
    elTabSched.classList.toggle("active", tab === "sched");
    elTabSched.setAttribute("aria-selected", String(tab === "sched"));
  }
  if (elTabAc) {
    elTabAc.classList.toggle("active", tab === "ac");
    elTabAc.setAttribute("aria-selected", String(tab === "ac"));
  }
  if (elTabChecklist) {
    elTabChecklist.classList.toggle("active", tab === "checklist");
    elTabChecklist.setAttribute("aria-selected", String(tab === "checklist"));
  }
  if (elTabCafe) {
    elTabCafe.classList.toggle("active", tab === "cafe");
    elTabCafe.setAttribute("aria-selected", String(tab === "cafe"));
  }
  if (elTabRoute) {
    elTabRoute.classList.toggle("active", tab === "route");
    elTabRoute.setAttribute("aria-selected", String(tab === "route"));
  }
  if (elTabMemo) {
    elTabMemo.classList.toggle("active", tab === "memo");
    elTabMemo.setAttribute("aria-selected", String(tab === "memo"));
  }
  elSearchSection.style.display = (tab === "arr" || tab === "dep") ? "" : "none";
  if (elRouteSection) elRouteSection.style.display = tab === "route" ? "" : "none";
  if (elHagiSection) elHagiSection.style.display = tab === "hagi" ? "" : "none";
  if (elMoveSection) elMoveSection.style.display = tab === "move" ? "" : "none";
  if (elWatchSection) elWatchSection.style.display = tab === "sched" ? "" : "none";
  if (elSchedSection) elSchedSection.style.display = tab === "sched" ? "" : "none";
  if (elFavSection) elFavSection.style.display = "none";
  if (elAcSection) elAcSection.style.display = tab === "ac" ? "" : "none";
  if (elChecklistSection) elChecklistSection.style.display = tab === "checklist" ? "" : "none";
  if (elCafeSection) elCafeSection.style.display = tab === "cafe" ? "" : "none";
  const hideMain = (tab === "route" || tab === "hagi" || tab === "move" || tab === "ac" || tab === "checklist" || tab === "cafe" || tab === "sched" || isUnifiedTab);
  if (elResultBar) elResultBar.style.display = hideMain ? "none" : "";
  elList.style.display = hideMain ? "none" : "";
  if (tab === "route") renderRouteTab();
  else if (tab === "hagi") renderHagiTab();
  else if (tab === "move") {
    renderMoveTab();
    if (trackArg) openTrackLookupFor(trackArg);
  }
  else if (tab === "ac") renderAc();
  else if (tab === "checklist") renderChecklistTab();
  else if (tab === "sched") {
    /* 스케쥴 탭 = 위: 좌 도착 · 우 출발 보드(#schedSection) / 아래: 🔔 실시간 알림(#watchSection) */
    renderSchedTab();
    renderWatchTab();
    try { if (typeof window.__mrOnSchedTab === "function") window.__mrOnSchedTab(); } catch (eMrTab) {}
  }
  else render();
  if (tab === "cafe" && typeof window.__cafeOnTabOpen === "function") window.__cafeOnTabOpen();
  updateJumpBackBar();
  updateScrollNav();
}

function scrollToFavSection() {
  const target = document.getElementById("favSection");
  if (target && typeof target.scrollIntoView === "function") {
    try { target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    catch (err) { try { target.scrollIntoView(); } catch (e2) {} }
  }
}

// 검색 입력란: 모바일 키보드 돋보기/엔터 → 조회 즉시 실행 + 키보드 닫기
function bindSearchEnter(input, runFn) {
  if (!input) return;
  let enterHandledAt = 0;
  const run = () => {
    try { runFn(); } finally {
      try { input.blur(); } catch (err) {}
    }
  };
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.keyCode === 13) {
      e.preventDefault();
      enterHandledAt = Date.now();
      run();
    }
  });
  input.addEventListener("search", e => {
    if (Date.now() - enterHandledAt < 500) return;
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    run();
  });
}

// Events
elQ.addEventListener("input", render);
bindSearchEnter(elQ, render);

elClear.addEventListener("click", () => {
  elQ.value = "";
  elQ.focus();
  render();
});

elSearchBtn.addEventListener("click", () => {
  elQ.blur();
  render();
});

if (elTabArr) elTabArr.addEventListener("click", () => switchTab(activeTab === "dep" ? "dep" : "arr"));
if (elDirSwitchArr) elDirSwitchArr.addEventListener("click", () => switchTab("arr"));
if (elDirSwitchDep) elDirSwitchDep.addEventListener("click", () => switchTab("dep"));
const elTabHagiBtn = document.getElementById("tabHagi");
if (elTabHagiBtn) elTabHagiBtn.addEventListener("click", () => switchTab("hagi"));
const elTabMoveBtn = document.getElementById("tabMove");
if (elTabMoveBtn) elTabMoveBtn.addEventListener("click", () => switchTab("move"));

let moveDirFilter = "ALL"; // ALL | A | D
let moveFilter = "ALL"; // ALL | MOVE | REMOTE
let moveQuery = "";

function isRemoteStand(st) {
  return String(st || "").trim().toUpperCase().endsWith("R");
}

function getStandMove(it) {
  if (!it) return null;
  if (it._isPrevDay) return null; // 전날 도착 합성 카드에는 어제 주기장↔오늘 주기장 이동 배지를 붙이지 않는다
  if (it.d === "A" && it.next) {
    const aSt = String(it.st || it.g || "").trim();
    const nSt = String(it.next.st || it.next.g || "").trim();
    if (!aSt || !nSt || aSt === nSt) return null;
    return {
      dir: "next",
      from: aSt,
      to: nSt,
      otherF: it.next.f,
      otherDay: it.next.day || "",
      otherTime: it.next.e || it.next.s || "",
      nextF: it.next.f,
      nextDay: it.next.day || "",
      nextTime: it.next.e || it.next.s || ""
    };
  }
  if (it.d === "D" && it.prev) {
    const pSt = String(it.prev.st || it.prev.g || "").trim();
    const dSt = String(it.st || it.g || "").trim();
    if (!pSt || !dSt || pSt === dSt) return null;
    return {
      dir: "prev",
      from: pSt,
      to: dSt,
      otherF: it.prev.f,
      otherDay: it.prev.day || "",
      otherTime: it.prev.e || it.prev.s || "",
      nextF: "",
      nextDay: "",
      nextTime: ""
    };
  }
  return null;
}

function renderMoveTab() {
  const sumEl = document.getElementById("moveSummary");
  const listEl = document.getElementById("moveList");
  const clrEl = document.getElementById("moveSearchClear");
  if (clrEl) clrEl.style.display = moveQuery ? "" : "none";
  if (!sumEl || !listEl) return;
  if (!liveData || !liveData.flights) {
    sumEl.innerHTML = "";
    listEl.innerHTML = `<div class="empty"><strong>실시간 운항 정보가 없어요</strong>상단의 갱신 요청을 눌러 먼저 불러와 주세요.</div>`;
    return;
  }
  const qNorm = moveQuery.trim().toUpperCase().replace(/\s+/g, "");
  const rows = [];
  for (const it of Object.values(liveData.flights)) {
    const st = String(it.st || it.g || "").trim();
    const mv = getStandMove(it);
    const rem = isRemoteStand(st);
    if (!mv && !rem) continue;
    if (moveDirFilter !== "ALL" && it.d !== moveDirFilter) continue;
    if (moveFilter === "MOVE" && !mv) continue;
    if (moveFilter === "REMOTE" && !rem) continue;
    if (moveFilter === "BX" && !String(it.f || "").toUpperCase().startsWith("BX")) continue;
    if (moveFilter === "RS" && !String(it.f || "").toUpperCase().startsWith("RS")) continue;
    if (qNorm) {
      const hay = [
        it.f || "",
        it.reg || "",
        st,
        it.t || "",
        it.nm || "",
        it.ap || "",
        mv ? `${mv.from} ${mv.to} ${mv.otherF || ""}` : ""
      ].join(" ").toUpperCase();
      if (!hay.includes(qNorm)) continue;
    }
    const tStr = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s || "");
    const tMin = /^\d{4}$/.test(tStr) ? (Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2))) : 9999;
    const rank = qNorm ? flightSearchRank(qNorm, [it.f]) : 0;
    rows.push({ it, st, mv, rem, tStr, tMin, rank });
  }
  // 검색어가 있으면 편명 일치 우선(0 완전 · 1 접두/포함 · 2 그 외 필드), 없으면 기존 순수 시간순 그대로
  if (qNorm) rows.sort((a, b) => a.rank - b.rank || a.tMin - b.tMin || String(a.it.f).localeCompare(String(b.it.f)));
  else rows.sort((a, b) => a.tMin - b.tMin || String(a.it.f).localeCompare(String(b.it.f)));
  const mvCnt = rows.filter(r => r.mv).length;
  const rmCnt = rows.filter(r => r.rem).length;
  sumEl.innerHTML = `<span>총 <strong>${rows.length}</strong>건 (이동 ${mvCnt} · 리모트 ${rmCnt})</span>`;
  if (!rows.length) {
    listEl.innerHTML = `<div class="empty"><strong>해당하는 이동·리모트 편명이 없어요</strong></div>`;
    return;
  }
  listEl.innerHTML = rows.map(({ it, st, mv, rem, tStr }) => {
    const isArr = it.d === "A";
    const tFmt = /^\d{4}$/.test(tStr) ? `${tStr.slice(0, 2)}:${tStr.slice(2)}` : (tStr || "-");
    const dayStr = (liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
    const badges = [];
    if (mv) badges.push(`<span class="badge badge-move">이동 ${esc(mv.from)}→${esc(mv.to)}</span>`);
    if (rem) badges.push(`<span class="badge badge-remote">리모트</span>`);
    const rawMf = String(it.f || "").toUpperCase();
    const hagiB = rawMf.startsWith("BX")
      ? `<span class="badge badge-bx">에어부산</span>`
      : rawMf.startsWith("RS")
        ? `<span class="badge badge-rs">에어서울</span>`
        : "";
    const regTxt = String(it.reg || "").trim().toUpperCase();
    const isHlReg = /^HL\d{4}$/.test(regTxt);
    const hlBadge = isHlReg
      ? `<button class="hl-yellow-badge" type="button" data-reg-open="${esc(regTxt)}" aria-label="${esc(regTxt)} 2일간 이동경로 보기" aria-haspopup="dialog" aria-controls="regModal" title="눌러서 2일간 이동경로 보기">${esc(regTxt)}</button>`
      : "";
    const subParts = [];
    if (it.reg && !isHlReg) subParts.push(String(it.reg).trim());
    if (it.t) subParts.push(it.t);
    if (st && !mv) subParts.push(`주기장 ${st}`);
    if (mv && mv.otherF) {
      const nt = /^\d{4}$/.test(mv.otherTime) ? `${mv.otherTime.slice(0, 2)}:${mv.otherTime.slice(2)}` : mv.otherTime;
      const nd = mv.otherDay ? `${fmtDayKo(mv.otherDay)} ` : "";
      const when = (nd || nt) ? ` (${(nd + nt).trim()})` : "";
      const lbl = mv.dir === "prev" ? "직전" : "다음";
      subParts.push(`${lbl} ${fmtFid4(mv.otherF)}${when}`);
    }
    const rSt = String(it.r || "");
    const stCls = /지연/.test(rSt) ? "warn" : /결항|회항/.test(rSt) ? "bad" : /도착|착륙|출발|탑승/.test(rSt) ? "ok" : "";
    const trackTarget = String(it.f || it.reg || "").trim();
    return `<div class="move-card ${getArrCardCls(it.f, isArr, it.ap, "")}">
      <div class="move-card-main">
        <div class="hagi-time-col">
          ${dayStr ? `<div style="font-size:10px;color:var(--quiet);font-weight:700;line-height:1.1;margin-bottom:2px">${esc(dayStr)}</div>` : ""}
          <div class="hagi-time${isArr ? " arr-time-red" : ""}">${esc(tFmt)}</div>
          <div class="hagi-dir ${isArr ? "arr" : "dep"}">${isArr ? "도착" : "출발"}</div>
        </div>
        <div class="hagi-body">
          <div class="hagi-top">
            <span class="hagi-fid ${getArrFidCls(it.f, isArr, it.ap, "")}">${esc(fmtFid4(it.f))}</span>
            ${hlBadge}
            ${badges.join("")}
            ${getGalleySpecPill(it)}
            ${hagiB}
          </div>
          <div class="hagi-sub">${esc(subParts.join(" · "))}</div>
        </div>
        ${rSt ? `<span class="hagi-st ${stCls}">${esc(rSt)}</span>` : ""}
      </div>
      <button class="move-track-btn" type="button" data-move-track="${esc(trackTarget)}" aria-label="${esc(fmtFid4(it.f))} 실시간 위치 보기">위치 보기</button>
    </div>`;
  }).join("");
}

document.getElementById("moveSearchInput")?.addEventListener("input", e => {
  moveQuery = e.target.value || "";
  renderMoveTab();
});
bindSearchEnter(document.getElementById("moveSearchInput"), renderMoveTab);
document.getElementById("moveSearchClear")?.addEventListener("click", () => {
  const inp = document.getElementById("moveSearchInput");
  moveQuery = "";
  if (inp) { inp.value = ""; inp.focus(); }
  renderMoveTab();
});
document.getElementById("moveDirChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-move-dir]");
  if (!b) return;
  moveDirFilter = b.dataset.moveDir;
  document.querySelectorAll("[data-move-dir]").forEach(el => el.classList.toggle("active", el === b));
  renderMoveTab();
});
document.getElementById("moveFilterChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-move-filter]");
  if (!b) return;
  moveFilter = b.dataset.moveFilter;
  document.querySelectorAll("[data-move-filter]").forEach(el => el.classList.toggle("active", el === b));
  renderMoveTab();
});
document.getElementById("moveList")?.addEventListener("click", e => {
  /* 노란 HL 번호 배지 → 그 기체의 2일간(전일·오늘·익일) 이동경로 모달 */
  const regBtn = e.target.closest("[data-reg-open]");
  if (regBtn) {
    e.preventDefault();
    e.stopPropagation();
    openRegModal((regBtn.dataset && regBtn.dataset.regOpen) || regBtn.getAttribute("data-reg-open") || "");
    return;
  }
  const tBtn = e.target.closest("[data-move-track]");
  if (!tBtn) return;
  e.preventDefault();
  openTrackLookupFor(tBtn.dataset.moveTrack || "");
});

let hagiOwnerFilter = "ALL"; // ALL | GGK | KE | BX | RS
let hagiWinFilter = "ALL";   // 60 | 120 | ALL
let hagiDirFilter = "ALL";   // ALL | A | D
let hagiQuery = "";
/* ── 하기 탭 지역(권역) 필터 ──
   · 분류: 도착·출발 탭과 같은 ROUTES 공항별 region(미주·유럽·대양주·괌·몽골·중앙아·동남아·일본·중국·중화권),
     없으면 REGION_BY_IATA → "기타". 순서도 도착·출발 필터 드롭다운(지역)과 같은 순서를 쓴다.
   · 선택 상태는 sessionStorage에만 기억한다(localStorage는 건드리지 않는다). */
const HAGI_REGION_ORDER = ["미주", "유럽", "대양주·괌", "몽골·중앙아", "동남아", "일본", "중국·중화권"];
const HAGI_REGION_STORE_KEY = "hagiRegionFilter";
let hagiRegionFilter = "ALL";
try {
  const savedHagiRegion = sessionStorage.getItem(HAGI_REGION_STORE_KEY);
  if (savedHagiRegion) hagiRegionFilter = savedHagiRegion;
} catch (e) {}

let _regionByIataMap = null;
function getRegionByIata(iata) {
  const code = String(iata || "").trim().toUpperCase();
  if (!code) return "기타";
  if (!_regionByIataMap) {
    const m = Object.create(null);
    if (typeof ROUTES !== "undefined" && Array.isArray(ROUTES)) {
      for (const r of ROUTES) {
        if (r && r.iata && r.region && !m[r.iata]) m[r.iata] = r.region;
      }
    }
    _regionByIataMap = m;
  }
  return _regionByIataMap[code] || REGION_BY_IATA[code] || "기타";
}

/* 195편(KE_WEEK 도착편) 기준 지역별 건수 — 합은 항상 KE_WEEK.length(195) */
function hagiRegionCounts() {
  const cnt = Object.create(null);
  for (const p of KE_WEEK) {
    const rg = getRegionByIata(p.iata);
    cnt[rg] = (cnt[rg] || 0) + 1;
  }
  return cnt;
}
function hagiRegionOrder(cnt) {
  const order = HAGI_REGION_ORDER.filter(rg => cnt[rg] > 0);
  for (const rg of Object.keys(cnt)) {
    if (cnt[rg] > 0 && order.indexOf(rg) < 0) order.push(rg); // 순서 목록에 없는 지역도 빠뜨리지 않는다
  }
  return order;
}
let _hagiRegionChipBtns = [];
function buildHagiRegionChips() {
  const el = document.getElementById("hagiRegionChips");
  if (!el) return;
  const cnt = hagiRegionCounts();
  const list = ["ALL"].concat(hagiRegionOrder(cnt));
  if (list.indexOf(hagiRegionFilter) < 0) hagiRegionFilter = "ALL";
  el.innerHTML = list.map(rg => {
    const label = rg === "ALL" ? "전체" : rg;
    const n = rg === "ALL" ? KE_WEEK.length : (cnt[rg] || 0);
    const on = rg === hagiRegionFilter;
    return `<button class="hagi-chip${on ? " active" : ""}" type="button" data-hagi-region="${esc(rg)}" aria-pressed="${on ? "true" : "false"}">${esc(label)} <span class="rcnt">(${n})</span></button>`;
  }).join("");
  _hagiRegionChipBtns = [];
  try {
    const btns = (el.querySelectorAll ? el.querySelectorAll("[data-hagi-region]") : null) || [];
    for (let i = 0; i < btns.length; i++) _hagiRegionChipBtns.push(btns[i]);
  } catch (e) { _hagiRegionChipBtns = []; }
}
function syncHagiRegionChips() {
  if (!_hagiRegionChipBtns.length) { buildHagiRegionChips(); return; }
  for (const b of _hagiRegionChipBtns) {
    const on = ((b.dataset && b.dataset.hagiRegion) || "ALL") === hagiRegionFilter;
    b.classList.toggle("active", on);
    try { b.setAttribute("aria-pressed", on ? "true" : "false"); } catch (e) {}
  }
}

function nowKSTMinutes() {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    const hh = Number(parts.find(p => p.type === "hour")?.value || 0);
    const mm = Number(parts.find(p => p.type === "minute")?.value || 0);
    return hh * 60 + mm;
  } catch (e) {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }
}

function renderHagiTab() {
  const sumEl = document.getElementById("hagiSummary");
  const listEl = document.getElementById("hagiList");
  const clrEl = document.getElementById("hagiSearchClear");
  if (clrEl) clrEl.style.display = hagiQuery ? "" : "none";
  syncHagiRegionChips();
  if (!sumEl || !listEl) return;
  if (!liveData || !liveData.flights) {
    sumEl.innerHTML = "";
    listEl.innerHTML = `<div class="empty"><strong>실시간 운항 정보가 없어요</strong>상단의 갱신 요청을 눌러 먼저 불러와 주세요.</div>`;
    return;
  }
  const nowM = nowKSTMinutes();
  const winM = hagiWinFilter === "ALL" ? null : Number(hagiWinFilter);
  const qNorm = hagiQuery.trim().toUpperCase().replace(/\s+/g, "");
  const todayDow = kstTodayDow();
  const rows = [];
  const liveSeen = Object.create(null);
  // 1) 오늘 실시간 KE 도착편 — 기존과 똑같이 실시간 시각·상태·왕탑/편탑·ATLAS/KSSU 배지
  for (const it of Object.values(liveData.flights)) {
    if (it.d !== "A") continue;
    const rawF = String(it.f || "").toUpperCase();
    const fid = normKeFid(rawF);
    if (!fid) continue;
    liveSeen[fid] = true;
    const isGgk = isGgkFlight(fid, it.ap, "");
    if (hagiOwnerFilter === "GGK" && !isGgk) continue;
    if (hagiOwnerFilter === "KE" && isGgk) continue;
    if (hagiRegionFilter !== "ALL" && getRegionByIata(it.ap) !== hagiRegionFilter) continue;
    if (qNorm) {
      const acInfo = (it.reg && fid.startsWith("KE")) ? findAcByReg(it.reg) : null;
      const acHay = acInfo ? `${acInfo.ac} ${acInfo.ver}` : "";
      const oldOzF = oldOzFidFor(fid);
      const hay = `${rawF} ${fid} ${oldOzF}${oldOzF ? " 구" + oldOzF : ""} ${it.reg || ""} ${it.sub || ""} ${acHay} ${it.ap || ""} ${it.nm || ""}`.toUpperCase();
      if (!hay.includes(qNorm)) continue;
    }
    const tStr = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s || "");
    const tMin = /^\d{4}$/.test(tStr) ? (Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2))) : null;
    if (winM !== null) {
      if (tMin === null) continue;
      const diff = diffMinWrap(tMin, nowM);
      // Show slightly recent (-15m) up to +winM
      if (diff < -15 || diff > winM) continue;
    }
    const rank = qNorm ? flightSearchRank(qNorm, [it.f, fid, oldOzFidFor(fid)]) : 0;
    rows.push({ it, fid, isGgk, tStr, tMin: tMin ?? 9999, rank, live: true, off: false, days: "" });
  }
  // 2) 주간 예정 KE 도착 195편 중 오늘 실시간에 없는 편 — 오늘 미운항(요일 배지)으로 함께 표시
  for (const p of KE_WEEK) {
    const fid = normFid(p.in);
    if (liveSeen[fid]) continue;
    const dowInfo = getFlightDowInfo(fid, "A"); // liveData.dow_map(최신) 우선 → KE_WEEK 정적 기본값
    const dowDays = dowInfo ? dowInfo.days : p.inDays;
    const dowT = (dowInfo && /^\d{4}$/.test(dowInfo.t || "")) ? dowInfo.t : (p.inT || "");
    const opToday = !!(todayDow && String(dowDays || "").indexOf(todayDow) >= 0);
    // 시간대 필터(2시간 내·1시간 내)는 오늘 운항하는 편에만 적용 — 오늘 미운항 편은 '오늘 전체'에서만 보인다
    if (winM !== null) continue;
    const isGgk = isGgkFlight(fid, p.iata, "");
    if (hagiOwnerFilter === "GGK" && !isGgk) continue;
    if (hagiOwnerFilter === "KE" && isGgk) continue;
    if (hagiRegionFilter !== "ALL" && getRegionByIata(p.iata) !== hagiRegionFilter) continue;
    const apt = KE_AIRPORT_BY_IATA[p.iata] || null;
    const cityTxt = apt ? routeCityLabel(apt) : p.iata;
    const sub = p.sub || "";
    if (qNorm) {
      const aliasHay = apt ? `${apt.country || ""} ${apt.aptName || ""} ${(apt.alias || []).join(" ")}` : "";
      const oldOzF = oldOzFidFor(fid);
      const hay = `${fid} ${oldOzF}${oldOzF ? " 구" + oldOzF : ""} ${p.iata} ${cityTxt} ${sub} ${dowDays} ${aliasHay}`.toUpperCase();
      if (!hay.includes(qNorm)) continue;
    }
    const tStr = dowT;
    const tMin = /^\d{4}$/.test(tStr) ? (Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2))) : null;
    const it = { f: fid, d: "A", ap: p.iata, nm: cityTxt, sub: sub, s: tStr, e: tStr, r: "", reg: "", _weekOnly: true };
    const rank = qNorm ? flightSearchRank(qNorm, [fid, oldOzFidFor(fid)]) : 0;
    rows.push({ it, fid, isGgk, tStr, tMin: tMin ?? 9999, rank, live: false, off: !opToday, days: routeDaysLabel(dowDays) });
  }
  // 검색어가 있으면 편명 일치 우선(0 완전 · 1 접두/포함 · 2 그 외 필드), 없으면 기존 순수 시간순 그대로
  if (qNorm) rows.sort((a, b) => a.rank - b.rank || a.tMin - b.tMin || a.fid.localeCompare(b.fid));
  else rows.sort((a, b) => a.tMin - b.tMin || a.fid.localeCompare(b.fid));
  const winLbl = hagiWinFilter === "ALL" ? "오늘 전체" : `${Number(hagiWinFilter) / 60}시간 내`;
  const ownerMap = { ALL: "도착편 전체", GGK: "GGK 하기", KE: "KE 하기" };
  const ownerLbl = ownerMap[hagiOwnerFilter] || hagiOwnerFilter;
  const offCnt = rows.filter(r => r.off).length;
  const liveCnt = rows.length - offCnt;
  const cntNote = offCnt ? ` <span style="color:var(--quiet);font-weight:700">(오늘 운항 ${liveCnt} · 미운항 ${offCnt})</span>` : "";
  const regPart = hagiRegionFilter === "ALL" ? "" : ` · ${esc(hagiRegionFilter)}`;
  sumEl.innerHTML = `<span>${ownerLbl}${regPart} · ${winLbl} <strong>${rows.length}</strong>편${cntNote}</span>`;
  if (!rows.length) {
    listEl.innerHTML = `<div class="empty"><strong>해당 조건의 도착편이 없어요</strong>시간 범위를 <strong>오늘 전체</strong>로 넓혀 보세요.</div>`;
    return;
  }
  listEl.innerHTML = rows.map(({ it, fid, isGgk, tStr, live, off, days }) => {
    const tFmt = /^\d{4}$/.test(tStr) ? `${tStr.slice(0, 2)}:${tStr.slice(2)}` : (tStr || "-");
    const dayStr = (live && liveData && liveData.updated_at) ? fmtDayKo(String(liveData.updated_at).split(" ")[0]) : "";
    const hagiBadge = isGgk
      ? `<span class="badge badge-hagi-ggk" style="font-size:14px;padding:6px 12px;border-radius:8px;font-weight:800">GGK 하기</span>`
      : `<span class="badge badge-hagi-ke" style="font-size:14px;padding:6px 12px;border-radius:8px;font-weight:800">KE 하기</span>`;
    const acMatch = (it.reg && fid.startsWith("KE")) ? findAcByReg(it.reg) : null;
    const acText = acMatch ? `${acMatch.ac} (${acMatch.ver})` : (it.sub || "");
    const regText = it.reg || "";
    const fromCity = it.nm || "";
    const metaParts = [];
    if (fromCity || it.ap) {
      const fromIata = it.ap ? ` <span class="iata">${esc(it.ap)}</span>` : "";
      metaParts.push(`<span style="font-weight:800;color:#93C5FD">${esc(fromCity)}${fromIata} <svg class="glyph glyph-sm" aria-hidden="true" style="color:var(--faint);vertical-align:-2px"><use href="#glyph-plane"></use></svg> <span style="color:var(--quiet)">인천</span></span>`);
    }
    if (acText) metaParts.push(`<span style="font-weight:700;color:var(--ink)">${esc(acText)}</span>`);
    if (regText) metaParts.push(`<span role="button" tabindex="0" class="hagi-reg-link" data-reg-open="${esc(regText)}" aria-label="${esc(regText)} 기체 운항 동선 보기" style="font-family:'JetBrains Mono',Pretendard,monospace;font-weight:800;color:#FDE68A;cursor:pointer;text-decoration:underline dotted">${esc(regText)}</span>`);
    if (live && !/도착|착륙|결항|회항/.test(it.r || "") && /^\d{4}$/.test(tStr)) {
      const rawDur = FLIGHT_DUR["인천|" + (it.ap || "")] || "";
      const mRet = rawDur.match(/귀국\s*(약\s*[^·]+)/);
      const arrDur = mRet ? mRet[1].trim() : rawDur.trim();
      const mh = arrDur.match(/(\d+)\s*시간/);
      const mm = arrDur.match(/(\d+)\s*분/);
      const durMin = (mh ? Number(mh[1]) * 60 : 0) + (mm ? Number(mm[1]) : 0);
      const etaMin = Number(tStr.slice(0, 2)) * 60 + Number(tStr.slice(2));
      const remMin = diffMinWrap(etaMin, nowM);
      if (remMin > 0 && (durMin === 0 || remMin <= durMin)) {
        const rh = Math.floor(remMin / 60);
        const rm = remMin % 60;
        const remTxt = rh > 0 ? (rm > 0 ? `약 ${rh}시간 ${rm}분` : `약 ${rh}시간`) : `약 ${rm}분`;
        metaParts.push(`<span style="display:inline-flex;align-items:center;padding:2px 8px;border-radius:6px;background:rgba(14,165,233,0.22);border:1.5px solid #FFFFFF;color:#E0F2FE;font-weight:800;font-size:12.5px">남은 비행시간 ${esc(remTxt)}</span>`);
      }
    }
    const metaHtml = metaParts.length
      ? `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px;font-size:13.5px">${metaParts.join(`<span style="color:var(--quiet)">·</span>`)}</div>`
      : "";
    const offBadge = off
      ? `<div style="margin-top:7px"><span class="badge hagi-off-badge" style="font-size:12.5px;padding:4px 10px;border-radius:8px;font-weight:800">오늘 미운항${days ? " · " + esc(days) : ""}</span></div>`
      : (live ? "" : `<div style="margin-top:7px"><span class="badge hagi-wait-badge" style="font-size:12.5px;padding:4px 10px;border-radius:8px;font-weight:800">오늘 운항 예정 · 실시간 정보 없음</span></div>`);
    const jumpAttr = off
      ? `data-hagi-off="${esc(fid)}" data-hagi-off-days="${esc(days)}"`
      : `data-hagi-jump="${esc(it.f)}"`;
    const copyText = buildCopyLineHagi(it, live, off, days);
    return `<button class="hagi-card${off ? " hagi-off" : ""} ${isGgk ? "arr-card-ggk" : "arr-card-ke"}" type="button" ${jumpAttr} style="align-items:center;padding:14px 16px;gap:14px">
      <div class="hagi-time-col" style="min-width:68px">
        ${dayStr ? `<div style="font-size:12px;color:var(--quiet);font-weight:700;line-height:1.15;margin-bottom:2px">${esc(dayStr)}</div>` : ""}
        <div class="hagi-time arr-time-red" style="font-size:20px;font-weight:800;line-height:1.15">${esc(tFmt)}</div>
      </div>
      <div class="hagi-body">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap">
          <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0">
            <span class="hagi-fid ${isGgk ? "arr-fid-ggk" : "arr-fid-ke"}" style="font-size:22px;font-weight:800;letter-spacing:-0.01em;padding:4px 10px">${esc(fmtFid4(it.f))}</span>
            ${oldOzTagHtml(it.f)}
          </span>
          <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">${getGalleySpecPill(it)}${getMealLoadPill(it)}${hagiBadge}${live ? getAdsbEstBadgeHtml(it) : ""}${galleyJumpBtnHtml({ fid: it.f, reg: it.reg || "", sub: it.sub || "", cls: "hagi-galley-jump", tag: "span" })}${copyBtnHtml(copyText, "copy-btn-sm", "span")}</span>
        </div>
        ${metaHtml}
        ${offBadge}
      </div>
    </button>`;
  }).join("");
}

document.getElementById("hagiSearchInput")?.addEventListener("input", e => {
  hagiQuery = e.target.value || "";
  renderHagiTab();
});
bindSearchEnter(document.getElementById("hagiSearchInput"), renderHagiTab);
document.getElementById("hagiSearchClear")?.addEventListener("click", () => {
  const inp = document.getElementById("hagiSearchInput");
  hagiQuery = "";
  if (inp) { inp.value = ""; inp.focus(); }
  renderHagiTab();
});
document.getElementById("hagiOwnerChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-hagi-owner]");
  if (!b) return;
  hagiOwnerFilter = b.dataset.hagiOwner;
  document.querySelectorAll("[data-hagi-owner]").forEach(el => el.classList.toggle("active", el === b));
  renderHagiTab();
});
document.getElementById("hagiTimeChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-hagi-win]");
  if (!b) return;
  hagiWinFilter = b.dataset.hagiWin;
  document.querySelectorAll("[data-hagi-win]").forEach(el => el.classList.toggle("active", el === b));
  renderHagiTab();
});
document.getElementById("hagiRegionChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-hagi-region]");
  if (!b) return;
  hagiRegionFilter = (b.dataset && b.dataset.hagiRegion) || "ALL";
  try { sessionStorage.setItem(HAGI_REGION_STORE_KEY, hagiRegionFilter); } catch (err) {}
  syncHagiRegionChips();
  renderHagiTab();
});
buildHagiRegionChips();
document.getElementById("hagiDirChips")?.addEventListener("click", e => {
  const b = e.target.closest("[data-hagi-dir]");
  if (!b) return;
  hagiDirFilter = b.dataset.hagiDir;
  document.querySelectorAll("[data-hagi-dir]").forEach(el => el.classList.toggle("active", el === b));
  renderHagiTab();
});
document.getElementById("hagiList")?.addEventListener("click", e => {
  const hagiCopy = e.target.closest("[data-copy-line]");
  if (hagiCopy) {
    e.stopPropagation();
    copyFlightLine((hagiCopy.dataset && hagiCopy.dataset.copyLine) || hagiCopy.getAttribute("data-copy-line") || "", hagiCopy);
    return;
  }
  const acJump = e.target.closest("[data-jump-ac]");
  if (acJump) {
    if (!openGalleyJumpBtn(acJump)) jumpToAcBySpec((acJump.dataset && acJump.dataset.jumpAcReg) || acJump.getAttribute("data-jump-ac-reg") || "", (acJump.dataset && acJump.dataset.jumpAcSub) || acJump.getAttribute("data-jump-ac-sub") || "");
    return;
  }
  const regOpenBtn = e.target.closest("[data-reg-open]");
  if (regOpenBtn) {
    openRegModal((regOpenBtn.dataset && regOpenBtn.dataset.regOpen) || regOpenBtn.getAttribute("data-reg-open") || "");
    return;
  }
  const offBtn = e.target.closest("[data-hagi-off]");
  if (offBtn) {
    const fid = offBtn.dataset.hagiOff || "";
    const days = offBtn.dataset.hagiOffDays || "";
    showToast(`${fmtFid4(fid)} · 오늘은 운항하지 않는 편이에요${days ? ` (${days})` : ""}`);
    return;
  }
  const b = e.target.closest("[data-hagi-jump]");
  if (!b) return;
  jumpToSearchFid(b.dataset.hagiJump || "");
});
const elTabWatchBtn = document.getElementById("tabWatch");
if (elTabWatchBtn) elTabWatchBtn.addEventListener("click", () => switchTab("watch"));
const elWatchBarLeft = document.getElementById("watchBarText");
if (elWatchBarLeft) elWatchBarLeft.addEventListener("click", () => switchTab("sched"));

const elWatchAddBtn = document.getElementById("watchAddBtn");
const elWatchAddInput = document.getElementById("watchAddInput");
function handleQuickAddWatch() {
  if (!elWatchAddInput) return;
  const fid = resolveWatchFidInput(elWatchAddInput.value);
  if (!fid) return;
  const today = todayKST();
  try {
    localStorage.setItem(WATCH_PREFIX + fid, today);
  } catch (e) {}
  unlockAudio();
  elWatchAddInput.value = "";
  showToast(`${fid} 착륙·도착 알림 등록!`);
  updateCounts();
  checkWatchedFlights();
}
if (elWatchAddBtn) elWatchAddBtn.addEventListener("click", handleQuickAddWatch);
if (elWatchAddInput) bindSearchEnter(elWatchAddInput, handleQuickAddWatch);
const elWatchClearAll = document.getElementById("watchClearAllBtn");
if (elWatchClearAll) {
  elWatchClearAll.addEventListener("click", () => {
    const fids = getWatchedFids();
    try {
      for (const f of fids) localStorage.removeItem(WATCH_PREFIX + f);
    } catch (e) {}
    showToast("알림 편명 전체 해제");
    updateCounts();
    render();
  });
}
/* ⭐ 즐겨찾기 전체 해제 — 실수 방지를 위해 confirm 후 저장된 fav:* 전부 삭제 */
const elFavClearAll = document.getElementById("favClearAllBtn");
if (elFavClearAll) {
  elFavClearAll.addEventListener("click", () => {
    const ids = getFavIdsFromStorage();
    if (!ids.length) {
      showToast("해제할 즐겨찾기가 없어요");
      updateCounts();
      return;
    }
    if (!window.confirm(`즐겨찾기 ${ids.length}건을 모두 삭제할까요?`)) return;
    try {
      for (const id of ids) localStorage.removeItem(FAV_PREFIX + id);
    } catch (e) {}
    favChgCacheKey = "";
    showToast(`즐겨찾기 ${ids.length}건을 모두 해제했어요`);
    updateCounts();
    render();
  });
}
const elWatchListDiv = document.getElementById("watchList");
if (elWatchListDiv) {
  elWatchListDiv.addEventListener("click", e => {
    const watchCopy = e.target.closest("[data-copy-line]");
    if (watchCopy) {
      e.stopPropagation();
      copyFlightLine((watchCopy.dataset && watchCopy.dataset.copyLine) || watchCopy.getAttribute("data-copy-line") || "", watchCopy);
      return;
    }
    const acJumpW = e.target.closest("[data-jump-ac]");
    if (acJumpW) {
      if (!openGalleyJumpBtn(acJumpW)) jumpToAcBySpec((acJumpW.dataset && acJumpW.dataset.jumpAcReg) || acJumpW.getAttribute("data-jump-ac-reg") || "", (acJumpW.dataset && acJumpW.dataset.jumpAcSub) || acJumpW.getAttribute("data-jump-ac-sub") || "");
      return;
    }
    const regOpenW = e.target.closest("[data-reg-open]");
    if (regOpenW) {
      openRegModal((regOpenW.dataset && regOpenW.dataset.regOpen) || regOpenW.getAttribute("data-reg-open") || "");
      return;
    }
    const delBtn = e.target.closest("[data-unwatch-fid]");
    if (delBtn) {
      toggleWatchFid(delBtn.dataset.unwatchFid);
      return;
    }
    const watchFidBtn = e.target.closest("[data-watch-fid]");
    if (watchFidBtn) {
      toggleWatchFid(watchFidBtn.dataset.watchFid);
      return;
    }
    const fidJump = e.target.closest("[data-jump-fid]");
    if (fidJump) {
      jumpToSearchFid(fidJump.dataset.jumpFid || "");
      return;
    }
    const regJump = e.target.closest("[data-jump-reg]");
    if (regJump) {
      jumpToAcByRegText(regJump.dataset.jumpReg || "");
    }
  });
}
const elTabAcBtn = document.getElementById("tabAc");
if (elTabAcBtn) elTabAcBtn.addEventListener("click", () => switchTab("ac"));
if (elTabMemo) elTabMemo.addEventListener("click", () => switchTab("memo"));

function handleResultListClick(e) {
  /* 2027-01-01: 카드 편명 클릭 → 최근 2일 기종·AC 변경 기록 모달 (다른 카드 클릭 동작보다 최우선) */
  const fidChgBtn = e.target.closest("[data-fid-chg]");
  if (fidChgBtn) {
    e.stopPropagation();
    openFidChgModal((fidChgBtn.dataset && fidChgBtn.dataset.fidChg) || fidChgBtn.getAttribute("data-fid-chg") || "");
    return;
  }
  const listCopy = e.target.closest("[data-copy-line]");
  if (listCopy) {
    e.stopPropagation();
    copyFlightLine((listCopy.dataset && listCopy.dataset.copyLine) || listCopy.getAttribute("data-copy-line") || "", listCopy);
    return;
  }
  const listSchedTog = e.target.closest("[data-sched-toggle]");
  if (listSchedTog) {
    e.stopPropagation();
    e.preventDefault();
    toggleSchedFidFromCard((listSchedTog.dataset && listSchedTog.dataset.schedToggle) || listSchedTog.getAttribute("data-sched-toggle") || "");
    return;
  }
  const acJump = e.target.closest("[data-jump-ac]");
  if (acJump) {
    if (!openGalleyJumpBtn(acJump)) jumpToAcBySpec((acJump.dataset && acJump.dataset.jumpAcReg) || acJump.getAttribute("data-jump-ac-reg") || "", (acJump.dataset && acJump.dataset.jumpAcSub) || acJump.getAttribute("data-jump-ac-sub") || "");
    return;
  }
  const regOpenBtn = e.target.closest("[data-reg-open]");
  if (regOpenBtn) {
    openRegModal((regOpenBtn.dataset && regOpenBtn.dataset.regOpen) || regOpenBtn.getAttribute("data-reg-open") || "");
    return;
  }
  const fidJump = e.target.closest("[data-jump-fid]");
  if (fidJump) {
    jumpToSearchFid(fidJump.dataset.jumpFid || "");
    return;
  }
  const regJump = e.target.closest("[data-jump-reg]");
  if (regJump) {
    const reg = regJump.dataset.jumpReg || "";
    if (elGalleyChips) {
      elGalleyChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active", "active-atlas", "active-kssu"));
      const allBtn = elGalleyChips.querySelector('[data-galley="ALL"]');
      if (allBtn) allBtn.classList.add("active");
    }
    jumpToAcByRegText(reg);
    return;
  }
  const watchFidBtn = e.target.closest("[data-watch-fid]");
  if (watchFidBtn) {
    toggleWatchFid(watchFidBtn.dataset.watchFid);
    return;
  }
  const watchRouteBtn = e.target.closest("[data-watch-route]");
  if (watchRouteBtn) {
    toggleWatchRoute(watchRouteBtn.dataset.watchRoute);
    return;
  }
  const favDelBtn = e.target.closest("[data-fav-del]");
  if (favDelBtn) {
    deleteFavByKey(favDelBtn.dataset.favDel || favDelBtn.getAttribute("data-fav-del") || "");
    return;
  }
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    toggleFav(favBtn.dataset.fav);
    return;
  }
  const openBtn = e.target.closest("[data-note-open]");
  if (openBtn) {
    const id = openBtn.dataset.noteOpen;
    editingNoteId = editingNoteId === id ? null : id;
    render();
    return;
  }
  const saveBtn = e.target.closest("[data-note-save]");
  if (saveBtn) {
    const inp = document.getElementById("noteInput");
    saveNote(saveBtn.dataset.noteSave, inp ? inp.value : "");
    return;
  }
  const delBtn = e.target.closest("[data-note-del]");
  if (delBtn) {
    deleteNote(delBtn.dataset.noteDel);
    return;
  }
  if (e.target.closest("[data-note-cancel]")) {
    editingNoteId = null;
    render();
    return;
  }
  /* 2027-01-02: 리스트형 보기 — 요약 줄 빈 곳을 누르면 상세 펼침/접힘 (배지·편명·버튼은 위에서 기존 동작 우선 처리) */
  const lvSumHit = (e.target && e.target.closest) ? e.target.closest(".lv-sum") : null;
  if (lvSumHit) {
    const lvItem = lvSumHit.closest ? lvSumHit.closest(".lv-item") : null;
    if (lvItem) { lvToggleOpenEl(lvItem, true); return; }
  }
  /* 2026-12-31 지시: 도착 탭 카드 빈 여백 클릭 → 그 카드의 도착편 20초 빤짝(버튼·링크·글씨 등 조작 요소는 기존 동작만) */
  arrTapBlinkFromEvent(e);
}
elList.addEventListener("click", handleResultListClick);
const elFavListDiv = document.getElementById("favList");
if (elFavListDiv) elFavListDiv.addEventListener("click", handleResultListClick);

elGuideToggle.addEventListener("click", () => {
  const open = elGuideBox.classList.toggle("open");
  elGuideToggle.setAttribute("aria-expanded", String(open));
});

const AC_CONFIG = [
  {ac:"B747-8I",ver:"74HI",type:"74I",g:"A",at:true,reg:"7637/38/42/44(A/T)",red:[],fleet:"4",fr:"A",bc:"C",fc:"6",pr:"48(22/26)",py:"",ey:"314",ttl:"368"},
  {ac:"B777-300ER",ver:"77WS",type:"77W",g:"A",at:true,reg:"7782/83/8208/09/10/17/18/50/74/75(A/T)",red:["8208","09","10","17","18","50","74","75"],fleet:"10",fr:"A",bc:"D",fc:"8",pr:"56(14/42)",py:"",ey:"227",ttl:"291"},
  {ac:"B777-300ER",ver:"77WI",type:"77I",g:"A",at:true,reg:"8006/07/08/09/10/11/41/42/7202/03/04/05/8346/47(A/T)",red:["7202","03","04","05"],fleet:"14",fr:"A",bc:"C",fc:"8",pr:"42(6/36)",py:"",ey:"227",ttl:"277"},
  {ac:"B777-300ER",ver:"77WP",type:"77P",g:"A",at:true,reg:"8216(A/T)",red:[],fleet:"1",fr:"",bc:"",fc:"",pr:"40",py:"40",ey:"248",ttl:"328"},
  {ac:"B777-300ER",ver:"773Q",type:"77Q",g:"K",at:false,reg:"7532/33/34/73",red:[],fleet:"4",fr:"",bc:"D",fc:"",pr:"41(6/21/14)",py:"",ey:"297",ttl:"338"},
  {ac:"B777-300",ver:"772R",type:"72R",g:"A",at:false,reg:"7775/7791",red:[],fleet:"2",fr:"",bc:"",fc:"",pr:"24",py:"",ey:"277",ttl:"301"},
  {ac:"B777-300",ver:"772Q",type:"72Q",g:"A",at:false,reg:"8254/8284",red:[],fleet:"2",fr:"",bc:"",fc:"",pr:"24",py:"",ey:"278",ttl:"302"},
  {ac:"B777-300",ver:"772T",type:"72T",g:"A",at:false,reg:"7700/7732",red:[],fleet:"2",fr:"",bc:"",fc:"",pr:"22",py:"",ey:"278",ttl:"300"},
  {ac:"B777-300",ver:"77LP",type:"7LP",g:"A",at:false,reg:"7755/7756",red:[],fleet:"2",fr:"",bc:"",fc:"",pr:"24",py:"",ey:"278",ttl:"302"},
  {ac:"B777-200",ver:"772K",type:"77K",g:"A",at:true,reg:"7751/52/64/65/66(A/T)",red:[],fleet:"5",fr:"",bc:"E",fc:"8",pr:"28",py:"",ey:"225",ttl:"261"},
  {ac:"B787-10",ver:"781P",type:"781",g:"A",at:true,reg:"8515/35/36/37/38/8570/71/72/73/74/75/8732/8576(A/T)",red:["8570","71","72","73","74","75"],fleet:"13",fr:"",bc:"C",fc:"",pr:"36",py:"",ey:"289",ttl:"325"},
  {ac:"A380-800",ver:"388S",type:"38S",g:"A",at:true,reg:"7615/19/21/22/27/28(A/T)",red:[],fleet:"6",fr:"A",bc:"",fc:"12",pr:"94",py:"",ey:"301",ttl:"407"},
  {ac:"A380-800",ver:"388I",type:"38I",g:"A",at:false,reg:"7625/26/34/35/40/41",red:[],fleet:"6",fr:"",bc:"",fc:"",pr:"78",py:"",ey:"417",ttl:"795",note:"원본 표기 TTL 795 (PR+EY=495)"},
  {ac:"A350-900",ver:"359P",type:"359",g:"A",at:true,reg:"8597/98(A/T)",red:[],fleet:"2",fr:"",bc:"E",fc:"",pr:"28",py:"",ey:"283",ttl:"311"},
  {ac:"A350-900",ver:"359P",type:"359",g:"A",at:false,reg:"8746/8308/8359/60/61/62/81/82/83/8521/22/8078/79/7578/79/7771",red:[],fleet:"16",fr:"",bc:"",fc:"",pr:"22",py:"",ey:"278",ttl:"300"},
  {ac:"A330-300",ver:"333Q",type:"33Q",g:"K",at:false,reg:"7525/40/53/54",red:[],fleet:"4",fr:"",bc:"D",fc:"",pr:"24(6/18)",py:"",ey:"252",ttl:"276"},
  {ac:"A330-300",ver:"333Q",type:"33Q",g:"A",at:true,reg:"7701(A/T)",red:[],fleet:"1",fr:"",bc:"D",fc:"",pr:"24(6/18)",py:"",ey:"252",ttl:"276"},
  {ac:"A330-300",ver:"333R",type:"33R",g:"K",at:false,reg:"7584/85/86/87",red:[],fleet:"4",fr:"",bc:"",fc:"",pr:"24(6/18)",py:"",ey:"260",ttl:"284"},
  {ac:"A330-300",ver:"333R",type:"33R",g:"A",at:true,reg:"7702/09/10/20(A/T)",red:[],fleet:"4",fr:"",bc:"",fc:"",pr:"24(6/18)",py:"",ey:"260",ttl:"284"},
  {ac:"A330-300EN",ver:"333E",type:"33E",g:"A",at:true,reg:"8001/02/03/25/26/27(A/T)",red:[],fleet:"6",fr:"",bc:"C",fc:"",pr:"24(6/18)",py:"",ey:"248",ttl:"272"},
  {ac:"A330-300EN",ver:"333T",type:"33T",g:"A",at:false,reg:"7792/93/94/95/8258/59/82/86/93",red:[],fleet:"9",fr:"",bc:"",fc:"",pr:"30",py:"",ey:"268",ttl:"298"},
  {ac:"A330-300EN",ver:"333U",type:"33U",g:"A",at:false,reg:"7740/41/46/47/54",red:[],fleet:"5",fr:"",bc:"",fc:"",pr:"30",py:"",ey:"260",ttl:"290"},
  {ac:"A321",ver:"A321P",type:"31P",g:"A",at:false,reg:"8277/78/79/8018/38/39/59/60/71/74",red:[],fleet:"-",fr:"",bc:"",fc:"",pr:"12",py:"",ey:"162",ttl:"174"},
  {ac:"A321NEO",ver:"A32QP",type:"3QP",g:"A",at:true,reg:"8505/06/09/8528/29/30/31/32/56/57/58/59/89(A/T) · 8590/91/8710/11/12(A/T)",red:[],fleet:"18",fr:"",bc:"C",fc:"",pr:"8",py:"",ey:"174",ttl:"182"},
  {ac:"A321NEO",ver:"32QQ",type:"3QQ",g:"A",at:false,reg:"8356/98/99",red:[],fleet:"3",fr:"",bc:"C",fc:"",pr:"12",py:"",ey:"168",ttl:"180"},
  {ac:"A321NEO",ver:"32QR",type:"3QR",g:"A",at:false,reg:"8364/71/8510/11/33/34/82/84/86/8705",red:[],fleet:"10",fr:"",bc:"C",fc:"",pr:"8",py:"",ey:"180",ttl:"188"},
  {ac:"A220-300",ver:"223Q",type:"22Q",g:"A",at:true,reg:"7200/01/8091/92/93/8311/12/13/14/15(A/T)",red:["8091","92","93"],fleet:"10",fr:"",bc:"",fc:"",pr:"",py:"",ey:"140",ttl:"140"},
  {ac:"B737-900",ver:"739P",type:"739",g:"K",at:false,reg:"7706/07/08/16/17/7725/26/27/28",red:["7725","26","27","28"],fleet:"9",fr:"",bc:"",fc:"",pr:"8",py:"",ey:"180",ttl:"188"},
  {ac:"B737-900ER",ver:"73JQ",type:"7JQ",g:"A",at:true,reg:"8221/23/48/49/72/73(A/T)",red:[],fleet:"6",fr:"",bc:"",fc:"",pr:"8",py:"",ey:"165",ttl:"173"},
  {ac:"B737-8",ver:"7MBR",type:"7MR",g:"A",at:true,reg:"8348/49/50/51/52/8567(A/T)",red:["8567"],fleet:"6",fr:"",bc:"A",fc:"",pr:"8",py:"",ey:"150",ttl:"158"},
  {ac:"B737-800",ver:"73HT",type:"73T",g:"A",at:true,reg:"8240/41(A/T)",red:[],fleet:"2",fr:"",bc:"A",fc:"",pr:"12",py:"",ey:"126",ttl:"138"}
];

let selectedGalley = "ALL";
let acExpandedIdx = new Set();
const elAcQ = document.getElementById("acQ");
const elAcClear = document.getElementById("acClearBtn");
const elAcList = document.getElementById("acList");
const elAcCount = document.getElementById("acCount");
const elAcGalleyChip = document.getElementById("acGalleyChip");
const elAcExtraWrap = document.getElementById("acExtraWrap");
const elAcExtraList = document.getElementById("acExtraList");
const elAcExtraCount = document.getElementById("acExtraCount");

function expandRegTokens(regStr) {
  const out = [];
  const parts = regStr.replace(/\(A\/T\)/g, "").replace(/·/g, "/").split("/");
  let prefix = "";
  for (const raw of parts) {
    const t = raw.trim();
    if (!t) continue;
    if (/^\d{4}$/.test(t)) { prefix = t.slice(0, 2); out.push(t, "HL" + t); }
    else if (/^\d{2}$/.test(t) && prefix) { const full = prefix + t; out.push(full, "HL" + full); }
  }
  return out;
}

function renderRegHtml(regStr, redList) {
  const redSet = new Set(redList || []);
  return esc(regStr).split("/").map(tok => {
    const clean = tok.replace(/\(A\/T\)/g, "").replace(/·/g, "").trim();
    return redSet.has(clean) ? `<span class="hl-red">${tok}</span>` : tok;
  }).join("/");
}

function syncAcChips() {
  if (!elGalleyChips) return;
  elGalleyChips.querySelectorAll(".chip").forEach(c => {
    const v = c.dataset.galley;
    c.classList.remove("active", "active-atlas", "active-kssu", "active-galley");
    if (v !== selectedGalley) return;
    if (v === "A") c.classList.add("active-atlas");
    else if (v === "K") c.classList.add("active-kssu");
    else if (v === "GALLEY") c.classList.add("active-galley");
    else c.classList.add("active");
  });
}

function buildAcHay(item, galley) {
  const galleyWord = item.g === "A" ? "ATLAS" : "KSSU";
  const parts = [item.ac, item.ver, item.type, item.g, galleyWord, item.reg, item.at ? "A/T AT" : "", ...expandRegTokens(item.reg)];
  if (galley) parts.push(galley.code, galley.name, galley.fam, "갤리 도면", ...(galley.rows || []).map(r => r[0] + " " + r[1]));
  return parts.join(" ").toUpperCase().replace(/\s+/g, "");
}

/* 기종·갤리 검색 순위 — 검색어가 있을 때만 사용
   0: 기종·등록번호·갤리코드 완전 일치 / 1: 접두·포함 일치 / 2: 그 외(갤리 이름·행 텍스트 등) */
function acSearchRank(rawQ, item, galley) {
  const q = String(rawQ || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!q) return 0;
  const keys = [item.ac, item.ver, item.type].concat(expandRegTokens(item.reg));
  if (galley) keys.push(galley.code);
  let best = 2;
  for (const rawK of keys) {
    const k = String(rawK || "").toUpperCase().replace(/\s+/g, "");
    if (!k) continue;
    if (k === q) return 0;
    if (k.indexOf(q) >= 0) best = 1;
  }
  return best;
}
function galleySearchRank(rawQ, g) {
  const q = String(rawQ || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!q) return 0;
  const keys = [g.code, g.name || "", g.fam || ""].map(s => String(s).toUpperCase().replace(/\s+/g, ""));
  let best = 2;
  for (const k of keys) {
    if (!k) continue;
    if (k === q) return 0;
    if (k.indexOf(q) >= 0) best = 1;
  }
  return best;
}

/* AC_CONFIG(expandRegTokens 기준 유효 4자리 등록번호)에서 총 기재·ATLAS·KSSU 대수를 실시간 계산 */
function acFleetSummary() {
  const total = new Set(), atlas = new Set(), kssu = new Set();
  if (typeof AC_CONFIG === "undefined") return { total: 0, atlas: 0, kssu: 0 };
  for (const item of AC_CONFIG) {
    const toks = expandRegTokens(item.reg || "").filter(t => /^\d{4}$/.test(t));
    for (const t of toks) {
      total.add(t);
      if (item.g === "A") atlas.add(t);
      else if (item.g === "K") kssu.add(t);
    }
  }
  return { total: total.size, atlas: atlas.size, kssu: kssu.size };
}
function syncAcSummary() {
  const s = acFleetSummary();
  const total = s.total || (s.atlas + s.kssu);
  const pct = n => (total > 0 ? Math.round((n / total) * 100) : 0);
  const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setTxt("acStatTotal", String(total));
  setTxt("acStatAtlas", String(s.atlas));
  setTxt("acStatKssu", String(s.kssu));
  setTxt("acStatAtlasLbl", `ATLAS (${pct(s.atlas)}%)`);
  setTxt("acStatKssuLbl", `KSSU (${pct(s.kssu)}%)`);
}
syncAcSummary();

function renderAc() {
  syncAcSummary();
  const rawQ = (elAcQ ? elAcQ.value : "").trim().toUpperCase().replace(/\s+/g, "");
  if (elAcClear) elAcClear.classList.toggle("show", rawQ.length > 0);
  const galleyCardCount = AC_CONFIG.filter(item => getGalleyForAcItem(item)).length;
  if (elAcGalleyChip) elAcGalleyChip.textContent = `도면 있음 (${galleyCardCount}종)`;
  syncAcChips();

  const galleyRows = [];
  const plainRows = [];
  AC_CONFIG.forEach((item, idx) => {
    if (selectedGalley === "A" && item.g !== "A") return;
    if (selectedGalley === "K" && item.g !== "K") return;
    if (selectedGalley === "AT" && !item.at) return;
    const galley = getGalleyForAcItem(item);
    if (selectedGalley === "GALLEY" && !galley) return;
    if (rawQ && !buildAcHay(item, galley).includes(rawQ)) return;
    (galley ? galleyRows : plainRows).push({ item, idx, galley, rank: rawQ ? acSearchRank(rawQ, item, galley) : 0 });
  });
  // 갤리 도면이 있는 기종 카드를 항상 위로 (각 그룹은 AC_CONFIG 원래 순서 유지 = 안정 정렬)
  // 검색어가 있으면 먼저 기종·등록번호 완전 일치(0) → 접두/포함(1) → 그 외(2) 순,
  // 같은 순위 안에서는 기존처럼 도면 있는 카드 우선 → AC_CONFIG 순서.
  const rows = galleyRows.concat(plainRows).sort((a, b) =>
    (a.rank - b.rank) || ((a.galley ? 0 : 1) - (b.galley ? 0 : 1)) || (a.idx - b.idx));

  const leftoverBase = getGalleyLeftoverItems().filter(g => !rawQ || galleySearchHay(g).includes(rawQ));
  const leftover = rawQ
    ? leftoverBase
        .map((g, i) => ({ g, i, rank: galleySearchRank(rawQ, g) }))
        .sort((a, b) => (a.rank - b.rank) || (a.i - b.i))
        .map(x => x.g)
    : leftoverBase;
  const showLeftover = leftover.length > 0 && (selectedGalley === "ALL" || selectedGalley === "GALLEY" || rawQ.length > 0);

  if (elAcCount) elAcCount.innerHTML = `기종 <strong>${rows.length}</strong>종`;
  if (elAcList) {
    if (!rows.length) {
      elAcList.innerHTML = `<div class="empty"><strong>일치하는 기종·등록번호·갤리 도면이 없어요</strong>예: 7637, HL8216, 77W, 359, A321NEO, 77WP, 200NX, KSSU처럼 입력해 보세요.</div>`;
    } else {
      elAcList.innerHTML = rows.map(({ item, idx, galley }) => {
        const gBadge = item.g === "A"
          ? `<span class="badge badge-atlas">ATLAS (A)</span>`
          : `<span class="badge badge-kssu">KSSU (K)</span>`;
        const atBadge = item.at ? `<span class="badge badge-at">A/T</span>` : "";
        const hpParts = [];
        if (item.fr) hpParts.push(`<span>FR/CL <strong>${esc(item.fr)}</strong></span>`);
        if (item.bc) hpParts.push(`<span>BC/CL <strong>${esc(item.bc)}</strong></span>`);
        const isOpen = !!(galley && acExpandedIdx.has(idx));
        const galleyBar = galley ? `
      <div class="ac-galley-bar">
        <span class="ac-galley-tag">갤리 도면 <strong>${esc(galley.code)}</strong></span>
        <button type="button" class="ac-galley-btn${isOpen ? " open" : ""}" data-ac-galley-toggle="${idx}" aria-expanded="${isOpen}" aria-controls="acGalleyPanel${idx}" aria-label="${esc(item.ac)} ${esc(item.ver)} 갤리 도면 ${isOpen ? "닫기" : "보기"}">${isOpen ? "도면 닫기 ✕" : "도면 보기 ▾"}</button>
      </div>` : "";
        const galleyPanel = isOpen ? `
      <div class="ac-galley-panel" id="acGalleyPanel${idx}">${galleyCardHtml(galley)}</div>` : "";
        return `<article class="item${isOpen ? " galley-open" : ""}" data-ac-idx="${idx}">
      <div class="item-top">
        <div class="flight-main">
          <div class="flight-row">
            <span class="flight-code" style="font-size:18px">${esc(item.ac)}</span>
            ${gBadge}
            ${atBadge}
          </div>
          <div class="meta-line" style="font-size:12px">
            <span>KE Ver <strong>${esc(item.ver)}</strong> · Type <strong>${esc(item.type)}</strong></span>
            <span>Fleet <strong>${esc(item.fleet)}</strong></span>
          </div>
        </div>
      </div>
      <div class="ac-reg"><span class="ac-reg-label">Register Number (HL)</span>${renderRegHtml(item.reg, item.red)}</div>
      <div class="ac-seats">
        <div class="ac-seat-cell"><span>FC</span><strong>${esc(item.fc || "-")}</strong></div>
        <div class="ac-seat-cell"><span>PR</span><strong>${esc(item.pr || "-")}</strong></div>
        <div class="ac-seat-cell"><span>PY</span><strong>${esc(item.py || "-")}</strong></div>
        <div class="ac-seat-cell"><span>EY</span><strong>${esc(item.ey || "-")}</strong></div>
        <div class="ac-seat-cell ttl"><span>TTL</span><strong>${esc(item.ttl)}</strong></div>
      </div>
      ${hpParts.length ? `<div class="ac-hp-line">헤드폰: ${hpParts.join("")}</div>` : ""}
      ${item.note ? `<div class="meta-line" style="color:#FCD34D;font-size:11.5px">※ ${esc(item.note)}</div>` : ""}
      ${galleyBar}
      ${galleyPanel}
    </article>`;
      }).join("");
    }
  }
  if (elAcExtraWrap && elAcExtraList) {
    elAcExtraWrap.style.display = showLeftover ? "" : "none";
    if (elAcExtraCount) elAcExtraCount.textContent = String(leftover.length);
    elAcExtraList.innerHTML = showLeftover ? leftover.map(g => galleyCardHtml(g)).join("") : "";
  }
}

if (elAcQ) {
  elAcQ.addEventListener("input", renderAc);
  bindSearchEnter(elAcQ, renderAc);
}
if (elAcClear) elAcClear.addEventListener("click", () => { elAcQ.value = ""; elAcQ.focus(); renderAc(); });
const elGalleyChips = document.getElementById("galleyChips");
if (elGalleyChips) {
  elGalleyChips.addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    selectedGalley = btn.dataset.galley || "ALL";
    renderAc();
  });
}
function handleGalleyPanelClick(e) {
  const t = e && e.target;
  const ob = t && t.closest ? t.closest("[data-gal-orig-open]") : null;
  if (ob) {
    const code = ob.getAttribute("data-gal-orig-open") || (ob.dataset && ob.dataset.galOrigOpen) || "";
    if (code) openGalleyOrig(code);
    return;
  }
  const btn = t && t.closest ? t.closest("[data-ac-galley-toggle]") : null;
  if (!btn) return;
  const idx = parseInt(btn.dataset.acGalleyToggle, 10);
  if (isNaN(idx)) return;
  if (acExpandedIdx.has(idx)) acExpandedIdx.delete(idx);
  else acExpandedIdx.add(idx);
  renderAc();
}
if (elAcList) elAcList.addEventListener("click", handleGalleyPanelClick);
if (elAcExtraList) elAcExtraList.addEventListener("click", handleGalleyPanelClick);

/* 2027-01-02 지시: 상단 알림 바의 '알림음 테스트'·'깜빡임 테스트' 버튼 제거 —
   실제 알림음(playAlertChime)과 탭 깜빡임(schedTabGlowStart·SCHED_TAB_GLOW_MS·#schedGlowToast)은 그대로 동작한다. */
const elAlertReplay = document.getElementById("alertReplayBtn");
if (elAlertReplay) {
  elAlertReplay.addEventListener("click", () => playAlertChime());
}
const elAlertClose = document.getElementById("alertCloseBtn");
if (elAlertClose) {
  elAlertClose.addEventListener("click", () => {
    const b = document.getElementById("alertBanner");
    if (b) b.classList.remove("show");
    alertBannerActive = false;
  });
}

// Auto-reset expired watches at KST midnight even if page stays open
let lastSeenKstDate = todayKST();
setInterval(() => {
  const cur = todayKST();
  if (cur !== lastSeenKstDate) {
    lastSeenKstDate = cur;
    cleanupExpiredWatches();
    updateCounts();
    render();
    showToast("자정이 지나 관심편 알림이 초기화됐어요");
  }
}, 30000);

// ---- Simple Flight Position & Remaining Time Lookup (via api/track) ----
function calcRemainingTimeText(it) {
  if (!it) return "운항 정보 없음";
  const rem = String(it.r || "");
  if (rem.includes("도착")) return "도착 완료";
  if (rem.includes("착륙")) return "착륙 완료";
  if (rem.includes("결항")) return "결항";
  const tStr = String(it.e || it.s || "");
  const targetMin = hhmmToMin(tStr);
  if (targetMin == null) return rem || "미정";
  const nowKst = new Date(Date.now() + 9 * 3600 * 1000);
  const nowMin = nowKst.getUTCHours() * 60 + nowKst.getUTCMinutes();
  let diff = targetMin - nowMin;
  if (diff < -720) diff += 1440;
  if (diff > 720) diff -= 1440;
  const label = it.d === "A" ? "도착까지" : "출발까지";
  if (diff <= 0) {
    if (it.d === "D" && rem.includes("출발")) return "출발 완료";
    return `${label} 곧 (예정 ${fmtHhmm(tStr)})`;
  }
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  const dur = h > 0 ? `${h}시간 ${m}분` : `${m}분`;
  return `${label} ${dur}`;
}

function openTrackLookupFor(query) {
  const input = document.getElementById("trackInput");
  const area = document.getElementById("trackResultArea");
  const panel = document.getElementById("trackPanel");
  if (input) input.value = String(query || "").trim();
  if (area) area.style.display = "";
  runTrackLookup();
  const target = panel || area;
  if (target && typeof target.scrollIntoView === "function") {
    try { target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    catch (err) { target.scrollIntoView(); }
  }
}

async function runTrackLookup() {
  const input = document.getElementById("trackInput");
  const area = document.getElementById("trackResultArea");
  if (!input || !area) return;
  area.style.display = "";
  const raw = input.value.trim();
  if (!raw) {
    area.innerHTML = `<div class="empty"><strong>편명을 입력해 주세요</strong>예: KE718, 718, CZ337, AM90</div>`;
    return;
  }
  let fid = resolveWatchFidInput(raw);
  let regFromInput = "";
  if (/^HL\s*\d{3,4}$/i.test(raw)) {
    // HL 기체번호 입력 — 오늘 편명을 찾아 함께 조회
    regFromInput = raw.toUpperCase().replace(/\s+/g, "");
    const flights = (liveData && liveData.flights) ? liveData.flights : null;
    if (flights) {
      for (const k of Object.keys(flights)) {
        const rg = String(flights[k].reg || "").toUpperCase().replace(/[-\s]/g, "");
        if (rg === regFromInput) { fid = k; break; }
      }
    }
  }
  const it = (liveData && liveData.flights && liveData.flights[fid]) ? liveData.flights[fid] : null;
  const reg = it && it.reg ? it.reg : regFromInput;
  const remText = calcRemainingTimeText(it);
  const delayMin = calcDelayMinutes(it);
  const isDelayed = (it && (/지연/.test(String(it.r || "")) || delayMin >= 5));

  area.innerHTML = `<div class="track-result">
    <div class="track-fid">${esc(fmtFid4(fid))}</div>
    <div class="track-grid">
      <div class="track-box pos"><span>현재 위치</span><strong>조회 중…</strong></div>
      <div class="track-box ${isDelayed ? "delay" : "eta"}"><span>남은 시간</span><strong>${esc(remText)}</strong></div>
    </div>
  </div>`;

  if (window.__KE_STANDALONE) {
    const frCs = encodeURIComponent(String(fid).trim().toUpperCase());
    const arrived = !!(it && /도착|착륙/.test(String(it.r || "")));
    const posText = arrived ? "인천공항 도착" : "Flightradar24에서 확인";
    area.innerHTML = `<div class="track-result">
      <div class="track-fid">${esc(fmtFid4(fid))}</div>
      <div class="track-grid">
        <div class="track-box pos"><span>현재 위치</span><strong>${esc(posText)}</strong></div>
        <div class="track-box ${isDelayed ? "delay" : "eta"}"><span>남은 시간</span><strong>${esc(remText)}</strong></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <a href="https://www.flightradar24.com/${frCs}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;justify-content:center;padding:9px 14px;border-radius:9px;background:#2563EB;color:#FFFFFF;font-size:13.5px;font-weight:700;text-decoration:none;flex:1;min-width:160px">Flightradar24에서 궤적·비행기 보기 ↗</a>
      </div>
    </div>`;
    return;
  }

  const delayMsg = "위치 조회 일시 지연 — 잠시 후 다시 시도해 주세요";
  try {
    const resp = await fetch(`api/track?fid=${encodeURIComponent(fid)}&reg=${encodeURIComponent(reg)}`, { cache: "no-store" });
    const d = await resp.json();
    const respOk = !!resp.ok;
    const hasErr = !respOk || !!(d && d.error);
    const isStale = !!(d && d.stale === true);
    let posText = "위치 신호 미수신";
    let mapHtml = "";
    let metaParts = [];
    if (d && d.ok && d.found && d.pos_text) {
      posText = d.pos_text;
      const lat = Number(d.lat);
      const lon = Number(d.lon);
      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        const km = Number(d.km || 0);
        const zoom = km <= 50 ? 10 : km <= 250 ? 8 : km <= 800 ? 6 : 5;
        const mapSrc = `embed/googlemap/${lat.toFixed(6)},${lon.toFixed(6)},${zoom}`;
        const frCs = encodeURIComponent(String(d.cs || fid).trim().toUpperCase());
        mapHtml = `
          <div style="margin-top:12px;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);background:#0F172A">
            <iframe src="${mapSrc}" style="width:100%;height:260px;border:0;display:block"></iframe>
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <a href="https://www.flightradar24.com/${frCs}" style="display:inline-flex;align-items:center;justify-content:center;padding:9px 14px;border-radius:9px;background:#2563EB;color:#FFFFFF;font-size:13.5px;font-weight:700;text-decoration:none;flex:1;min-width:160px">Flightradar24에서 궤적·비행기 보기</a>
          </div>`;
      }
      if (d.alt != null && !d.gnd) metaParts.push(`고도 ${Number(d.alt).toLocaleString()}ft`);
      if (d.gs != null) metaParts.push(`속도 ${Number(d.gs).toLocaleString()}kt`);
    } else if (hasErr) {
      posText = "위치 조회 일시 지연";
    } else if (it && /도착|착륙/.test(String(it.r || ""))) {
      posText = "인천공항 도착";
      mapHtml = `
        <div style="margin-top:12px;border-radius:12px;overflow:hidden;border:1px solid rgba(148,163,184,0.28);background:#0F172A">
          <iframe src="embed/googlemap/37.460200,126.440700,11" style="width:100%;height:260px;border:0;display:block"></iframe>
        </div>`;
    }
    const updTime = (d && d.updated_at) ? String(d.updated_at) : "";
    const upd = (updTime && !isStale) ? `기준 ${updTime}` : "";
    const metaLine = [metaParts.join(" · "), upd].filter(Boolean).join(" · ");
    const staleBadge = isStale
      ? `<div class="track-stale-badge">이전 위치${updTime ? ` (기준 ${esc(updTime)})` : ""}</div>`
      : "";
    const noticeHtml = hasErr
      ? `<div class="track-notice">${esc(delayMsg)}</div>`
      : "";
    area.innerHTML = `<div class="track-result">
      <div class="track-fid">${esc(fmtFid4(fid))}</div>
      ${staleBadge}
      <div class="track-grid">
        <div class="track-box pos"><span>${isStale ? "이전 위치" : "현재 위치"}</span><strong>${esc(posText)}</strong></div>
        <div class="track-box ${isDelayed ? "delay" : "eta"}"><span>남은 시간</span><strong>${esc(remText)}</strong></div>
      </div>
      ${mapHtml}
      ${metaLine ? `<div class="track-note">${esc(metaLine)}</div>` : ""}
      ${noticeHtml}
    </div>`;
  } catch (err) {
    area.innerHTML = `<div class="track-result">
      <div class="track-fid">${esc(fmtFid4(fid))}</div>
      <div class="track-grid">
        <div class="track-box pos"><span>현재 위치</span><strong>위치 조회 일시 지연</strong></div>
        <div class="track-box ${isDelayed ? "delay" : "eta"}"><span>남은 시간</span><strong>${esc(remText)}</strong></div>
      </div>
      <div class="track-notice">${esc(delayMsg)}</div>
    </div>`;
  }
}

document.getElementById("trackSearchBtn")?.addEventListener("click", () => {
  document.getElementById("trackInput")?.blur();
  runTrackLookup();
});
bindSearchEnter(document.getElementById("trackInput"), runTrackLookup);

/* ==== GALLEY-JUMP-BLOCK-START ====
   ③ 카드 → 갤리 도면 — 기종/서브타입이 확인된 대한항공 카드에 '📐 도면' 버튼.
   · reg(HLxxxx)가 AC_CONFIG 에 있으면 그 기종 카드(유일) — 없으면 sub(예: 77W·333·32Q)로 기종 묶음 매칭
   · 2026-12-31: 📐 도면 클릭 → 해당 기종 '원본 갤리 도면 모달'을 바로 연다(openGalleyOrig).
     도면 없는 기종(📐 기종)만 기존처럼 기종·갤리 탭의 기종 카드로 이동, 매칭 없으면 버튼 숨김
   · 2026-12-31: AC_CONFIG 카드가 없는 갤리 전용 기종 789P(B787-9 · HL7206/7207/7208/7209/8081~8085/8345/8390/8392/8393)를
     출도착·미리보기·하기·노선·스케쥴 카드의 📐 도면 버튼과 연결한다. */
const GALLEY_VER_CODE = {
  "223Q": "223Q", "A32QP": "200NX", "32QQ": "200NX", "32QR": "200NX",
  "359P": "A359", "333E": "333E",
  "7MBR": "7M8R", "73HT": "73HT / 73JQ", "73JQ": "73HT / 73JQ", "739P": "739P",
  "77WI": "773WI / 77WI", "77WP": "77WP / 772WP", "77WS": "77WS",
  "773Q": "773Q-KSSU", "772K": "772K", "789P": "789P"
};
const GALLEY_ONLY_VER = { "789P": "789P" }; // AC_CONFIG 카드 없이 도면만 있는 기종 코드 → 갤리 코드
const GALLEY_ONLY_REG = { // 기종 카드가 없어도 등록번호만으로 789P 도면을 찾는 B787-9
  "7206": "789P", "7207": "789P", "7208": "789P", "7209": "789P",
  "8081": "789P", "8082": "789P", "8083": "789P", "8084": "789P", "8085": "789P",
  "8345": "789P", "8390": "789P", "8392": "789P", "8393": "789P"
};
const AC_SUB_VER_MAP = {
  "748": ["74HI"], "74H": ["74HI"],
  "77W": ["77WS", "77WI", "77WP"],
  "77I": ["77WI"], "77P": ["77WP"],
  "773": ["773Q", "772R", "772Q", "772T", "77LP"],
  "772": ["772K"],
  "781": ["781P"],
  "789": ["789P"], "78P": ["789P"],
  "359": ["359P"],
  "388": ["388S", "388I"],
  "333": ["333Q", "333R", "333E", "333T", "333U"],
  "32Q": ["A32QP", "32QQ", "32QR"],
  "32N": ["A32QP"],
  "321": ["A321P"],
  "223": ["223Q"],
  "739": ["739P"],
  "73J": ["73JQ"],
  "73H": ["73HT"], "738": ["73HT"],
  "7M8": ["7MBR"]
};
function galleyCodeForVer(ver, g) {
  const v = String(ver || "").toUpperCase();
  if (v === "333Q") return String(g || "").toUpperCase() === "A" ? "333QA" : "333Q-KSSU";
  return GALLEY_VER_CODE[v] || "";
}
function acVerHasGalley(ver) {
  return !!galleyCodeForVer(ver, "");
}
function acVersBySub(subRaw) {
  const toks = String(subRaw || "").toUpperCase().split(/[\/,·\s]+/).filter(Boolean);
  const out = [];
  for (let k = 0; k < toks.length; k++) {
    const vers = AC_SUB_VER_MAP[toks[k]];
    if (!vers) continue;
    for (let j = 0; j < vers.length; j++) if (out.indexOf(vers[j]) < 0) out.push(vers[j]);
  }
  return out;
}
function acIndicesBySub(subRaw) {
  const vers = acVersBySub(subRaw);
  const out = [];
  for (let k = 0; k < vers.length; k++) {
    for (let i = 0; i < AC_CONFIG.length; i++) {
      if (AC_CONFIG[i].ver === vers[k] && out.indexOf(i) < 0) out.push(i);
    }
  }
  return out;
}
function resolveAcJump(reg, sub) {
  const out = { indices: [], acIdx: -1, exact: false, hasGalley: false, galleyCode: "" };
  const rIdx = reg ? findAcIndexByRegText(reg) : -1;
  if (rIdx >= 0) {
    out.indices = [rIdx]; out.acIdx = rIdx; out.exact = true;
    out.hasGalley = acVerHasGalley(AC_CONFIG[rIdx].ver);
    out.galleyCode = out.hasGalley ? galleyCodeForVer(AC_CONFIG[rIdx].ver, AC_CONFIG[rIdx].g) : "";
    return out;
  }
  /* 2026-12-31: AC_CONFIG 에 카드가 없는 789(HL7206·7208…)도 등록번호로 789P 도면 연결 */
  const mReg = String(reg || "").toUpperCase().match(/(\d{4})$/);
  if (mReg && GALLEY_ONLY_REG[mReg[1]]) {
    out.galleyCode = GALLEY_ONLY_REG[mReg[1]];
    out.hasGalley = true;
    return out;
  }
  const idxs = acIndicesBySub(sub);
  if (idxs.length) {
    out.indices = idxs; out.acIdx = idxs[0];
    out.hasGalley = idxs.some(function (i) { return acVerHasGalley(AC_CONFIG[i].ver); });
    if (out.hasGalley) {
      const gi = idxs.find(function (i) { return acVerHasGalley(AC_CONFIG[i].ver); });
      out.galleyCode = galleyCodeForVer(AC_CONFIG[gi].ver, AC_CONFIG[gi].g);
    }
    return out;
  }
  /* 기종 코드만으로 갤리 전용 기종(789 → 789P) 매칭 */
  const vers = acVersBySub(sub);
  for (let k = 0; k < vers.length; k++) {
    const code = GALLEY_ONLY_VER[vers[k]];
    if (code) { out.galleyCode = code; out.hasGalley = true; break; }
  }
  return out;
}
function galleyJumpBtnHtml(opts) {
  opts = opts || {};
  if (opts.fid && !normKeFid(opts.fid)) return ""; // 대한항공 기재만
  const reg = opts.reg || "", sub = opts.sub || "";
  const res = resolveAcJump(reg, sub);
  if (!res.indices.length && !res.galleyCode) return "";
  const item = res.indices.length ? AC_CONFIG[res.acIdx] : null;
  const label = res.hasGalley ? (ICO_GALLEY + " 도면") : (ICO_GALLEY + " 기종");
  const acTxt = item ? (item.ac + " " + item.ver) : (res.galleyCode === "789P" ? "B787-9 789P" : String(sub || "").toUpperCase());
  const tip = res.hasGalley ? (acTxt + " 갤리 도면 보기") : (item.ac + " " + item.ver + " 기종 카드 보기(등록된 갤리 도면 없음)");
  const galAttr = (res.hasGalley && res.galleyCode) ? ` data-jump-ac-gal="${esc(res.galleyCode)}"` : "";
  const attrs = `class="galley-jump-btn ${opts.cls || ""}" data-jump-ac="1" data-jump-ac-reg="${esc(reg)}" data-jump-ac-sub="${esc(sub)}"${galAttr} aria-label="${esc(tip)}" title="${esc(tip)}"`;
  if (opts.tag === "span") return `<span role="button" tabindex="0" ${attrs}>${label}</span>`;
  return `<button type="button" ${attrs}>${label}</button>`;
}
/* 카드의 📐 도면 버튼 클릭 → 해당 기종 원본 갤리 도면 모달을 바로 연다.
   도면 페이지가 없는 기종이면 false를 돌려 기존 기종·갤리 탭 점프로 넘긴다. */
function openGalleyJumpBtn(btn) {
  if (!btn) return false;
  const gal = (btn.dataset && btn.dataset.jumpAcGal) || (btn.getAttribute ? btn.getAttribute("data-jump-ac-gal") : "") || "";
  if (!gal) return false;
  let pages = [];
  try { pages = galleyOrigPages(gal); } catch (e) { pages = []; }
  if (!pages || !pages.length) return false;
  try { openGalleyOrig(gal); } catch (e2) { return false; }
  return true;
}
function routeGalleyJumpHtml(card) {
  if (!card || !card.rt) return "";
  const fid = String(card.fid || "");
  if (!normKeFid(fid)) return "";
  const it = routeDepItemFor(card.rt, fid);
  const wi = keWeekInfo(fid);
  const reg = (it && it.reg) || "";
  const sub = (it && it.sub) || (wi && wi.sub) || "";
  if (!reg && !sub) return "";
  return galleyJumpBtnHtml({ fid: fid, reg: reg, sub: sub, cls: "route-galley-jump" });
}
/* 편명 점프(하기·관심편·도착/출발 카드의 연결편 버튼) → 도착/출발 검색 결과.
   history에 점프 상태를 쌓아 안드로이드 뒤로가기로 보던 탭·스크롤로 돌아오게 한다. */
function jumpToSearchFid(fidRaw) {
  const fid = String(fidRaw || "");
  // switchTab("search")가 방향(도착/출발)을 정하는 규칙과 동일하게 대상 탭을 미리 계산해 기록
  const qv = fid.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const found = qv ? getAllLiveItems().find(it => String(it.f || "").toUpperCase() === qv || String(it.f || "").toUpperCase().replace(/^KE0+/, "KE") === qv.replace(/^KE0+/, "KE")) : null;
  const targetTab = (found && found.d === "D") ? "dep" : "arr";
  keBeginTabJump(targetTab); // 점프 전 검색어·필터·스크롤 스냅샷을 먼저 저장
  selectedKind = "ALL";
  selectedRegion = "ALL";
  if (elQ) elQ.value = fid;
  try { updateClear(); } catch (e0) {}
  try { syncFilterUI(); } catch (e1) {}
  tabJumpBusy = true;
  try { switchTab("search"); } finally { tabJumpBusy = false; }
  try { render(); } catch (e2) {}
  try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e3) {}
  updateJumpBackBar();
}
/* 기종 번호(HLxxxx) 문자열 점프 → 기종·갤리 탭 (과거 data-jump-reg 호환) */
function jumpToAcByRegText(regRaw) {
  const reg = String(regRaw || "");
  const m = reg.match(/(\d{4})$/);
  selectedGalley = "ALL";
  autoOpenGalleyByReg(reg);
  if (elAcQ) elAcQ.value = m ? m[1] : reg;
  keBeginTabJump("ac");
  tabJumpBusy = true;
  try { switchTab("ac"); } finally { tabJumpBusy = false; }
  try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
  updateJumpBackBar();
}
/* 갤리 전용 기종(AC_CONFIG 카드 없음 — 789P) 점프: 기종·갤리 탭에서 해당 갤리 카드(기타 갤리 도면)를 찾아 보여 준다 */
function jumpToAcByGalleyCode(code, opts) {
  opts = opts || {};
  const fromRegModal = modalIsOpen("regModal");
  if (fromRegModal) closeRegModal(true, { keepHistory: true });
  if (opts.jumpBack !== false) keBeginTabJump("ac", { replace: fromRegModal });
  selectedGalley = "ALL";
  if (elAcQ) elAcQ.value = code;
  tabJumpBusy = true;
  try { switchTab("ac"); } finally { tabJumpBusy = false; }
  try { renderAc(); } catch (e0) {}
  try {
    const list = document.getElementById("acExtraList");
    const target = (list && list.querySelector) ? list.querySelector('[data-gal-code="' + code + '"]') : null;
    if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e4) {}
  updateJumpBackBar();
  return true;
}
function jumpToAcBySpec(reg, sub, opts) {
  opts = opts || {};
  const res = resolveAcJump(reg, sub);
  if (!res.indices.length) {
    if (res.galleyCode) return jumpToAcByGalleyCode(res.galleyCode, opts);
    showToast("일치하는 기종 정보를 찾지 못했어요"); return false;
  }
  // #regModal(기체 동선) 위에서 점프하면 모달만 닫고, 그 히스토리 엔트리를 점프 엔트리로 바꿔 쓴다
  const fromRegModal = modalIsOpen("regModal");
  if (fromRegModal) closeRegModal(true, { keepHistory: true });
  if (opts.jumpBack !== false) keBeginTabJump("ac", { replace: fromRegModal });
  selectedGalley = "ALL";
  if (elAcQ) elAcQ.value = (res.exact && reg) ? String(reg).toUpperCase() : "";
  tabJumpBusy = true;
  try { switchTab("ac"); } finally { tabJumpBusy = false; }
  try { acExpandedIdx.clear(); } catch (e0) {} // 점프할 때 이전에 자동으로 열어 둔 도면 패널은 접고 대상 기종만 연다
  let opened = 0, firstOpenIdx = -1;
  for (let k = 0; k < res.indices.length; k++) {
    const i = res.indices[k];
    let hasG = false;
    try { hasG = !!getGalleyForAcItem(AC_CONFIG[i]); } catch (e2) { hasG = false; }
    if (hasG && opened < 3) {
      acExpandedIdx.add(i);
      if (firstOpenIdx < 0) firstOpenIdx = i;
      opened++;
    }
  }
  if (opened) renderAc();
  const scrollIdx = (firstOpenIdx >= 0) ? firstOpenIdx : res.acIdx;
  try {
    const list = document.getElementById("acList");
    const target = (list && list.querySelector) ? list.querySelector('[data-ac-idx="' + scrollIdx + '"]') : null;
    if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (typeof window !== "undefined" && window.scrollTo) { try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e3) {} }
  } catch (e4) {}
  if (!opened) showToast("이 기종은 등록된 갤리 도면이 없어 기종 카드로 이동했어요");
  updateJumpBackBar();
  return true;
}
(function bindRouteListGalleyJump() {
  const rl = document.getElementById("routeList");
  if (!rl) return;
  rl.addEventListener("click", e => {
    const t = e.target;
    const acJump = (t && t.closest) ? t.closest("[data-jump-ac]") : null;
    if (!acJump) return;
    if (openGalleyJumpBtn(acJump)) return;
    jumpToAcBySpec((acJump.dataset && acJump.dataset.jumpAcReg) || acJump.getAttribute("data-jump-ac-reg") || "", (acJump.dataset && acJump.dataset.jumpAcSub) || acJump.getAttribute("data-jump-ac-sub") || "");
  });
})();
/* ==== GALLEY-JUMP-BLOCK-END ==== */

/* ==== REG-MODAL-BLOCK-START ====
   ② 기체번호(HLxxxx) → 같은 기체의 오늘 운항 동선 타임라인 모달(#regModal).
   · liveData.flights 에서 같은 reg(끝 4자리) 편 전부 + prev/next 연결편(오늘 실시간에 없으면 prev/next 정보로 보완)
   · day(전날 연결편 포함) → 시각순 정렬. live_preview(내일·모레)에는 기체번호가 없어 포함하지 않는다. */
let regModalReg = "";
function regDigits4(reg) {
  const m = String(reg || "").toUpperCase().match(/(\d{4})$/);
  return m ? m[1] : "";
}
function regTimeMin(it) {
  if (!it) return 9999;
  let raw = "";
  if (it.d === "A") raw = (it.e && /^\d{4}$/.test(String(it.e))) ? String(it.e) : ((it.s && /^\d{4}$/.test(String(it.s))) ? String(it.s) : "");
  else raw = (it.s && /^\d{4}$/.test(String(it.s))) ? String(it.s) : ((it.e && /^\d{4}$/.test(String(it.e))) ? String(it.e) : "");
  if (!/^\d{4}$/.test(raw)) return 9999;
  return Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
}
function getRegTimeline(regRaw) {
  const target = regDigits4(regRaw);
  if (!target) return [];
  const todayMd = gtTodayMmdd();
  const flights = (liveData && liveData.flights) ? liveData.flights : {};
  const liveByFid = {};
  for (const k in flights) {
    const it = flights[k];
    if (!it) continue;
    const nf = normFid(it.f || k);
    if (nf) liveByFid[nf] = it;
  }
  const byKey = {};
  const out = [];
  const add = (it, day, src, linked) => {
    if (!it || !it.f) return;
    const fid = fmtFid4(normFid(it.f));
    const d = (it.d === "D") ? "D" : "A";
    const dayStr = gtDayStr({ day: day }) || todayMd;
    const key = fid + "|" + d + "|" + dayStr;
    if (byKey[key]) return;
    byKey[key] = true;
    out.push({ it: it, fid: fid, d: d, day: dayStr, dayNum: gtDayNum(dayStr), src: src, linked: !!linked });
  };
  /* ① 전일(어제) — live_past[어제 YYYYMMDD]에서 같은 reg(끝 4자리) 편 전부 */
  try {
    const pastObj = getPastData();
    const yKey = pvDateKey(-1);
    const pastArr = (pastObj && Array.isArray(pastObj[yKey])) ? pastObj[yKey] : [];
    const yMd = pvMdLabel(yKey);
    for (let i = 0; i < pastArr.length; i++) {
      const it = pastArr[i];
      if (!it || regDigits4(it.reg) !== target) continue;
      add(it, yMd, "past", false);
    }
  } catch (ePast) {}
  /* ② 오늘(live_icn) — 같은 reg 편 전부 + prev/next 연결편 보완 */
  for (const k2 in flights) {
    const it = flights[k2];
    if (!it || regDigits4(it.reg) !== target) continue;
    add(it, (it.day && gtDayStr(it)) || todayMd, "live", false);
    if (it.d === "D" && it.prev && it.prev.f) {
      const p = it.prev;
      const pf = normFid(p.f);
      const pLive = liveByFid[pf] || null;
      if (pLive && regDigits4(pLive.reg) === target) {
        add(pLive, (p.day && gtDayStr(p)) || (pLive.day && gtDayStr(pLive)) || todayMd, "live", false);
      } else if (!pLive || !pLive.reg) {
        add({ f: pf, d: "A", s: p.s || "", e: p.e || p.s || "", g: p.g || "", st: p.st || "", t: p.t || "", r: pLive ? (pLive.r || "") : "", ap: p.ap || "", nm: p.nm || "", reg: it.reg || regRaw, sub: (pLive && pLive.sub) || it.sub || "" }, (p.day && gtDayStr(p)) || todayMd, "live", true);
      }
    }
    if (it.d === "A" && it.next && it.next.f) {
      const nx = it.next;
      const nf2 = normFid(nx.f);
      const nLive = liveByFid[nf2] || null;
      if (nLive && regDigits4(nLive.reg) === target) {
        add(nLive, (nx.day && gtDayStr(nx)) || (nLive.day && gtDayStr(nLive)) || todayMd, "live", false);
      } else if (!nLive || !nLive.reg) {
        add({ f: nf2, d: "D", s: nx.s || "", e: nx.e || nx.s || "", g: nx.g || "", st: nx.st || "", t: nx.t || "", r: nLive ? (nLive.r || "") : "", ap: nx.ap || "", nm: nx.nm || "", reg: it.reg || regRaw, sub: (nLive && nLive.sub) || it.sub || "" }, (nx.day && gtDayStr(nx)) || todayMd, "live", true);
      }
    }
  }
  /* ③ 익일(내일) — live_preview[내일 YYYYMMDD]에서 같은 reg 편 전부 (reg 없는 편은 제외) */
  try {
    const pvObj = getPreviewData();
    const tKey = pvDateKey(1);
    const pvArr = (pvObj && Array.isArray(pvObj[tKey])) ? pvObj[tKey] : [];
    const tMd = pvMdLabel(tKey);
    for (let i = 0; i < pvArr.length; i++) {
      const it = pvArr[i];
      if (!it || regDigits4(it.reg) !== target) continue;
      add(it, tMd, "preview", false);
    }
  } catch (ePrev) {}
  out.sort((a, b) => {
    const da = (a.dayNum == null) ? 999999 : a.dayNum, db = (b.dayNum == null) ? 999999 : b.dayNum;
    if (da !== db) return da - db;
    const ta = regTimeMin(a.it), tb = regTimeMin(b.it);
    if (ta !== tb) return ta - tb;
    return a.fid.localeCompare(b.fid);
  });
  return out;
}
function regRowHtml(e, idx) {
  const it = e.it;
  const st = String(it.r || "");
  const isArr = e.d === "A";
  const stCls = /지연/.test(st) ? "warn" : (/결항|회항/.test(st) ? "bad" : (/도착|착륙|출발|탑승/.test(st) ? "ok" : ""));
  const sched = fmtTime(it.s);
  const est = fmtTime(it.e);
  const hasChg = it.e && it.e !== it.s && /^\d{4}$/.test(String(it.e));
  const timeHtml = hasChg
    ? `<s class="reg-sched">${esc(sched)}</s><span class="reg-chg">${esc(est)}</span>`
    : `<span class="reg-time-txt">${esc(sched || "-")}</span>`;
  const todayNum = gtDayNum(gtTodayMmdd());
  const relDay = regTlDayRel(e.dayNum, todayNum);
  const dayMdWd = regTlMdWd(e.dayNum);
  const dayTxt = dayMdWd ? (dayMdWd + (relDay ? " " + relDay : "")) : (e.day ? (fmtDayMd(e.day) + (relDay ? " " + relDay : "")) : "오늘");
  const dirBadge = isArr ? `<span class="chg-dir chg-dir-a">🛬 도착</span>` : `<span class="chg-dir chg-dir-d">🛫 출발</span>`;
  const hagi = normKeFid(e.fid) ? getHagiBadgeHtml(e.fid, "", it.ap || "", "") : "";
  const place = esc(it.ap || "") + (it.nm ? " " + esc(it.nm) : "");
  const route = it.ap ? (isArr ? `${place} <span class="reg-arrow">✈</span> 인천` : `인천 <span class="reg-arrow">✈</span> ${place}`) : esc(it.nm || "");
  const loc = [];
  if (it.t) loc.push(`터미널 ${esc(it.t)}`);
  if (it.g) loc.push(`탑승구 ${esc(it.g)}`);
  if (it.st && it.st !== it.g) loc.push(`주기장 ${esc(it.st)}`);
  if (it.sub) loc.push(`기종 ${esc(it.sub)}`);
  /* 오늘 편만: 출발 90분 이하 출발편 또는 그 연결 도착편(다음 출발이 urgent) → 같은 빨간 깜빡이 */
  let regUrgent = false;
  let regUrgentTxt = "";
  if (e.dayNum != null && todayNum != null && e.dayNum === todayNum) {
    if (!isArr) { regUrgent = isDepUrgentLive(it); regUrgentTxt = "임박"; }
    else { regUrgent = isNextDepUrgentLive(it.next); regUrgentTxt = "연결 임박"; }
  }
  return `<div id="regRow${idx}" class="reg-item ${isArr ? "reg-a" : "reg-d"}${regUrgent ? " card-dep-urgent" : ""}">
    <div class="reg-item-top">
      <span class="reg-day${e.dayNum != null && todayNum != null && e.dayNum === todayNum ? " reg-day-today" : ""}">${esc(dayTxt)}</span>
      <span class="reg-time">${timeHtml}</span>
      ${dirBadge}
      <span class="reg-fid">${esc(e.fid)}</span>
      ${hagi}
      ${st ? `<span class="live-status ${stCls}">${esc(st)}</span>` : ""}
      ${regUrgent ? `<span class="live-urgent-tag" title="${isArr ? "다음 연결 출발편이 90분 이내" : "출발 90분 이내"}">${regUrgentTxt}</span>` : ""}
      ${e.linked ? `<span class="reg-tag">연결편</span>` : ""}
    </div>
    <div class="reg-route">${route}</div>
    ${loc.length ? `<div class="reg-loc">${loc.join(" · ")}</div>` : ""}
  </div>`;
}
/* ---- ② 기체 하루 동선 타임라인 모델(순수 계산) + 렌더 ----
   · getRegTimeline 결과를 오늘 00:00 기준 절대 분으로 배치하고, 연속된 도착→출발 체류 구간을
     기존 촉박 기준(gtSeverityOf: 광동체 <100 주의/<75 촉박, 협동체 <75 주의/<55 촉박)으로 색 구분한다. */
const REG_TL_DAY_MIN = 1440;
let regTlDayKey = "";
function regTlHHMM(min) {
  if (min == null || !isFinite(min)) return "";
  let m = Math.round(min) % REG_TL_DAY_MIN;
  if (m < 0) m += REG_TL_DAY_MIN;
  const h = Math.floor(m / 60), mi = m % 60;
  return (h < 10 ? "0" : "") + h + ":" + (mi < 10 ? "0" : "") + mi;
}
function regTlPct(min) {
  if (min == null || !isFinite(min)) return 0;
  return Math.max(0, Math.min(100, min / REG_TL_DAY_MIN * 100));
}
function regTlNowMinKST(ms) {
  const t = (typeof ms === "number" && isFinite(ms)) ? ms : Date.now();
  const d = new Date(t + 9 * 3600000);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}
// 유효 시각(변경 e 우선, 없으면 예정 s) — 분(0~1439), 실패 시 null
function regTlEffMin(it) {
  if (!it) return null;
  const eM = gtParseHHMM(it.e);
  if (eM != null) return eM;
  return gtParseHHMM(it.s);
}
// 오늘 00:00 기준 절대 분(전날은 음수, 다음날은 1440 초과). 계산 불가면 null
function regTlItemAbsMin(entry, todayDayNum) {
  if (!entry || !entry.it) return null;
  const m = regTlEffMin(entry.it);
  if (m == null) return null;
  if (entry.dayNum == null || todayDayNum == null) return (m >= 0 && m <= REG_TL_DAY_MIN) ? m : null;
  return (entry.dayNum - todayDayNum) * REG_TL_DAY_MIN + m;
}
function regTlSeverity(mins, sub) {
  const s = gtSeverityOf(mins, sub);
  if (s === "red") return "red";
  if (s === "yellow") return "warn";
  return "ok";
}
function buildRegRangeModel(entries, startDayNum, dayCount, todayDayNum, nowMin) {
  const list = Array.isArray(entries) ? entries : [];
  const dc = Math.max(1, dayCount || 1);
  const totalMin = REG_TL_DAY_MIN * dc;
  const points = [];
  for (let i = 0; i < list.length; i++) {
    const e = list[i];
    if (!e || !e.it) continue;
    const eff = regTlEffMin(e.it);
    let abs = null;
    if (eff != null && e.dayNum != null && startDayNum != null) abs = (e.dayNum - startDayNum) * REG_TL_DAY_MIN + eff;
    const sM = gtParseHHMM(e.it.s);
    const eM = gtParseHHMM(e.it.e);
    const hasChg = sM != null && eM != null && eM !== sM;
    const min = (abs == null || abs < 0 || abs > totalMin) ? null : abs;
    points.push({
      idx: i, fid: e.fid || e.it.f || "", d: (e.d === "D" ? "D" : "A"),
      day: e.day || "", dayNum: e.dayNum, linked: !!e.linked, src: e.src || "",
      absMin: abs, min: min, inDay: min != null,
      hm: eff == null ? "" : regTlHHMM(eff),
      schedHm: sM == null ? "" : regTlHHMM(sM), chg: hasChg,
      sub: String(e.it.sub || "").trim(), raw: e.it
    });
  }
  const bars = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], d = points[i + 1];
    if (a.d !== "A" || d.d !== "D") continue;
    if (a.absMin == null || d.absMin == null) continue;
    const mins = d.absMin - a.absMin;
    if (!(mins > 0) || mins > GT_MAX_MIN) continue;
    if (d.absMin <= 0 || a.absMin >= totalMin) continue;
    const startMin = Math.max(0, a.absMin);
    const endMin = Math.min(totalMin, d.absMin);
    if (endMin <= startMin) continue;
    const sub = d.sub || a.sub || "";
    bars.push({
      aIdx: a.idx, dIdx: d.idx, startMin: startMin, endMin: endMin, mins: mins,
      sev: regTlSeverity(mins, sub), sub: sub,
      clippedStart: a.absMin < 0, clippedEnd: d.absMin > totalMin
    });
  }
  const hasTime = points.some(function (p) { return p.min != null; });
  const visible = points.filter(function (p) { return p.min != null; });
  let nowAbs = null;
  if (nowMin != null && todayDayNum != null && startDayNum != null && todayDayNum >= startDayNum && todayDayNum < startDayNum + dc) {
    nowAbs = (todayDayNum - startDayNum) * REG_TL_DAY_MIN + nowMin;
  }
  return { points: points, visible: visible, bars: bars, hasTime: hasTime, any: points.length > 0, single: points.length === 1, nowMin: nowMin, startDayNum: startDayNum, dayCount: dc, totalMin: totalMin, nowAbs: nowAbs };
}
/* 하루(오늘) 한정 호환 래퍼 — 0~1440분 기준 */
function buildRegTimelineModel(entries, todayDayNum, nowMin) {
  return buildRegRangeModel(entries, todayDayNum, 1, todayDayNum, nowMin);
}
function regTlDayRel(dayNum, todayNum) {
  if (dayNum == null || todayNum == null) return "";
  if (dayNum === todayNum) return "오늘";
  if (dayNum === todayNum - 1) return "전일";
  if (dayNum === todayNum + 1) return "익일";
  return dayNum < todayNum ? "전일" : "익일";
}
function regTlMdOfDayNum(dayNum) {
  if (dayNum == null) return "";
  try {
    const dt = new Date(dayNum * 86400000);
    const mm = (dt.getUTCMonth() + 1 < 10 ? "0" : "") + (dt.getUTCMonth() + 1);
    const dd = (dt.getUTCDate() < 10 ? "0" : "") + dt.getUTCDate();
    return mm + "/" + dd;
  } catch (e) { return ""; }
}
function regTlWeekday(dayNum) {
  if (dayNum == null) return "";
  try { return ["일", "월", "화", "수", "목", "금", "토"][new Date(dayNum * 86400000).getUTCDay()] || ""; } catch (e) { return ""; }
}
/* "12/31(목)" — 0채운 MM/DD + (요일) */
function regTlMdWd(dayNum) {
  const md = regTlMdOfDayNum(dayNum);
  const wd = regTlWeekday(dayNum);
  return md ? (md + (wd ? "(" + wd + ")" : "")) : "";
}
/* "12/31(목) 오늘" — 날짜 + 전일/오늘/익일 구분 */
function regTlDayFull(dayNum, todayNum) {
  const md = regTlMdWd(dayNum);
  const rel = regTlDayRel(dayNum, todayNum);
  return (md + (rel ? " " + rel : "")).trim();
}
// 라벨 좌우 겹침 방지 — 갭이 gapPct 미만이면 아래 줄(row 1)로
function regTlAssignRows(items, gapPct) {
  const last = [-999, -999];
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const pct = items[i].pct;
    let row = (pct - last[0] >= gapPct) ? 0 : 1;
    if (row === 1 && pct - last[1] < gapPct) row = 0;
    last[row] = pct;
    out.push(row);
  }
  return out;
}
function regTlAlignCls(pct) {
  if (pct < 2.5) return " al-l";
  if (pct > 97.5) return " al-r";
  return "";
}
function regTlLabelHtml(p, row, alignCls, isArr, pctVal, dayRel, dayMd) {
  const cls = "reg-tl-ev " + (isArr ? "a" : "d") + alignCls;
  const top = row * 14;
  const dTxt = dayMd || "";
  const dayPre = (dTxt ? (dTxt + " ") : "") + (dayRel ? (dayRel + " ") : "");
  const title = dayPre + (isArr ? "도착 " : "출발 ") + p.fid + " " + (p.hm || "-") + (p.chg ? (" (예정 " + p.schedHm + ")") : "") + " · 탭하면 편 카드로 이동";
  return `<button type="button" class="${cls}" data-reg-tl-idx="${p.idx}" style="left:${pctVal.toFixed(2)}%;top:${top}px" title="${esc(title)}" aria-label="${esc(title)}"><span class="ev-day">${esc(dTxt)}</span><span class="ev-fid">${esc(p.fid)}</span><span class="ev-hm">${esc(p.hm)}</span></button>`;
}
const REG_TL_DAY_W = 440;
let regTlRange = { startDayNum: null, dayCount: 1, totalMin: REG_TL_DAY_MIN };
function renderRegTimeline(entries) {
  const wrap = document.getElementById("regTimeline");
  if (!wrap) return;
  const todayMd = gtTodayMmdd();
  regTlDayKey = todayMd;
  const todayNum = gtDayNum(todayMd);
  const nowMin = regTlNowMinKST();
  const list = Array.isArray(entries) ? entries : [];
  let minD = null, maxD = null;
  for (let i = 0; i < list.length; i++) {
    const dn = list[i] ? list[i].dayNum : null;
    if (dn == null) continue;
    if (minD == null || dn < minD) minD = dn;
    if (maxD == null || dn > maxD) maxD = dn;
  }
  if (minD == null && todayNum != null) { minD = todayNum; maxD = todayNum; }
  let dayCount = (minD != null && maxD != null) ? (maxD - minD + 1) : 1;
  if (!(dayCount >= 1)) dayCount = 1;
  if (dayCount > 3) dayCount = 3;
  const startDayNum = minD;
  const model = buildRegRangeModel(list, startDayNum, dayCount, todayNum, nowMin);
  regTlRange = { startDayNum: startDayNum, dayCount: dayCount, totalMin: model.totalMin };
  if (!model.any) { wrap.hidden = true; wrap.innerHTML = ""; return; }
  wrap.hidden = false;
  const totalMin = model.totalMin;
  const innerW = Math.max(REG_TL_DAY_W * dayCount, 560);
  const pctOf = function (abs) { return Math.max(0, Math.min(100, abs / totalMin * 100)); };
  const regLabel = regDigits4(regModalReg) ? ("HL" + regDigits4(regModalReg)) : String(regModalReg || "").toUpperCase();
  const legBars = model.bars.length
    ? `<span class="lg"><i class="b-ok"></i>여유</span><span class="lg"><i class="b-warn"></i>주의</span><span class="lg"><i class="b-red"></i>촉박</span>`
    : "";
  const lastDayNum = startDayNum + dayCount - 1;
  const rangeTxt = (dayCount === 1)
    ? regTlDayFull(startDayNum, todayNum)
    : (regTlDayFull(startDayNum, todayNum) + " ~ " + regTlDayFull(lastDayNum, todayNum));
  const headHtml = `<div class="reg-tl-head"><span class="reg-tl-title">🛫 2일 이동경로 타임라인 <b>${esc(regLabel)}</b></span><span class="reg-tl-leg"><span class="lg"><i class="d-a"></i>도착</span><span class="lg"><i class="d-d"></i>출발</span>${legBars}</span></div>`;
  let subTxt = "";
  if (!model.hasTime) {
    subTxt = "시각 정보를 읽을 수 없어요 · 아래 편 목록에서 확인하세요";
  } else if (!model.bars.length) {
    subTxt = `${rangeTxt} · ${model.points.length}편 · 막대 없음 · 눌러서 아래 편 카드로 이동`;
  } else {
    const bodies = {};
    model.bars.forEach(function (b) { bodies[gtBodyClass(b.sub)] = true; });
    let thTxt = "";
    if (Object.keys(bodies).length === 1) {
      const th = gtThresholds(model.bars[0].sub);
      const bl = th.body === "W" ? "광동체" : (th.body === "N" ? "협동체" : "공통");
      thTxt = ` (${bl} 주의 <${th.warn}분 / 촉박 <${th.red}분)`;
    }
    subTxt = `${rangeTxt} · 막대 = 도착→출발 체류${thTxt} · 좌우로 밀어 전일·오늘·익일 확인 · 누르면 아래 편 카드로`;
  }
  const subHtml = `<div class="reg-tl-sub">${esc(subTxt)}</div>`;
  if (!model.hasTime) { wrap.innerHTML = headHtml + subHtml; return; }
  let ticks = "", hrs = "", bands = "";
  for (let d = 0; d < dayCount; d++) {
    const dn = startDayNum + d;
    const dayPctL = d / dayCount * 100, dayPctW = 100 / dayCount;
    const rel = regTlDayRel(dn, todayNum);
    const dFull = regTlMdWd(dn) || regTlMdOfDayNum(dn);
    const isToday = (dn === todayNum);
    bands += `<div class="reg-tl-band${d % 2 ? " odd" : ""}${isToday ? " today" : ""}" style="left:${dayPctL.toFixed(3)}%;width:${dayPctW.toFixed(3)}%"></div>`;
    bands += `<div class="reg-tl-bandlbl${isToday ? " today" : ""}" style="left:${(dayPctL + (d === 0 ? 0.4 : 1.0)).toFixed(3)}%">${esc(dFull)}<span class="reg-tl-bandrel">${esc(rel)}</span></div>`;
    for (let h = 0; h <= 23; h++) {
      const pct = pctOf(d * REG_TL_DAY_MIN + h * 60);
      const major = (h % 3 === 0);
      ticks += `<span class="reg-tl-tick${major ? " major" : ""}" style="left:${pct.toFixed(3)}%"></span>`;
      if (major) hrs += `<span class="reg-tl-hr${(h === 0 && d === 0) ? " edge-l" : ""}" style="left:${pct.toFixed(3)}%">${h < 10 ? "0" : ""}${h}</span>`;
    }
  }
  ticks += `<span class="reg-tl-tick major" style="left:100%"></span>`;
  hrs += `<span class="reg-tl-hr edge-r" style="left:100%">24</span>`;
  const arrPts = model.visible.filter(function (p) { return p.d === "A"; });
  const depPts = model.visible.filter(function (p) { return p.d === "D"; });
  const gapPct = Math.max(2.5, 120 / innerW * 100);
  const arrRows = regTlAssignRows(arrPts.map(function (p) { return { pct: pctOf(p.absMin) }; }), gapPct);
  const depRows = regTlAssignRows(depPts.map(function (p) { return { pct: pctOf(p.absMin) }; }), gapPct);
  const arrLabels = arrPts.map(function (p, i) { const pc = pctOf(p.absMin); return regTlLabelHtml(p, arrRows[i], regTlAlignCls(pc), true, pc, regTlDayRel(p.dayNum, todayNum), regTlMdWd(p.dayNum)); }).join("");
  const depLabels = depPts.map(function (p, i) { const pc = pctOf(p.absMin); return regTlLabelHtml(p, depRows[i], regTlAlignCls(pc), false, pc, regTlDayRel(p.dayNum, todayNum), regTlMdWd(p.dayNum)); }).join("");
  const dots = model.visible.map(function (p) {
    const pct = pctOf(p.absMin);
    const lbl = regTlDayFull(p.dayNum, todayNum) + " · " + (p.d === "A" ? "도착 " : "출발 ") + p.fid + " " + p.hm + " · 탭하면 편 카드로 이동";
    return `<button type="button" class="reg-tl-dot ${p.d === "A" ? "a" : "d"}" data-reg-tl-idx="${p.idx}" style="left:${pct.toFixed(2)}%" aria-label="${esc(lbl)}" title="${esc(lbl)}"></button>`;
  }).join("");
  const barsHtml = model.bars.map(function (b) {
    const sp = pctOf(b.startMin), ep = pctOf(b.endMin);
    const w = Math.max(0.8, ep - sp);
    const mid = (sp + ep) / 2;
    let lcls = "";
    if (mid < 10) lcls = " al-l"; else if (mid > 90) lcls = " al-r";
    const txt = (b.sev === "ok" ? "" : "⚠️ ") + formatGroundTime(b.mins);
    const tip = "체류 " + formatGroundTime(b.mins) + (b.sev === "red" ? " · 촉박" : (b.sev === "warn" ? " · 주의" : " · 여유")) + (b.clippedStart ? " (전일 도착)" : "") + (b.clippedEnd ? " (익일 출발)" : "") + " · 탭하면 도착 편 카드로 이동";
    return `<button type="button" class="reg-tl-bar ${b.sev}" data-reg-tl-idx="${b.aIdx}" style="left:${sp.toFixed(2)}%;width:${w.toFixed(2)}%" title="${esc(tip)}" aria-label="${esc(tip)}"><span class="reg-tl-dur${lcls}">${esc(txt)}</span></button>`;
  }).join("");
  let nowHtml = "";
  if (model.nowAbs != null) {
    const nowPct = pctOf(model.nowAbs);
    nowHtml = `<div class="reg-tl-now${regTlAlignCls(nowPct)}" style="left:${nowPct.toFixed(2)}%"><span class="reg-tl-now-tag">지금 ${esc(regTlMdWd(todayNum))} ${regTlHHMM(nowMin)}</span></div>`;
  }
  wrap.innerHTML = headHtml + subHtml +
    `<div class="reg-tl-scroll" id="regTlScroll"><div class="reg-tl-inner" style="width:${innerW}px">` +
      bands + ticks + hrs +
      `<div class="reg-tl-lane tp">${arrLabels}</div>` +
      barsHtml + dots +
      `<div class="reg-tl-lane bt">${depLabels}</div>` +
      nowHtml +
    `</div></div>`;
  try {
    const sc = document.getElementById("regTlScroll");
    if (sc) {
      const w = sc.scrollWidth || innerW;
      const cw = sc.clientWidth || 0;
      const focusPct = (model.nowAbs != null) ? pctOf(model.nowAbs) : 0;
      const nowPx = w * (focusPct / 100);
      sc.scrollLeft = Math.max(0, Math.min(Math.max(0, w - cw), nowPx - cw * 0.55));
    }
  } catch (e) {}
}
function refreshRegTlNowMarker() {
  const wrap = document.getElementById("regTimeline");
  if (!wrap || wrap.hidden) return;
  const modal = document.getElementById("regModal");
  if (!modal || !modal.classList.contains("open")) return;
  const todayMd = gtTodayMmdd();
  if (regTlDayKey && regTlDayKey !== todayMd) { renderRegModal(); return; }
  const line = wrap.querySelector(".reg-tl-now");
  if (!line) return;
  const nowMin = regTlNowMinKST();
  const todayNum = gtDayNum(todayMd);
  const r = regTlRange || {};
  if (todayNum == null || r.startDayNum == null || !(r.dayCount > 0)) return;
  if (todayNum < r.startDayNum || todayNum >= r.startDayNum + r.dayCount) return;
  const totalMin = r.totalMin || (REG_TL_DAY_MIN * r.dayCount);
  const pct = Math.max(0, Math.min(100, ((todayNum - r.startDayNum) * REG_TL_DAY_MIN + nowMin) / totalMin * 100));
  line.style.left = pct.toFixed(2) + "%";
  line.classList.remove("al-l", "al-r");
  const al = regTlAlignCls(pct).trim();
  if (al) line.classList.add(al);
  const tg = line.querySelector(".reg-tl-now-tag");
  if (tg) tg.textContent = "지금 " + regTlMdWd(todayNum) + " " + regTlHHMM(nowMin);
}
function focusRegRow(idx) {
  const n = Number(idx);
  if (!isFinite(n) || n < 0) return;
  const row = document.getElementById("regRow" + n);
  if (!row) return;
  try { row.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { try { row.scrollIntoView(); } catch (e2) {} }
  row.classList.remove("reg-item-hit");
  void row.offsetWidth;
  row.classList.add("reg-item-hit");
  if (row._hitTimer) clearTimeout(row._hitTimer);
  row._hitTimer = setTimeout(function () { try { row.classList.remove("reg-item-hit"); } catch (e) {} }, 1700);
}
function renderRegModal() {
  const listEl = document.getElementById("regList");
  const metaEl = document.getElementById("regMeta");
  const toolsEl = document.getElementById("regToolRow");
  const target = regDigits4(regModalReg);
  const timeline = getRegTimeline(regModalReg);
  const acIdx = target ? findAcIndexByRegText(target) : -1;
  if (toolsEl) {
    toolsEl.innerHTML = acIdx >= 0
      ? `<button class="reg-tool-btn" type="button" data-reg-to-ac="${esc(regModalReg)}" aria-label="${esc(regModalReg)} 기종·갤리에서 보기">${ICO_GALLEY} 기종·갤리에서 보기</button>`
      : "";
  }
  const todayNum = gtDayNum(gtTodayMmdd());
  let cPast = 0, cToday = 0, cNext = 0;
  for (let i = 0; i < timeline.length; i++) {
    const dn = timeline[i].dayNum;
    if (dn == null || todayNum == null) continue;
    if (dn === todayNum) cToday++;
    else if (dn === todayNum - 1) cPast++;
    else if (dn === todayNum + 1) cNext++;
  }
  if (metaEl) {
    if (timeline.length) {
      const parts = [];
      if (cPast) parts.push(regTlDayFull(todayNum - 1, todayNum) + " " + cPast);
      if (cToday) parts.push(regTlDayFull(todayNum, todayNum) + " " + cToday);
      if (cNext) parts.push(regTlDayFull(todayNum + 1, todayNum) + " " + cNext);
      metaEl.textContent = "전일·오늘·익일 이동경로 " + timeline.length + "편 (" + parts.join(" · ") + ") · 시각순 · 예정→변경";
    } else {
      metaEl.textContent = "어제·오늘·내일 실시간 운항 정보에 이 기체 편이 없어요";
    }
  }
  if (!listEl) return;
  if (!timeline.length) {
    renderRegTimeline(timeline);
    listEl.innerHTML = `<div class="empty"><strong>이 기체의 2일 운항 정보가 없어요</strong>${esc(String(regModalReg || "").toUpperCase())} 편이 어제·오늘·내일 실시간 운항 정보에 아직 배정되지 않았어요.</div>`;
    return;
  }
  renderRegTimeline(timeline);
  let html = "";
  let lastDay = null;
  for (let i = 0; i < timeline.length; i++) {
    const e = timeline[i];
    if (e.day !== lastDay) {
      lastDay = e.day;
      let cnt = 0;
      for (let j = i; j < timeline.length; j++) { if (timeline[j].day === e.day) cnt++; }
      const rel = regTlDayRel(e.dayNum, todayNum);
      const gDate = regTlMdWd(e.dayNum) || e.day;
      html += `<div class="reg-daygroup${rel === "오늘" ? " today" : ""}"><span class="reg-daygroup-date">${esc(gDate)}</span><span class="reg-daygroup-rel">${esc(rel)}</span><span class="reg-daygroup-cnt">${cnt}편</span></div>`;
    }
    html += regRowHtml(e, i);
  }
  listEl.innerHTML = html;
}
function openRegModal(regRaw) {
  const modal = document.getElementById("regModal");
  if (!modal) return;
  regModalReg = String(regRaw || "").toUpperCase();
  const target = regDigits4(regModalReg);
  const titleEl = document.getElementById("regTitle");
  if (titleEl) titleEl.textContent = (target ? "HL" + target : regModalReg) + " 기체 2일 이동경로";
  renderRegModal();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("reg-lock");
  updateScrollNav();
  pushModalHistory("regModal");
}
function closeRegModal(fromPopstate, opts) {
  const modal = document.getElementById("regModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("reg-lock");
  updateScrollNav();
  if (opts && opts.keepHistory) {
    // 점프로 이어지는 닫기: history.back() 없이 모달 스택에서만 제거(호출자가 현재 엔트리를 점프 엔트리로 교체)
    const at = modalHistoryStack.lastIndexOf("regModal");
    if (at >= 0) modalHistoryStack.splice(at, 1);
  } else if (fromPopstate !== true) {
    backModalHistory("regModal");
  }
}
(function bindRegModal() {
  const modal = document.getElementById("regModal");
  if (!modal) return;
  const cl = document.getElementById("regClose");
  if (cl) cl.addEventListener("click", () => closeRegModal(false));
  const bb = document.getElementById("regBottomBack");
  if (bb) bb.addEventListener("click", () => closeRegModal(false));
  const tb = document.getElementById("regTopBack");
  if (tb) tb.addEventListener("click", () => closeRegModal(false));
  modal.addEventListener("click", ev => {
    if (ev.target === ev.currentTarget) { closeRegModal(false); return; }
    const t = ev.target;
    const toAc = (t && t.closest) ? t.closest("[data-reg-to-ac]") : null;
    if (toAc) {
      const reg = (toAc.dataset && toAc.dataset.regToAc) || toAc.getAttribute("data-reg-to-ac") || regModalReg;
      // jumpToAcBySpec이 #regModal을 감지해 모달을 닫고 그 히스토리 엔트리를 점프 엔트리로 교체한다
      jumpToAcBySpec(reg, "");
      return;
    }
    const tlHit = (t && t.closest) ? t.closest("[data-reg-tl-idx]") : null;
    if (tlHit) {
      focusRegRow(tlHit.getAttribute("data-reg-tl-idx"));
    }
  });
  document.addEventListener("keydown", ev => { if (ev && ev.key === "Escape") closeRegModal(false); });
})();
/* ==== REG-MODAL-BLOCK-END ==== */


/* ==== FID-CHG-MODAL-BLOCK-START ====
   2027-01-01 지시: 출도착·스케쥴 카드의 편명을 누르면 최근 2일(어제+오늘) 기종(sub)·AC(reg) 변경 기록 모달.
   · 데이터: data/live_changes.json (bootstrap이 localStorage["live_changes"]에 넣고 2분 자동 갱신이 갱신)
   · 카드 편명(.live-fid·.pv-fid·.sched-fid)에 data-fid-chg → 누르면 모달, 기록 있는 편만 작은 점(.chg-dot)
   · 데이터가 없거나 깨져 있어도 앱 동작에는 영향 0 */
let liveChangesData = null;
function parseLiveChangesText(text) {
  try {
    const o = JSON.parse(text);
    if (!o || typeof o !== "object") return null;
    return {
      updated_at: String(o.updated_at || ""),
      days: Array.isArray(o.days) ? o.days.map(function (x) { return String(x || ""); }) : [],
      last: (o.last && typeof o.last === "object") ? o.last : {},
      changes: (o.changes && typeof o.changes === "object") ? o.changes : {}
    };
  } catch (e) { return null; }
}
function loadLiveChangesFromStorage() {
  try {
    const raw = localStorage.getItem("live_changes");
    if (!raw) return;
    const o = parseLiveChangesText(raw);
    if (o) liveChangesData = o;
  } catch (e) {}
}
loadLiveChangesFromStorage();
function applyLiveChangesText(text) {
  const o = parseLiveChangesText(text);
  if (!o) return false;
  liveChangesData = o;
  try { localStorage.setItem("live_changes", text); } catch (e) {}
  return true;
}
function chgFidRecords(fid) {
  const k = normFid(fid || "");
  if (!k || !liveChangesData || !liveChangesData.changes) return [];
  const arr = liveChangesData.changes[k] || liveChangesData.changes[String(fid || "").toUpperCase()] || null;
  if (!Array.isArray(arr)) return [];
  return arr.filter(function (x) { return x && typeof x === "object"; });
}
function chgFidHas(fid) { return chgFidRecords(fid).length > 0; }
function chgDotHtml(fid) {
  if (!chgFidHas(fid)) return "";
  return '<span class="chg-dot" aria-hidden="true"></span>';
}
function chgDaysLabel() {
  const days = (liveChangesData && Array.isArray(liveChangesData.days)) ? liveChangesData.days : [];
  if (days.length >= 2) {
    const y = String(days[0] || ""), t = String(days[days.length - 1] || "");
    return { yday: y.slice(4, 6) + "/" + y.slice(6, 8), today: t.slice(4, 6) + "/" + t.slice(6, 8), ykey: y, tkey: t };
  }
  const now = new Date(Date.now() + 9 * 3600 * 1000);
  const y = new Date(now.getTime() - 86400000);
  const md = function (d) { return ("0" + (d.getUTCMonth() + 1)).slice(-2) + "/" + ("0" + d.getUTCDate()).slice(-2); };
  return { yday: md(y), today: md(now), ykey: y.toISOString().slice(0, 10).replace(/-/g, ""), tkey: now.toISOString().slice(0, 10).replace(/-/g, "") };
}
function chgCurrentValues(fid) {
  const k = normFid(fid || "");
  const d = chgDaysLabel();
  let reg = "", sub = "";
  try {
    const lm = (liveChangesData && liveChangesData.last && liveChangesData.last[d.tkey]) ? liveChangesData.last[d.tkey][k] : null;
    if (lm) { reg = String(lm.reg || ""); sub = String(lm.sub || ""); }
  } catch (e) {}
  try {
    const fl = (liveData && liveData.flights) ? liveData.flights : null;
    const rec = fl ? (fl[k] || fl[fid] || null) : null;
    if (rec) { if (rec.reg) reg = String(rec.reg); if (rec.sub) sub = String(rec.sub); }
  } catch (e2) {}
  return { reg: reg, sub: sub };
}
let fidChgFid = "";
function fidChgRowHtml(c) {
  const kind = String(c.kind || "");
  const fromReg = String(c.from_reg || ""), toReg = String(c.to_reg || "");
  const fromSub = String(c.from_sub || ""), toSub = String(c.to_sub || "");
  const regChg = (kind === "reg" || kind === "both") && toReg && fromReg !== toReg;
  const subChg = (kind === "sub" || kind === "both") && toSub && fromSub !== toSub;
  let label = "변경";
  let kcls = "reg";
  if (regChg && subChg) { label = "AC·기종 변경"; kcls = "both"; }
  else if (regChg) { label = "AC 변경"; kcls = "reg"; }
  else if (subChg) { label = "기종 변경"; kcls = "sub"; }
  const vals = [];
  if (regChg) vals.push('<span class="fidchg-val">' + esc(fromReg || "-") + ' <b class="fidchg-arrow">→</b> ' + esc(toReg || "-") + '</span>');
  if (subChg) vals.push('<span class="fidchg-val">' + esc(fromSub || "-") + ' <b class="fidchg-arrow">→</b> ' + esc(toSub || "-") + '</span>');
  if (!vals.length) vals.push('<span class="fidchg-val">' + esc(fromReg || fromSub || "-") + ' <b class="fidchg-arrow">→</b> ' + esc(toReg || toSub || "-") + '</span>');
  return '<div class="fidchg-item fidchg-' + kcls + '">' +
    '<div class="fidchg-item-top"><span class="fidchg-when">' + esc(String(c.mmdd || "")) + ' ' + esc(String(c.t || "")) + '</span>' +
    '<span class="fidchg-kind fidchg-kind-' + kcls + '">' + esc(label) + '</span></div>' +
    '<div class="fidchg-vals">' + vals.join("") + '</div></div>';
}
function renderFidChgModal() {
  const titleEl = document.getElementById("fidChgTitle");
  const metaEl = document.getElementById("fidChgMeta");
  const nowEl = document.getElementById("fidChgNow");
  const listEl = document.getElementById("fidChgList");
  const disp = fmtFid4(fidChgFid);
  if (titleEl) titleEl.textContent = disp + " · 기종·AC 변경 기록";
  const d = chgDaysLabel();
  if (metaEl) metaEl.textContent = "최근 2일 (어제 " + d.yday + " ~ 오늘 " + d.today + ")";
  if (nowEl) {
    const cv = chgCurrentValues(fidChgFid);
    const parts = [];
    if (cv.reg) parts.push('<b>' + esc(cv.reg) + '</b>');
    if (cv.sub) parts.push('<b>' + esc(cv.sub) + '</b>');
    nowEl.innerHTML = parts.length ? ('현재: ' + parts.join(' · ')) : "";
    nowEl.hidden = !parts.length;
  }
  if (!listEl) return;
  const recs = chgFidRecords(fidChgFid).slice().sort(function (a, b) {
    const ka = String(a.day || "") + String(a.t || "");
    const kb = String(b.day || "") + String(b.t || "");
    return ka < kb ? 1 : (ka > kb ? -1 : 0);
  });
  if (!recs.length) {
    listEl.innerHTML = '<div class="fidchg-empty"><strong>최근 2일(어제~오늘) 기종·AC 변경 기록이 없어요.</strong><span>' + esc(disp) + ' 편은 어제·오늘 기종·AC 넘버가 바뀐 적이 없어요.</span></div>';
    return;
  }
  listEl.innerHTML = recs.map(fidChgRowHtml).join("");
}
function openFidChgModal(fidRaw) {
  const fid = normFid(fidRaw || "");
  if (!fid) return;
  if (!liveChangesData) { try { loadLiveChangesFromStorage(); } catch (e0) {} }
  const modal = document.getElementById("fidChgModal");
  if (!modal) return;
  fidChgFid = fid;
  renderFidChgModal();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("reg-lock");
  updateScrollNav();
  pushModalHistory("fidChgModal");
}
function closeFidChgModal(fromPopstate) {
  const modal = document.getElementById("fidChgModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("reg-lock");
  updateScrollNav();
  if (fromPopstate !== true) backModalHistory("fidChgModal");
}
(function bindFidChgModal() {
  const modal = document.getElementById("fidChgModal");
  if (!modal) return;
  const cl = document.getElementById("fidChgClose");
  if (cl) cl.addEventListener("click", () => closeFidChgModal(false));
  const bb = document.getElementById("fidChgBottomBack");
  if (bb) bb.addEventListener("click", () => closeFidChgModal(false));
  const tb = document.getElementById("fidChgTopBack");
  if (tb) tb.addEventListener("click", () => closeFidChgModal(false));
  modal.addEventListener("click", ev => { if (ev.target === ev.currentTarget) closeFidChgModal(false); });
  document.addEventListener("keydown", ev => {
    if (!ev) return;
    if (ev.key === "Escape") { closeFidChgModal(false); return; }
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const t = ev.target;
    const el = (t && t.closest) ? t.closest("[data-fid-chg]") : null;
    if (!el) return;
    if (ev.preventDefault) ev.preventDefault();
    openFidChgModal((el.dataset && el.dataset.fidChg) || el.getAttribute("data-fid-chg") || "");
  });
})();
/* ==== FID-CHG-MODAL-BLOCK-END ==== */


/* ==== DEP-CHG-BADGE-BLOCK-START ====
   2027-01-02 지시: "출발편에 전일밤21시부터 출발당일까지 ac나 기종이 바뀐 편명에는 카드안에 빨강배찌 달아줘"
   · 출발편(d === "D") 카드 안 빨강 알약 배지(.dep-chg-badge) — 출도착 탭 출발 방향(.live-row) · 미리보기 출발 카드(.pv-item) · 스케쥴 탭 오른쪽 출발편 카드(도착편·왼쪽 도착 카드엔 달지 않는다)
   · 판정: data/live_changes.json 의 changes[fid] 항목 중 AC(reg)·기종(sub) 변경이 [전날 21:00 KST ~ 출발 당일 23:59] 안에 있는 것
     - 2027-01-02 스키마 {day:운항일 YYYYMMDD, mmdd+t:관측 시점, kind:"reg"|"sub"|"both", from_reg, to_reg, from_sub, to_sub, src} 와
       {day, at:"MM/DD HH:MM", field, from, to} 스키마 둘 다 지원
     - day(운항일)가 출발 당일·전날인 기록만 본다 — 예정편(내일·모레) 기록이 오늘 같은 편명 카드에 붙지 않게
     - 연도 경계(12/31 → 01/01) 안전: MM/DD 는 기준 출발일과 가장 가까운 해로 보정
   · 문구: AC만 → "AC 변경" · 기종만 → "기종 변경" · 둘 다 → "AC·기종 변경" · 변경 없으면 "" (표시 안 함)
   · 배지 탭 → data-fid-chg → 기존 최근 2일 기종·AC 변경 기록 모달(openFidChgModal) */
function depChgDayOrdinal(ymd) {
  const s = String(ymd || "").replace(/[^0-9]/g, "");
  if (s.length !== 8) return NaN;
  const y = Number(s.slice(0, 4)), m = Number(s.slice(4, 6)), d = Number(s.slice(6, 8));
  if (!y || !m || !d) return NaN;
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}
/* "MM/DD" → 기준 출발일(YYYYMMDD)과 가장 가까운 해의 YYYYMMDD — 12/31 ↔ 01/01 연도 경계 안전 */
function depChgYearFix(mmdd, flightDayYmd) {
  const m = String(mmdd || "").trim().match(/^(\d{1,2})[\/.\-](\d{1,2})$/);
  const b = String(flightDayYmd || "").replace(/[^0-9]/g, "");
  if (!m || b.length !== 8) return "";
  const by = Number(b.slice(0, 4));
  const baseOrd = depChgDayOrdinal(b);
  if (!isFinite(baseOrd)) return "";
  let best = "", bestAbs = Infinity;
  for (let dy = -1; dy <= 1; dy++) {
    const cand = String(by + dy) + ("0" + Number(m[1])).slice(-2) + ("0" + Number(m[2])).slice(-2);
    const ord = depChgDayOrdinal(cand);
    if (!isFinite(ord)) continue;
    const abs = Math.abs(ord - baseOrd);
    if (abs < bestAbs) { bestAbs = abs; best = cand; }
  }
  return best;
}
function depChgYmdFromOrdinal(ord) {
  const dt = new Date(ord * 86400000);
  return String(dt.getUTCFullYear()) + ("0" + (dt.getUTCMonth() + 1)).slice(-2) + ("0" + dt.getUTCDate()).slice(-2);
}
/* 변경 기록 1건의 관측 일시 → {ymd, hhmm, mmdd, ts}
   · 2027-01-02 스키마: day = 운항일(YYYYMMDD) · mmdd+t = 변경을 관측한 시점(예정편이면 운항일 전날일 수 있음) · src="preview" 가능
   · at("MM/DD HH:MM" · "YYYY-MM-DD HH:MM" · "HH:MM") 형식도 지원 · mmdd 가 없으면 day 를 관측 날짜로 본다 */
function depChgParseWhen(c, flightDayYmd) {
  let ymd = "", hh = -1, mi = -1, m;
  const at = String(c.at || "").trim();
  if (at && (m = at.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})[ T]+(\d{1,2}):(\d{2})/))) {
    ymd = m[1] + ("0" + Number(m[2])).slice(-2) + ("0" + Number(m[3])).slice(-2); hh = Number(m[4]); mi = Number(m[5]);
  } else if (at && (m = at.match(/^(\d{4})(\d{2})(\d{2})[ T]+(\d{1,2}):(\d{2})/))) {
    ymd = m[1] + m[2] + m[3]; hh = Number(m[4]); mi = Number(m[5]);
  } else if (at && (m = at.match(/^(\d{1,2})[\/.\-](\d{1,2})[ T]+(\d{1,2}):(\d{2})/))) {
    ymd = depChgYearFix(m[1] + "/" + m[2], flightDayYmd); hh = Number(m[3]); mi = Number(m[4]);
  }
  if (hh < 0) {
    const tRaw = String(c.t || (at ? at.split(/[ T]/).pop() : "") || "").trim();
    const tm = tRaw.match(/^(\d{1,2}):(\d{2})/);
    if (tm) { hh = Number(tm[1]); mi = Number(tm[2]); }
  }
  if (hh < 0 || hh > 23 || mi < 0 || mi > 59) return null;
  if (!ymd && String(c.mmdd || "").trim()) ymd = depChgYearFix(c.mmdd, flightDayYmd);
  if (!ymd && at && (m = at.match(/^(\d{1,2})[\/.\-](\d{1,2})/))) ymd = depChgYearFix(m[1] + "/" + m[2], flightDayYmd);
  if (!ymd) {
    const day = String(c.day || "").replace(/[^0-9]/g, "");
    if (day.length === 8) ymd = day;
  }
  if (!ymd) ymd = String(flightDayYmd || "").replace(/[^0-9]/g, "");
  const ord = depChgDayOrdinal(ymd);
  if (!isFinite(ord)) return null;
  return { ymd: ymd, hh: hh, mi: mi, hhmm: ("0" + hh).slice(-2) + ":" + ("0" + mi).slice(-2), mmdd: ymd.slice(4, 6) + "/" + ymd.slice(6, 8), ts: ord * 1440 + hh * 60 + mi };
}
/* 변경 기록 1건 판정 — AC·기종 변경 여부 + [전날 21:00 ~ 출발 당일 23:59] 윈도우 포함 여부
   · day(운항일)는 출발 당일 또는 전날인 기록만 본다 — 내일·모레(예정편) 기록이 오늘 같은 편명 카드에 붙지 않게
   · 관측 시각이 출발 당일 00:00~23:59 → 포함 · 전날 21:00~23:59 → 포함 · 전날 20:59 이전 → 제외 */
function depChgEntryInfo(c, flightDayYmd) {
  if (!c || typeof c !== "object") return null;
  const has = function (v) { return v !== undefined && v !== null && String(v).trim() !== ""; };
  const field = String(c.field || "").trim().toLowerCase();
  const kind = String(c.kind || "").trim().toLowerCase();
  const k = kind || field;
  const sFrom = has(c.from) ? String(c.from).trim() : "";
  const sTo = has(c.to) ? String(c.to).trim() : "";
  const fldReg = (field === "reg" || field === "ac" || field === "both");
  const fldSub = (field === "sub" || field === "type" || field === "both");
  const fromReg = has(c.from_reg) ? String(c.from_reg).trim() : (fldReg ? sFrom : "");
  const toReg = has(c.to_reg) ? String(c.to_reg).trim() : (fldReg ? sTo : "");
  const fromSub = has(c.from_sub) ? String(c.from_sub).trim() : (fldSub ? sFrom : "");
  const toSub = has(c.to_sub) ? String(c.to_sub).trim() : (fldSub ? sTo : "");
  let regAllow, subAllow;
  if (k === "") { regAllow = has(c.from_reg) || has(c.to_reg); subAllow = has(c.from_sub) || has(c.to_sub); }
  else { regAllow = (k === "reg" || k === "ac" || k === "both"); subAllow = (k === "sub" || k === "type" || k === "both"); }
  const regChg = !!(regAllow && toReg && fromReg !== toReg);
  const subChg = !!(subAllow && toSub && fromSub !== toSub);
  if (!regChg && !subChg) return null;
  const fd = depChgDayOrdinal(flightDayYmd);
  if (!isFinite(fd)) return null;
  const prevYmd = depChgYmdFromOrdinal(fd - 1);
  const dayKey = String(c.day || "").replace(/[^0-9]/g, "");
  const entryDayOk = (dayKey.length !== 8) || (dayKey === String(flightDayYmd).replace(/[^0-9]/g, "")) || (dayKey === prevYmd);
  const when = depChgParseWhen(c, flightDayYmd);
  let timeOk = false;
  if (when) {
    const obsOrd = Math.floor(when.ts / 1440);
    const mins = when.ts - obsOrd * 1440;
    timeOk = (obsOrd === fd) || (obsOrd === fd - 1 && mins >= 21 * 60);
  }
  return { regChg: regChg, subChg: subChg, inWindow: (entryDayOk && timeOk), ts: when ? when.ts : 0, hhmm: when ? when.hhmm : "", mmdd: when ? when.mmdd : "", fromReg: fromReg, toReg: toReg, fromSub: fromSub, toSub: toSub };
}
function depChgBadgeDetail(fid, flightDayYmd) {
  const day = String(flightDayYmd || "").replace(/[^0-9]/g, "");
  const out = { text: "", reg: false, sub: false, records: [], title: "" };
  if (day.length !== 8) return out;
  const recs = chgFidRecords(fid);
  for (let i = 0; i < recs.length; i++) {
    const info = depChgEntryInfo(recs[i], day);
    if (!info || !info.inWindow) continue;
    out.records.push(info);
    if (info.regChg) out.reg = true;
    if (info.subChg) out.sub = true;
  }
  if (!out.reg && !out.sub) return out;
  out.text = (out.reg && out.sub) ? "AC·기종 변경" : (out.reg ? "AC 변경" : "기종 변경");
  const sorted = out.records.slice().sort(function (a, b) { return a.ts - b.ts; });
  const lines = [];
  for (let j = 0; j < sorted.length; j++) {
    const r = sorted[j];
    const ps = [];
    if (r.regChg) ps.push("AC " + (r.fromReg || "?") + "→" + r.toReg);
    if (r.subChg) ps.push("기종 " + (r.fromSub || "?") + "→" + r.toSub);
    lines.push(r.mmdd + " " + r.hhmm + " " + ps.join(" · "));
  }
  out.title = "전날 21시~출발 당일 변경 · " + lines.join(" / ");
  return out;
}
/* 대표 판정 함수 — 배지 문구("AC 변경" · "기종 변경" · "AC·기종 변경") 또는 변경 없으면 "" */
function depChangeBadgeInfo(fid, flightDayYmd) { return depChgBadgeDetail(fid, flightDayYmd).text; }
function depChgBadgeHtml(fid, flightDayYmd) {
  const d = depChgBadgeDetail(fid, flightDayYmd);
  if (!d.text) return "";
  const c = (d.reg && d.sub) ? "both" : (d.reg ? "reg" : "sub");
  return `<span class="dep-chg-badge dep-chg-${c}" data-fid-chg="${esc(fid)}" role="button" tabindex="0" aria-label="${esc(fmtFid4(fid) + " " + d.text + " — " + d.title)}" title="${esc(d.title)}">${esc(d.text)}</span>`;
}
/* 스케쥴 카드용 — 카드의 비행 날짜(dateKey) 기준 */
function depChgSchedDayKey(it) {
  if (!it) return "";
  if (it.dateKey) return String(it.dateKey);
  return schedDateKeyFromMmdd(it.dateMmdd, pvDateKey(0));
}
/* ==== DEP-CHG-BADGE-BLOCK-END ==== */


/* ==== RECENT-SEARCH-BLOCK-START ====
   ⑤ 최근 검색어 최대 5개 — localStorage["ke_recent_searches"] (도착·출발·하기·노선 공용)
   · 검색 실행(입력 후 디바운스 또는 Enter) 시 중복 제거 후 최신순 저장 · 칩 탭 시 입력+검색 · × / 전체 지우기 */
const KE_RECENT_SEARCH_KEY = "ke_recent_searches";
const KE_RECENT_MAX = 5;
function getRecentSearches() {
  try {
    const raw = localStorage.getItem(KE_RECENT_SEARCH_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const t = String(arr[i] == null ? "" : arr[i]).trim();
      if (!t || out.length >= KE_RECENT_MAX) continue;
      let dup = false;
      for (let j = 0; j < out.length; j++) { if (out[j].toUpperCase() === t.toUpperCase()) { dup = true; break; } }
      if (!dup) out.push(t);
    }
    return out;
  } catch (e) { return []; }
}
function saveRecentSearches(list) {
  try { localStorage.setItem(KE_RECENT_SEARCH_KEY, JSON.stringify(list.slice(0, KE_RECENT_MAX))); } catch (e) {}
  renderRecentChips();
}
function recordRecentSearch(raw) {
  const q = String(raw == null ? "" : raw).trim();
  if (!q) return;
  const cur = getRecentSearches();
  const next = [q].concat(cur.filter(x => x.toUpperCase() !== q.toUpperCase())).slice(0, KE_RECENT_MAX);
  let same = cur.length === next.length;
  if (same) { for (let i = 0; i < cur.length; i++) { if (cur[i] !== next[i]) { same = false; break; } } }
  if (same) return; // 변경 없으면 쓰기·재렌더 없음
  saveRecentSearches(next);
}
function removeRecentSearch(raw) {
  const q = String(raw || "").trim();
  const cur = getRecentSearches();
  saveRecentSearches(cur.filter(x => x.toUpperCase() !== q.toUpperCase()));
}
function clearRecentSearches() { saveRecentSearches([]); }
function recentChipsHtml(scope) {
  const list = getRecentSearches();
  if (!list.length) return "";
  const chips = list.map(q => `<span class="recent-chip"><button class="recent-chip-q" type="button" data-recent-q="${esc(q)}" data-recent-scope="${scope}" aria-label="최근 검색어 ${esc(q)} 다시 검색">${esc(q)}</button><button class="recent-chip-x" type="button" data-recent-del="${esc(q)}" aria-label="최근 검색어 ${esc(q)} 지우기">×</button></span>`).join("");
  return `<span class="recent-label">최근</span>${chips}<button class="recent-clear" type="button" data-recent-clear="1">전체 지우기</button>`;
}
function renderRecentChips() {
  const map = { main: "recentChipsMain", hagi: "recentChipsHagi", route: "recentChipsRoute" };
  for (const scope in map) {
    const el = document.getElementById(map[scope]);
    if (!el) continue;
    const html = recentChipsHtml(scope);
    if (el.innerHTML !== html) el.innerHTML = html;
    const hide = !html;
    if (el.hidden !== hide) el.hidden = hide;
  }
}
function applyRecentSearch(scope, qRaw) {
  const q = String(qRaw == null ? "" : qRaw).trim();
  if (!q) return;
  recordRecentSearch(q);
  if (scope === "hagi") {
    const inp = document.getElementById("hagiSearchInput");
    hagiQuery = q;
    if (inp) inp.value = q;
    renderHagiTab();
  } else if (scope === "route") {
    const inp = document.getElementById("routeQ");
    routeQuery = q;
    if (inp) inp.value = q;
    renderRouteTab();
  } else {
    elQ.value = q;
    updateClear();
    render();
  }
}
let recentSearchTimer = null;
function scheduleRecentSearchRecord(scope, input, delay) {
  if (recentSearchTimer) clearTimeout(recentSearchTimer);
  recentSearchTimer = setTimeout(() => {
    recentSearchTimer = null;
    if (input) recordRecentSearch(input.value || "");
  }, delay || 700);
}
(function bindRecentSearches() {
  elQ.addEventListener("input", () => scheduleRecentSearchRecord("main", elQ));
  bindSearchEnter(elQ, () => recordRecentSearch(elQ.value));
  elSearchBtn.addEventListener("click", () => recordRecentSearch(elQ.value));
  const hq = document.getElementById("hagiSearchInput");
  if (hq) {
    hq.addEventListener("input", () => scheduleRecentSearchRecord("hagi", hq));
    bindSearchEnter(hq, () => recordRecentSearch(hq.value));
  }
  const rq = document.getElementById("routeQ");
  if (rq) {
    rq.addEventListener("input", () => scheduleRecentSearchRecord("route", rq));
    bindSearchEnter(rq, () => recordRecentSearch(rq.value));
  }
  const rg = document.getElementById("routeGo");
  if (rg) rg.addEventListener("click", () => { const i = document.getElementById("routeQ"); if (i) recordRecentSearch(i.value); });
  ["recentChipsMain", "recentChipsHagi", "recentChipsRoute"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", e => {
      const t = e.target;
      if (!t || !t.closest) return;
      const qBtn = t.closest("[data-recent-q]");
      if (qBtn) { applyRecentSearch((qBtn.dataset && qBtn.dataset.recentScope) || qBtn.getAttribute("data-recent-scope") || "main", (qBtn.dataset && qBtn.dataset.recentQ) || qBtn.getAttribute("data-recent-q") || ""); return; }
      const xBtn = t.closest("[data-recent-del]");
      if (xBtn) { removeRecentSearch((xBtn.dataset && xBtn.dataset.recentDel) || xBtn.getAttribute("data-recent-del") || ""); return; }
      if (t.closest("[data-recent-clear]")) { clearRecentSearches(); return; }
    });
  });
  renderRecentChips();
})();
/* ==== RECENT-SEARCH-BLOCK-END ==== */

/* ==== DEP-URGENT-BLOCK-START ====
   ⑦ 출발 90분 이하 빨간 깜빡이 — 단일 판정 소스
   · isDepUrgentLive: 출발편(오늘, 상태 r 에 출발·결항·회항 없음)의 출발 예정/변경 시각(e||s)까지 남은 시간 -15분 ~ +90분
   · isNextDepUrgentLive: 도착편의 다음 연결 출발편(next)이 '오늘' urgent 인지 — next.day 가 오늘과 다르면(내일 출발 등) 제외.
     오늘 출발편(liveData.flights[nf], d==="D")이 있으면 그 편의 상태를 그대로 isDepUrgentLive 로 검사. */
function isDepUrgentLive(it, nowMin) {
  if (!it || it.d !== "D" || it._isPrevDay) return false;
  const st = String(it.r || "");
  if (/출발|결항|회항/.test(st)) return false;
  const raw = (it.e && /^\d{4}$/.test(String(it.e))) ? String(it.e) : ((it.s && /^\d{4}$/.test(String(it.s))) ? String(it.s) : "");
  if (!/^\d{4}$/.test(raw)) return false;
  const tMin = Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
  const now = (nowMin === undefined || nowMin === null) ? nowKSTMinutes() : nowMin;
  const diff = diffMinWrap(tMin, now);
  return diff >= -15 && diff <= 90;
}
/* next(도착편의 다음 연결 출발편)가 오늘 편인지 — day 가 M/D 로 있으면 오늘(gtTodayMmdd)과 같아야 한다 */
function isNextDepToday(nx) {
  if (!nx || !nx.f) return false;
  const nxDay = gtDayStr(nx);
  if (!nxDay) return true;
  /* B1 수정(2026-12-31): gtTodayMmdd() 가 "01/01"(0패딩)을 주는 경우와 nxDay("1/1")를 같은 정규화 함수로 비교 */
  return nxDay === schedNormDay(gtTodayMmdd());
}
function isNextDepUrgentLive(nx, nowMin) {
  if (!nx || !nx.f || !isNextDepToday(nx)) return false;
  const nf = normFid(nx.f);
  const liveDep = (liveData && liveData.flights && nf) ? liveData.flights[nf] : null;
  const dep = (liveDep && liveDep.d === "D") ? liveDep : { d: "D", f: nf, s: nx.s || "", e: nx.e || "", r: "" };
  return isDepUrgentLive(dep, nowMin);
}
function syncDepUrgentClasses() {
  try {
    const isDirTab = (activeTab === "arr" || activeTab === "dep");
    if (isDirTab && pvIsPreview()) return;
    if (!isDirTab && activeTab !== "watch" && activeTab !== "fav") return;
    if (typeof document === "undefined" || !document.querySelectorAll) return;
    const now = nowKSTMinutes();
    const cards = document.querySelectorAll("article.item[data-dep-times], article.item[data-next-arr]");
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      let urgent = false;
      const times = String(card.getAttribute("data-dep-times") || "").split(",").filter(Boolean);
      for (let j = 0; j < times.length; j++) {
        const t = times[j];
        if (!/^\d{4}$/.test(t)) continue;
        const d = diffMinWrap(Number(t.slice(0, 2)) * 60 + Number(t.slice(2)), now);
        if (d >= -15 && d <= 90) { urgent = true; break; }
      }
      if (!urgent) {
        const fids = String(card.getAttribute("data-next-arr") || "").split(",").filter(Boolean);
        for (let j = 0; j < fids.length; j++) {
          const it = (liveData && liveData.flights) ? liveData.flights[fids[j]] : null;
          if (it && it.d === "A" && isNextDepUrgentLive(it.next, now)) { urgent = true; break; }
        }
      }
      card.classList.toggle("card-dep-urgent", urgent);
    }
    /* 도착 카드 '다음 연결편 임박' 라벨도 같은 판정으로 표시/숨김 */
    const tags = document.querySelectorAll("[data-urgent-tag='next']");
    for (let i = 0; i < tags.length; i++) {
      const tag = tags[i];
      const row = (tag.closest) ? tag.closest(".live-row") : tag.parentNode;
      const fid = (row && row.getAttribute) ? normFid(row.getAttribute("data-live-fid") || "") : "";
      const it = (liveData && liveData.flights && fid) ? liveData.flights[fid] : null;
      tag.hidden = !(it && it.d === "A" && isNextDepUrgentLive(it.next, now));
    }
  } catch (e) {}
}
/* ==== DEP-URGENT-BLOCK-END ==== */

cleanupExpiredWatches();
updateLiveBar();
updateCounts();
/* 저장된 탭이 arr이면 여기서 바로 그린다. 다른 탭은 스크립트의 모든 선언(ROUTE·GALLEY_DATA·체크리스트 등)이
   끝난 뒤 맨 아래 restoreSavedTabAndScroll()에서 한 번에 연다(중간 렌더 시 TDZ 오류·arr 깜빡임 방지). */
if (activeTab === "arr") render();
checkWatchedFlights();

const GALLEY_DATA = [
  {
    code: "223Q", name: "A220", fam: "AB",
    rows: [
      ["1번 갤리", "G1", 0, 3, 0, 0],
      ["2번 갤리", "G2A", 3, 0, 2, 2],
      ["4번 갤리", "G4", 6, 0, 4, 4]
    ],
    total: [9, 3, 6, 6]
  },
  {
    code: "200NX", name: "A321", fam: "AB",
    rows: [
      ["1번 갤리", "G1", 2, 4, 2, 2],
      ["2번 갤리", "G2", 0, 4, 0, 8],
      ["3번 갤리", "G3", 3, 0, 2, 1],
      ["5번 갤리", "G5", 7, 0, 5, 4],
      ["6번 갤리", "G6", 0, 0, 0, 1],
      ["7번 갤리", "G7", 1, 0, 0, 1]
    ],
    total: [13, 8, 9, 17]
  },
  {
    code: "A359", name: "A350-900", fam: "AB",
    rows: [
      ["1번 갤리", "G1FR+G1A+G1AL", 7, 4, 3, 7],
      ["2번 갤리", "G2F+G2A+G2AL", 8, 3, 6, 15],
      ["4번 갤리", "TC4M+G4F+G4AR+G4A+G4AL", 15, 5, 3, 18]
    ],
    total: [30, 12, 12, 40]
  },
  {
    code: "333E", name: "A330", fam: "A330",
    rows: [
      ["1번 갤리", "1A+1B", 9, 0, 2, 7],
      ["2번 갤리", "2A+2B", 8, 0, 4, 6],
      ["4번 갤리", "4A+4R+4L", 18, 0, 8, 25]
    ],
    total: [35, 0, 14, 38]
  },
  {
    code: "333Q-KSSU", name: "A330 (KSSU)", fam: "A330",
    rows: [
      ["1번 갤리", "1A+1B", 9, 0, 2, 6],
      ["2번 갤리", "2A+2B", 8, 0, 4, 7],
      ["4번 갤리", "4+4R+4L", 19, 0, 8, 19]
    ],
    total: [36, 0, 14, 32]
  },
  {
    code: "333QA", name: "A330", fam: "A330",
    rows: [
      ["1번 갤리", "1A+1B", 9, 0, 2, 8],
      ["2번 갤리", "2A+2B", 7, 0, 3, 10],
      ["4번 갤리", "4+4R+4L", 19, 0, 9, 22]
    ],
    total: [35, 0, 14, 40]
  },
  {
    code: "7M8R", name: "B737 MAX 8", fam: "B737_787",
    rows: [
      ["1번 갤리", "G1", 0, 1, 1, 2],
      ["2번 갤리", "G2", 2, 1, 2, 0],
      ["4번 갤리", "G4", 5, 0, 4, 4],
      ["7번 갤리", "G7", 2, 0, 0, 2]
    ],
    total: [9, 2, 7, 8]
  },
  {
    code: "73HT / 73JQ", name: "B737", fam: "B737_787",
    rows: [
      ["1번 갤리", "G1", 0, 1, 1, 2],
      ["2번 갤리", "G2", 1, 2, 2, 0],
      ["3번 갤리", "G3", 2, 0, 0, 1],
      ["4번 갤리", "G4", 5, 0, 4, 4],
      ["6번 갤리", "G6", 2, 0, 0, 1],
      ["7번 갤리", "G7", 2, 0, 0, 2]
    ],
    total: [12, 3, 7, 10]
  },
  {
    code: "739P", name: "B737-900", fam: "B737_787",
    rows: [
      ["1번 갤리", "G1A", 0, 1, 1, 2],
      ["2번 갤리", "G2", 1, 2, 0, 2],
      ["4번 갤리", "G4B", 4, 1, 4, 3],
      ["7번 갤리", "G7", 2, 0, 0, 0]
    ],
    total: [7, 4, 5, 7]
  },
  {
    code: "789P", name: "B787-9", fam: "B737_787",
    note: "표 수량은 FM(전·중방) 도면 기준이고, A GLY(후방)는 원본 도면 보기 ↗에서 볼 수 있어요.",
    rows: [
      ["1번 갤리", "G1L+G1A+G1B", 7, 3, 2, 8],
      ["2번 갤리", "G2A+G2B", 8, 0, 2, 7]
    ],
    total: [15, 3, 4, 15]
  },
  {
    code: "773WI / 77WI", name: "B777-300", fam: "B777",
    rows: [
      ["1번 갤리", "1C+1L+1R", 6, 2, 2, 4],
      ["2번 갤리", "2A+2B+2C+2R1+2R2", 15, 3, 5, 26],
      ["4번 갤리", "4+4B", 7, 2, 3, 17],
      ["5번 갤리", "5+5R+5L", 13, 2, 6, 14]
    ],
    total: [41, 9, 16, 61]
  },
  {
    code: "77WP / 772WP", name: "B777-300", fam: "B777",
    rows: [
      ["1번 갤리", "1C+1R+1L", 6, 2, 2, 4],
      ["2번 갤리", "2R+2A+2B+2C", 20, 0, 4, 30],
      ["4번 갤리", "4+4B", 7, 2, 3, 17],
      ["5번 갤리", "5+5R+5L", 13, 2, 6, 14]
    ],
    total: [46, 5, 15, 65]
  },
  {
    code: "77WS", name: "B777-300", fam: "B777",
    rows: [
      ["1번 갤리", "1C+1R+1L", 6, 2, 2, 4],
      ["2번 갤리", "2R+2A+2B+2C", 20, 0, 4, 30],
      ["4번 갤리", "4+4B", 7, 2, 3, 17],
      ["5번 갤리", "5+5R+5L", 13, 2, 6, 14]
    ],
    total: [46, 5, 15, 65]
  },
  {
    code: "773Q-KSSU", name: "B777 (KSSU)", fam: "B777",
    rows: [
      ["1번 갤리", "1C+1R+1L", 7, 2, 2, 4],
      ["2번 갤리", "2A+2B", 5, 0, 5, 16],
      ["4번 갤리", "4A+4B", 8, 0, 5, 7],
      ["5번 갤리", "5A+5L+5R+5C", 20, 0, 6, 31]
    ],
    total: [40, 2, 18, 58]
  },
  {
    code: "772K", name: "B777-200", fam: "B777",
    rows: [
      ["1번 갤리", "1C+1R+1L", 6, 2, 2, 5],
      ["2번 갤리", "2+2B", 8, 2, 4, 16],
      ["3번 갤리", "G3", 4, 0, 3, 4],
      ["4번 갤리", "4+4C+4L+4R", 19, 1, 6, 37]
    ],
    total: [37, 5, 15, 62]
  }
];

const GALLEY_AC_MAP = {
  "223Q": ["223Q"],
  "200NX": ["A32QP", "32QQ", "32QR"],
  "A359": ["359P"],
  "333E": ["333E"],
  "333Q-KSSU": ["333Q"],
  "333QA": ["333Q"],
  "7M8R": ["7MBR"],
  "73HT / 73JQ": ["73HT", "73JQ"],
  "739P": ["739P"],
  "773WI / 77WI": ["77WI"],
  "77WP / 772WP": ["77WP"],
  "77WS": ["77WS"],
  "773Q-KSSU": ["773Q"],
  "772K": ["772K"],
  "789P": ["789P"],
};
function getGalleyAcList(code) {
  const vers = GALLEY_AC_MAP[code];
  if (!vers) return [];
  const out = [];
  for (const r of AC_CONFIG) {
    if (vers.includes(r.ver) && r.reg) {
      if (code === "333Q-KSSU" && r.g !== "K") continue;
      if (code === "333QA" && r.g !== "A") continue;
      out.push({ ver: r.ver, g: r.g, reg: r.reg });
    }
  }
  return out;
}

function getGalleyForAcItem(item) {
  if (!item || typeof GALLEY_DATA === "undefined") return null;
  for (const g of GALLEY_DATA) {
    const vers = GALLEY_AC_MAP[g.code];
    if (!vers || !vers.includes(item.ver)) continue;
    if (g.code === "333Q-KSSU" && item.g !== "K") continue;
    if (g.code === "333QA" && item.g !== "A") continue;
    return g;
  }
  return null;
}

function getGalleyLeftoverItems() {
  if (typeof GALLEY_DATA === "undefined") return [];
  const used = new Set();
  for (const item of AC_CONFIG) {
    const g = getGalleyForAcItem(item);
    if (g) used.add(g.code);
  }
  return GALLEY_DATA.filter(g => !used.has(g.code));
}

const GALLEY_ORIG = {
  "223Q": [
    { file: "223Q.webp", label: "223Q (A220) 전체 도면" },
  ],
  "200NX": [
    { file: "200NX.webp", label: "200NX (A321) 전체 도면" },
  ],
  "A359": [
    { file: "A359_FM.webp", label: "FM GLY (전·중방)" },
    { file: "A359_A.webp", label: "A GLY (후방)" },
  ],
  "333E": [
    { file: "333E_FM_1.webp", label: "FM GLY ① 1·2번 갤리" },
    { file: "333E_FM_2.webp", label: "FM GLY ② 4번 갤리" },
  ],
  "333Q-KSSU": [
    { file: "333Q-KSSU_FM.webp", label: "FM GLY (전·중방)" },
    { file: "333Q-KSSU_A.webp", label: "A GLY (후방)" },
  ],
  "333QA": [
    { file: "333QA_FM.webp", label: "FM GLY (전·중방)" },
    { file: "333QA_A.webp", label: "A GLY (후방)" },
  ],
  "7M8R": [
    { file: "7M8R.webp", label: "7M8R (B737) 전체 도면" },
  ],
  "73HT / 73JQ": [
    { file: "73HT-73JQ.webp", label: "73HT / 73JQ (B737) 전체 도면" },
  ],
  "739P": [
    { file: "739P.webp", label: "739P (B737) 전체 도면" },
  ],
  "789P": [
    { file: "789P_FM.webp", label: "FM GLY (전·중방)" },
    { file: "789P_A.webp", label: "A GLY (후방)" },
  ],
  "773WI / 77WI": [
    { file: "773WI_FM.webp", label: "773WI FM GLY (전·중방)" },
    { file: "77WI_A.webp", label: "77WI A GLY (후방)" },
  ],
  "77WP / 772WP": [
    { file: "77WP_FM.webp", label: "77WP FM GLY (전·중방)" },
    { file: "772WP_A.webp", label: "772WP A GLY (후방)" },
  ],
  "77WS": [
    { file: "77WS_FM.webp", label: "FM GLY (전·중방)" },
    { file: "77WS_A.webp", label: "A GLY (후방)" },
  ],
  "773Q-KSSU": [
    { file: "773Q-KSSU_FM.webp", label: "FM GLY (전·중방)" },
    { file: "773Q-KSSU_A.webp", label: "A GLY (후방)" },
  ],
  "772K": [
    { file: "772K_FM.webp", label: "FM GLY (전·중방)" },
    { file: "772K_A.webp", label: "A GLY (후방)" },
  ],
};

function galleySearchHay(g) {
  const acInfos = getGalleyAcList(g.code);
  const acText = g.code === "789P"
    ? "ATLAS 7206 7207 7208 7209 8081 8082 8083 8084 8085 8345 8390 8392 8393 789"
    : acInfos.map(a => a.ver + " " + a.reg).join(" ");
  return [g.code, g.name, g.fam, "갤리 도면", acText, (g.rows || []).map(r => r[0] + " " + r[1]).join(" ")].join(" ").toUpperCase().replace(/\s+/g, "");
}

function galleyCardHtml(g) {
  const rowsHtml = g.rows.map(r => `
      <tr>
        <td>${esc(r[0])}<span class="g-sub">${esc(r[1])}</span></td>
        <td>${r[2]}</td>
        <td>${r[3]}</td>
        <td>${r[4]}</td>
        <td>${r[5]}</td>
      </tr>
    `).join("");
  const acInfos = getGalleyAcList(g.code);
  const acHtml = acInfos.length
    ? `<div style="margin:6px 0 8px;padding:6px 9px;border-radius:8px;background:rgba(250,204,21,0.1);border:1px solid rgba(250,204,21,0.35);font-size:12px;line-height:1.45;color:#FEF08A"><strong>AC넘버</strong> ${acInfos.map(a => {
      const gTag = a.g === "K" ? `<span style="color:#FDE047;font-weight:800">[KSSU]</span>` : `<span style="color:#93C5FD;font-weight:800">[ATLAS]</span>`;
      return `${gTag} ${esc(a.reg)}`;
    }).join(" &nbsp;·&nbsp; ")}</div>`
    : (g.code === "789P"
        ? `<div style="margin:6px 0 8px;padding:6px 9px;border-radius:8px;background:rgba(148,163,184,0.1);border:1px solid rgba(148,163,184,0.28);font-size:11.5px;color:#CBD5E1"><strong>AC넘버</strong> <span style="color:#93C5FD;font-weight:800">[ATLAS]</span> B787-9 전 기체 (HL7206·7207·7208·7209·8081~8085·8345·8390·8392·8393 등)</div>`
        : "");
  const noteHtml = g.note ? `<div class="galley-note">※ ${esc(g.note)}</div>` : "";
  const sumLbl = g.code === "789P" ? "FM 합계" : "합계";
  const origPages = galleyOrigPages(g.code);
  const origHtml = origPages.length ? `
        <div class="gv-open-row">
          <span class="gv-open-cap">원본 도면 ${origPages.length}장</span>
          <button type="button" class="gv-open-btn" data-gal-orig-open="${esc(g.code)}" aria-label="${esc(g.code)} 원본 도면 보기${origPages.length > 1 ? ` (${origPages.length}장)` : ""}">원본 도면 보기 ↗</button>
        </div>` : "";
  return `
      <div class="galley-card" data-gal-code="${esc(g.code)}">${origHtml}
        <div class="galley-head">
          <div class="galley-title">${esc(g.code)}</div>
          <span class="galley-fam">${esc(g.name)}</span>
        </div>
        ${acHtml}
        ${noteHtml}
        <table class="galley-table">
          <thead>
            <tr>
              <th>갤리 위치</th>
              <th>F</th>
              <th>H</th>
              <th>오븐</th>
              <th>C/Box</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr class="g-total">
              <td>${sumLbl}</td>
              <td>${g.total[0]}</td>
              <td>${g.total[1]}</td>
              <td>${g.total[2]}</td>
              <td>${g.total[3]}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
}

function findAcIndexByRegText(regStr) {
  const m = String(regStr || "").toUpperCase().match(/(\d{4})$/);
  if (!m) return -1;
  const target = m[1];
  for (let i = 0; i < AC_CONFIG.length; i++) {
    if (expandRegTokens(AC_CONFIG[i].reg).includes(target)) return i;
  }
  return -1;
}

function autoOpenGalleyByReg(reg) {
  const idx = findAcIndexByRegText(reg);
  if (idx >= 0 && getGalleyForAcItem(AC_CONFIG[idx])) acExpandedIdx.add(idx);
}

/* ================= 체크리스트 (Loading Checklist, VER 1222) ================= */

function clNorm(s) {
  return String(s == null ? "" : s).toLowerCase().replace(/\s+/g, " ").trim();
}

function buildClIndex() {
  const d = window.KE_CHECKLIST;
  const out = [];
  Object.keys(CL_SHEET_COUNT).forEach(k => { delete CL_SHEET_COUNT[k]; });
  if (!d || !Array.isArray(d.entries)) return out;
  (d.sheets || []).forEach(s => {
    CL_SHEET_LABEL[s.key] = s.label || s.key;
    if (s.src) CL_SHEET_SRC[s.key] = s.src;
  });
  for (const e of d.entries) {
    const parts = [
      e.al || "", e.flt || "", e.act || "", e.seat || "", e.hl || "", e.adesc || "", e.sub || "",
      (e.names || []).join(" "), (e.fln || []).join(" "), (e.flx || []).join(" "), (e.codes || []).join(" "), e.s || ""
    ];
    for (const z of (e.zones || [])) {
      parts.push(z.z || "", z.zs || "");
      for (const kv of (z.row || [])) parts.push(kv[0] || "", kv[1] || "");
      for (const kv of (z.items || [])) parts.push(kv[0] || "", kv[1] || "");
      if (z.rem) parts.push.apply(parts, z.rem);
      if (z.notes) parts.push.apply(parts, z.notes);
    }
    if (e.notes) parts.push.apply(parts, e.notes);
    // airline-prefixed flight numbers so queries like KE101 / OZ351 match
    const alLo = String(e.al || "").toLowerCase();
    if (alLo) {
      for (const n of (e.fln || [])) parts.push(alLo + n);
      for (const n of (e.flx || [])) parts.push(alLo + n);
    }
    e._blob = clNorm(parts.join(" "));
    /* 스케쥴 출발편 체크리스트 매칭용 캐시 (2026-12-31) */
    e._flnNums = clFidNumList(e.fln);
    e._flxNums = clFidNumList(e.flx);
    e._hlNums = clHlNums(e.hl);
    e._actToks = clActTokensOf(e);
    CL_MATCH_CACHE = null;
    CL_SHEET_COUNT[e.s] = (CL_SHEET_COUNT[e.s] || 0) + 1;
    out.push(e);
  }
  return out;
}

function clTokScore(e, tok, tokUp) {
  let s = 0;
  const take = v => { if (v > s) s = v; };
  const fln = e.fln || [];
  const flx = e.flx || [];
  const codes = e.codes || [];
  const actUp = String(e.act || "").toUpperCase();
  const names = e.names || [];
  const mAir = tokUp.match(/^(KE|OZ)0*(\d{1,4})$/);
  if (mAir) {
    const num = String(parseInt(mAir[2], 10));
    const hit = fln.indexOf(num) >= 0 || flx.indexOf(num) >= 0;
    if (hit && e.al === mAir[1]) take(120);
    else if (hit) take(95);
    return s;
  }
  if (/^0*\d{1,4}$/.test(tok)) {
    const num = String(parseInt(tok, 10));
    if (fln.indexOf(num) >= 0) take(110);
    else if (flx.indexOf(num) >= 0) take(100);
    else if (fln.some(n => n.indexOf(num) === 0 || n.slice(-num.length) === num)) take(70);
    else if (fln.some(n => n.indexOf(num) >= 0) || flx.some(n => n.indexOf(num) >= 0)) take(60);
  }
  if (codes.indexOf(tokUp) >= 0) take(108);
  if (actUp && actUp === tokUp) take(106);
  if (names.some(n => n === tok)) take(104);
  else if (names.some(n => n.indexOf(tok) >= 0)) take(98);
  if (!s && actUp && actUp.indexOf(tokUp) === 0 && tokUp.length >= 2) take(80);
  return s;
}

function clSearchScore(e, q, qSquashUp, tokens) {
  let s = 0;
  for (const t of tokens) {
    const sc = clTokScore(e, t, t.toUpperCase());
    if (sc > s) s = sc;
  }
  // whole query squashed (e.g. "heathrow" style codes like "KE101", "기종")
  if (!s && qSquashUp && e._blob.indexOf(qSquashUp.toLowerCase()) >= 0) s = 55;
  if (!s && e._blob.indexOf(q) >= 0) s = 50;
  return s;
}

function clCardHtml(e, idx, jumpHit) {
  const alCls = e.al === "OZ" ? "oz" : "ke";
  const sheetLabel = CL_SHEET_LABEL[e.s] || e.s;
  const actTxt = (e.sub ? e.sub + " · " : "") + (e.act || "");
  const city = (e.names || []).filter(Boolean).join(" · ");
  const desc = String(e.adesc || "").replace(/\s*·\s*$/, "");
  const isWangtap = /왕탑|왕복/.test(String(e.adesc || ""));
  const isPyeontap = !isWangtap && /편탑|편도/.test(String(e.adesc || ""));
  let html = '<article class="cl-card' + (jumpHit ? " cl-jump-hit" : "") + '">';
  html += `<button type="button" class="cl-head" data-clraw="${idx}" aria-label="${esc(String(e.flt || "").replace(/\s+/g, " ").trim())} 원본 Excel 표 보기"><span class="cl-air ${alCls}">${esc(e.al)}</span><span class="cl-flt">${esc(e.flt)}</span><span class="cl-head-right"><span class="cl-sheet">${esc(sheetLabel)}</span><span class="cl-raw-pill">원본 보기 ↗</span></span></button>`;
  html += `<div class="cl-acline">${isWangtap ? `<span class="badge badge-wangtap">왕탑</span>` : (isPyeontap ? `<span class="badge badge-pyeontap">편탑</span>` : "")}${e.act ? `<span class="cl-act">${esc(actTxt)}</span>` : ""}${e.seat ? `<span class="cl-seat">${esc(e.seat)}</span>` : ""}${city ? `<span class="cl-city">${esc(city)}</span>` : ""}</div>`;
  if (desc) html += `<div class="cl-desc">${esc(desc)}</div>`;
  if (e.hl) html += `<div class="cl-desc">기재 ${esc(e.hl)}</div>`;
  for (const z of (e.zones || [])) {
    html += '<div class="cl-zone">';
    html += `<div class="cl-zone-h"><span class="cl-zname">${esc(z.z)}</span>${z.zs ? `<span class="cl-zsub">${esc(z.zs)}</span>` : ""}</div>`;
    if (z.row && z.row.length) {
      html += '<div class="cl-grid">' + z.row.map(kv => `<div class="cl-k">${esc(kv[0])}</div><div class="cl-v">${esc(kv[1])}</div>`).join("") + '</div>';
    }
    if (z.items && z.items.length) {
      html += '<div class="cl-items">' + z.items.map(kv => {
        const hasV = kv[1] !== undefined && kv[1] !== "";
        return `<span class="cl-item${hasV ? "" : " no-val"}"><span class="cl-ik">${esc(kv[0])}</span>${hasV ? `<span class="cl-iv">${esc(kv[1])}</span>` : ""}</span>`;
      }).join("") + '</div>';
    }
    if (z.rem && z.rem.length) {
      html += '<div class="cl-rem">' + z.rem.map(t => `<div class="cl-rem-line">${esc(t)}</div>`).join("") + '</div>';
    }
    if (z.notes && z.notes.length) {
      html += '<div class="cl-rem">' + z.notes.map(t => `<div class="cl-note-line">${esc(t)}</div>`).join("") + '</div>';
    }
    html += '</div>';
  }
  html += '</article>';
  return html;
}

function renderChecklistTab() {
  const listEl = document.getElementById("clList");
  const sumEl = document.getElementById("clSummary");
  const moreEl = document.getElementById("clMoreBtn");
  const clrEl = document.getElementById("clSearchClear");
  const badgeEl = document.getElementById("clTotalBadge");
  if (!listEl) return;
  if (!CL_INDEX) CL_INDEX = buildClIndex();
  if (!clChipsLabeled) {
    clChipsLabeled = true;
    document.querySelectorAll("#clSheetChips .hagi-chip").forEach(b => {
      const k = b.dataset.clsheet || "ALL";
      b.textContent = k === "ALL" ? `전체 ${CL_INDEX.length}` : `${CL_SHEET_LABEL[k] || k} ${CL_SHEET_COUNT[k] || 0}`;
    });
  }
  if (badgeEl && !badgeEl.textContent) badgeEl.textContent = `전체 ${CL_INDEX.length}개`;
  const raw = clQuery.trim();
  const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);
  if (clrEl) clrEl.style.display = raw ? "" : "none";

  const rows = [];
  const jumpOn = !!(clJumpHits && Array.isArray(clJumpHits.idxs) && clJumpHits.idxs.length);
  if (jumpOn) {
    /* 스케쥴 출발편 📋 체크 배지 → 매칭된 체크리스트만 강조해 보여 준다(검색어를 건드리면 일반 검색으로 전환) */
    for (const jIdx of clJumpHits.idxs) {
      const e = CL_INDEX[jIdx];
      if (!e) continue;
      if (clSheet !== "ALL" && e.s !== clSheet) continue;
      rows.push({ e, idx: jIdx, score: 0, jumpHit: true });
    }
  } else if (!tokens.length) {
    for (let i = 0; i < CL_INDEX.length; i++) {
      const e = CL_INDEX[i];
      if (clSheet !== "ALL" && e.s !== clSheet) continue;
      rows.push({ e, idx: i, score: 0 });
    }
  } else {
    const q = tokens.join(" ");
    const qSquashUp = raw.toUpperCase().replace(/\s+/g, "");
    for (let i = 0; i < CL_INDEX.length; i++) {
      const e = CL_INDEX[i];
      if (clSheet !== "ALL" && e.s !== clSheet) continue;
      let ok = true;
      for (const t of tokens) {
        if (e._blob.indexOf(t) < 0) { ok = false; break; }
      }
      if (!ok) continue;
      const sc = clSearchScore(e, q, qSquashUp, tokens);
      if (!sc) continue;
      const cFids = (e.fln || []).map(n => e.al + n).concat((e.flx || []).map(n => e.al + n));
      rows.push({ e, idx: i, score: sc, rank: flightSearchRank(raw, cFids) });
    }
    // 공통 편명 순위(0 완전 · 1 접두/포함 · 2 그 외) → 기존 편명 점수 → 원본 순서
    rows.sort((a, b) => (a.rank - b.rank) || (b.score - a.score) || (a.idx - b.idx));
  }

  if (sumEl) {
    if (jumpOn) {
      sumEl.innerHTML = `<div class="result-count">${esc(clJumpHits.label || "체크리스트 매칭")} <strong>${rows.length}</strong>개</div><span style="font-size:11.5px;color:var(--faint)">${esc(clJumpHits.note || "체크리스트 매칭")}</span>`;
    } else {
      sumEl.innerHTML = tokens.length
        ? `<div class="result-count">검색 결과 <strong>${rows.length}</strong>개</div><span style="font-size:11.5px;color:var(--faint)">편명 일치 우선</span>`
        : `<div class="result-count">체크리스트 <strong>${rows.length}</strong>개</div><span style="font-size:11.5px;color:var(--faint)">VER 1222 · 2026-12-21</span>`;
    }
  }

  if (!CL_INDEX.length) {
    listEl.innerHTML = '<div class="empty"><strong>체크리스트 데이터를 불러오지 못했어요</strong>잠시 후 다시 열어 주세요.</div>';
    if (moreEl) moreEl.style.display = "none";
    return;
  }
  if (!rows.length) {
    listEl.innerHTML = '<div class="empty"><strong>일치하는 체크리스트가 없어요</strong>편명·공항코드·기종으로 검색해 보세요. 예: 101, NKG, 73HT, LAX</div>';
    if (moreEl) moreEl.style.display = "none";
    return;
  }

  const slice = rows.slice(0, clShown);
  listEl.innerHTML = slice.map(r => clCardHtml(r.e, r.idx, !!r.jumpHit)).join("");
  if (moreEl) {
    if (rows.length > clShown) {
      moreEl.style.display = "";
      moreEl.textContent = `더 보기 (${clShown} / ${rows.length})`;
    } else {
      moreEl.style.display = "none";
    }
  }
}

/* ==== SCHED-CL-BLOCK-START (스케쥴 출발편 → 체크리스트 배지, 2026-12-31) ====
   희원님 지시: "앞으로 스케쥴에 올라오는 출발편은 기종과 ac넘버 편명이 일치하면 그에 맞는 체크리스트를
   카드안에 기종옆에 배찌달아줘" — 스케쥴 탭 출발편 카드(D)에만, 편명·기종·AC넘버가 모두 일치할 때만 📋 체크 배지.
   · 편명: 출발편 숫자가 체크리스트 fln(정편)·flx(구 OZ·붙임)에 정확히 일치 — 인천(ke_icn·oz_icn) 시트만(김포 제외).
     도착지 ap 가 항목 codes 에 있으면 그 노선 항목만(다른 노선의 같은 숫자 충돌 방지 — 예: KE721 vs 구 OZ721 HKG).
   · 기종: AC_CONFIG 등록번호(reg) → 정확한 ver 이 있으면 그 기종만(예: HL7791 → 772R → 72R).
     없으면 sub → AC_SUB_VER_MAP → ver 별 체크리스트 act 코드(CL_VER_ACTS). 789P 는 GALLEY_ONLY_REG.
     체크리스트 act 의 괄호 메모 333Q(A)·359P(A) 는 괄호를 뗀 base 로 비교하고, AC_CONFIG 갤리(g A/K)와
     괄호가 같으면 더 구체적인 항목으로 우선. 쉼표 구분 33U,33T·72T,7LP 는 토큰별로 비교.
   · AC넘버: 항목 hl 에 4자리 숫자가 있으면 출발편 reg 4자리(HL8254→8254)가 그 목록에 있어야만 일치.
     hl 이 비면 기종+편명만으로 일치. reg 가 없는데 hl 이 지정된 항목은 일치로 보지 않는다.
   · 우선순위: ke_icn → oz_icn · hl 명시 일치 우선 · act 더 구체적(갤리 일치 괄호) 우선 → 동률이면 모두 보여 준다.
   · 배지 클릭: 체크 탭으로 점프(keBeginTabJump("checklist") → 상·하단 '← 스케쥴로 돌아가기') + 매칭 항목만 강조. */
let CL_MATCH_CACHE = null;
/* AC_CONFIG ver → 이 앱 체크리스트 act 코드 후보(대소문자 무관, 소문자로 비교) */
const CL_VER_ACTS = {
  "74HI": ["74HI", "74H"], "77WS": ["77WS"], "77WI": ["77WI"], "77WP": ["77WP"], "773Q": ["773Q"],
  "772R": ["72R"], "772Q": ["72Q"], "772T": ["72T"], "77LP": ["7LP"], "772K": ["72K"],
  "781P": ["781P"], "388S": ["388S"], "388I": ["388I"], "359P": ["359P"],
  "333Q": ["333Q"], "333R": ["333R"], "333E": ["333E"], "333T": ["33T"], "333U": ["33U"],
  "A321P": ["31P"], "A32QP": ["32QP"], "32QQ": ["3QQ"], "32QR": ["3QR"], "223Q": ["223Q"],
  "739P": ["739P"], "73JQ": ["73JQ"], "7MBR": ["7M8R"], "73HT": ["73HT"], "789P": ["789P"]
};
/* 체크리스트 act 문자열 → 비교용 토큰 [{ base, memo }] — "33U,33T" → 33U·33T / "333Q(A)" → {333Q, A} */
function clActTokensOf(e) {
  const out = [];
  const raw = String((e && e.act) || "").toUpperCase();
  for (const part of raw.split(/[,\/·\s]+/)) {
    const t = part.trim();
    if (!t) continue;
    const mm = t.match(/^([A-Z0-9]+?)(?:\(([AK])\))?$/);
    if (mm) out.push({ base: mm[1], memo: mm[2] || "" });
    else {
      const base = t.replace(/\(.*?\)/g, "").trim();
      if (base) out.push({ base: base, memo: "" });
    }
  }
  return out;
}
/* 체크리스트 편명 토큰(fln/flx)을 숫자 문자열로 정규화 — 앞 0 제거·구분자 분리 */
function clFidNumList(arr) {
  const out = [];
  for (const raw of (arr || [])) {
    const parts = String(raw == null ? "" : raw).toUpperCase().split(/[\/,·\s]+/);
    for (const part of parts) {
      const mm = part.match(/^([A-Z]+)?0*(\d+)$/);
      if (mm && mm[2]) out.push(String(parseInt(mm[2], 10)));
    }
  }
  return out;
}
/* 항목 hl 문자열에서 4자리 등록번호 숫자만 추출 — "B777M5-1 8254 8284" → ["8254", "8284"] */
function clHlNums(hlStr) {
  const m = String(hlStr || "").match(/\d{4}/g);
  return m ? m.slice() : [];
}
/* 스케쥴 출발편 1건의 체크리스트 매칭 결과 — 없으면 null, 있으면 { idxs, fid, sheet, label, note } */
function schedCheckMatch(fidRaw, regRaw, subRaw, apRaw) {
  const fid = normFid(fidRaw || "");
  const fm = fid.match(/^([A-Z]+)(\d+)$/);
  if (!fm) return null;
  const al = fm[1];
  if (al !== "KE" && al !== "OZ") return null;
  const num = String(parseInt(fm[2], 10));
  const reg = String(regRaw || "").trim().toUpperCase();
  const sub = String(subRaw || "").trim().toUpperCase();
  const ap = String(apRaw || "").trim().toUpperCase();
  if (!CL_INDEX) CL_INDEX = buildClIndex();
  if (!CL_INDEX.length) return null;
  if (!CL_MATCH_CACHE) CL_MATCH_CACHE = Object.create(null);
  const cacheKey = fid + "|" + reg + "|" + sub + "|" + ap;
  if (cacheKey in CL_MATCH_CACHE) return CL_MATCH_CACHE[cacheKey];
  let res = null;
  /* 1) 기종 후보(act base) — AC_CONFIG 등록번호 → 정확한 ver, 없으면 789P 등록번호 → sub → ver 묶음 */
  let acItem = null;
  let acts = [];
  if (reg) {
    const ai = (typeof findAcIndexByRegText === "function") ? findAcIndexByRegText(reg) : -1;
    if (ai >= 0 && typeof AC_CONFIG !== "undefined" && AC_CONFIG[ai]) {
      acItem = AC_CONFIG[ai];
      acts = (CL_VER_ACTS[acItem.ver] || []).slice();
    } else {
      const rm = reg.match(/(\d{4})$/);
      if (rm && rm[1] && typeof GALLEY_ONLY_REG !== "undefined" && GALLEY_ONLY_REG[rm[1]]) acts = ["789P"];
    }
  }
  if (!acts.length && sub) {
    let vers = [];
    try { vers = (typeof acVersBySub === "function") ? acVersBySub(sub) : []; } catch (e0) { vers = []; }
    for (const v of vers) {
      for (const a of (CL_VER_ACTS[v] || [])) if (acts.indexOf(a) < 0) acts.push(a);
    }
  }
  const rm4 = reg.match(/(\d{4})$/);
  const reg4 = rm4 ? rm4[1] : "";
  if (acts.length) {
    const actSet = Object.create(null);
    for (const a of acts) actSet[a] = true;
    const g = acItem ? String(acItem.g || "").toUpperCase() : "";
    const hits = [];
    for (let i = 0; i < CL_INDEX.length; i++) {
      const e = CL_INDEX[i];
      if (e.s !== "ke_icn" && e.s !== "oz_icn") continue; // 인천 출발만(김포 시트 제외)
      const fln = e._flnNums || [];
      const flx = e._flxNums || [];
      if (fln.indexOf(num) < 0 && flx.indexOf(num) < 0) continue;
      const codes = e.codes || [];
      if (ap && codes.length && codes.map(c => String(c).toUpperCase()).indexOf(ap) < 0) continue; // 다른 노선 숫자 충돌 방지
      let spec = -1;
      for (const t of (e._actToks || [])) {
        if (!actSet[t.base]) continue;
        let sc = 0;
        if (t.memo) sc = (g && t.memo === g) ? 2 : 1;
        if (sc > spec) spec = sc;
      }
      if (spec < 0) continue;
      const hlNums = e._hlNums || [];
      let hlRank = 1;
      if (hlNums.length) {
        if (reg4 && hlNums.indexOf(reg4) >= 0) hlRank = 0;
        else continue; // hl(기재) 지정 항목은 AC넘버까지 일치해야만
      }
      hits.push({ idx: i, e: e, sheetRank: e.s === "ke_icn" ? 0 : 1, hlRank: hlRank, spec: spec });
    }
    if (hits.length) {
      hits.sort((a, b) => (a.sheetRank - b.sheetRank) || (a.hlRank - b.hlRank) || (b.spec - a.spec) || (a.idx - b.idx));
      const top = hits[0];
      const tier = hits.filter(h => h.sheetRank === top.sheetRank && h.hlRank === top.hlRank && h.spec === top.spec);
      const sheetLabel = CL_SHEET_LABEL[top.e.s] || top.e.s;
      const noteParts = ["편명 " + fmtFid4(fid), "기종 " + (sub || String(top.e.act || "")), "AC " + (reg || "-")];
      if (top.hlRank === 0) noteParts.push("기재 일치");
      noteParts.push(sheetLabel + " 시트");
      res = {
        idxs: tier.map(h => h.idx),
        fid: fid,
        sheet: top.e.s,
        label: fmtFid4(fid) + " 체크리스트",
        note: noteParts.join(" · ")
      };
    }
  }
  CL_MATCH_CACHE[cacheKey] = res;
  return res;
}
/* 스케쥴 출발편 카드(기종 옆)의 📋 체크 배지 — 매칭 없으면 빈 문자열(가짜 배지 금지) */
function schedCheckBadgeHtml(it, isArr) {
  if (isArr || !it) return "";
  const res = schedCheckMatch(it.fid, it.reg || "", it.sub || "", it.ap || "");
  if (!res) return "";
  const fidTxt = fmtFid4(it.fid);
  const tip = fidTxt + " 로딩 체크리스트 " + res.idxs.length + "개 보기";
  const attrs = `class="check-jump-btn sched-check-jump" data-sched-cl="1" data-cl-fid="${esc(it.fid)}" data-cl-reg="${esc(it.reg || "")}" data-cl-sub="${esc(it.sub || "")}" data-cl-ap="${esc(it.ap || "")}" aria-label="${esc(tip)}" title="${esc(tip)}"`;
  return `<button type="button" ${attrs}>${ICO_CLIP}<span>체크</span></button>`;
}
function clJumpClear() { clJumpHits = null; }
/* 점프 직후 첫 매칭 카드(.cl-jump-hit)가 상단 노란 '← 스케쥴로 돌아가기' 바 바로 아래에 오도록 —
   switchTab 이 DOM 을 막 갈아 끼운 같은 태스크 직후라 폰트·레이아웃·상단 바 패딩이 자리 잡은 다음 프레임에 위치를 다시 잰다. */
function clScrollToFirstHit(hasTarget) {
  const go = () => {
    try {
      const hitEl = hasTarget ? (document.querySelector("#clList .cl-jump-hit") || document.querySelector(".cl-jump-hit")) : null;
      if (!hitEl) {
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e0) { try { window.scrollTo(0, 0); } catch (e0b) {} }
        return;
      }
      const topBar = document.getElementById("jumpBackTopBar");
      let barH = 0;
      try {
        if (topBar && topBar.style.display !== "none" && typeof topBar.getBoundingClientRect === "function") {
          const bh = topBar.getBoundingClientRect().height;
          if (bh > 0) barH = bh;
        }
      } catch (e1) { barH = 0; }
      if (!barH) barH = 48;
      const curY = Math.max(0, Number(window.scrollY || window.pageYOffset || 0) || 0);
      const r = (typeof hitEl.getBoundingClientRect === "function") ? hitEl.getBoundingClientRect() : null;
      if (r && typeof r.top === "number") {
        const y = Math.max(0, Math.round(curY + r.top - barH - 8));
        try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (e2) { try { window.scrollTo(0, y); } catch (e2b) {} }
      } else if (typeof hitEl.scrollIntoView === "function") {
        try { hitEl.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e3) { try { hitEl.scrollIntoView(); } catch (e3b) {} }
      }
    } catch (e4) {}
  };
  try {
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => { requestAnimationFrame(go); });
    else go();
  } catch (e5) { go(); }
}
/* 스케쥴 출발편 📋 체크 배지 클릭 → 체크 탭 점프 + 매칭 항목 강조(상·하단 '← 스케쥴로 돌아가기' 바) */
function schedCheckJump(fidRaw, regRaw, subRaw, apRaw) {
  const fid = normFid(fidRaw || "");
  if (!fid) return;
  const res = schedCheckMatch(fid, regRaw || "", subRaw || "", apRaw || "");
  if (!res) { try { showToast("일치하는 체크리스트가 없어요"); } catch (e0) {} return; }
  keBeginTabJump("checklist");
  clShown = CL_PAGE;
  clSheet = "ALL";
  try {
    document.querySelectorAll("#clSheetChips .hagi-chip").forEach(b => {
      b.classList.toggle("active", ((b.dataset && b.dataset.clsheet) || "ALL") === "ALL");
    });
  } catch (e1) {}
  const inp = document.getElementById("clSearchInput");
  clQuery = res.fid;
  if (inp) inp.value = res.fid;
  clJumpHits = { query: res.fid, idxs: res.idxs.slice(), label: res.label, note: res.note, mode: "sched" };
  tabJumpBusy = true;
  try { switchTab("checklist"); } finally { tabJumpBusy = false; }
  try { showToast(res.label + " " + res.idxs.length + "개로 이동했어요"); } catch (e2) {}
  updateJumpBackBar();
  clScrollToFirstHit(true);
}
function schedCheckJumpFromEl(el) {
  if (!el) return;
  const g = (n, a) => (el.dataset && el.dataset[n]) || (el.getAttribute ? el.getAttribute(a) : "") || "";
  schedCheckJump(g("clFid", "data-cl-fid"), g("clReg", "data-cl-reg"), g("clSub", "data-cl-sub"), g("clAp", "data-cl-ap"));
}
/* ==== SCHED-CL-BLOCK-END ==== */

/* ================= 노선 통합 검색 탭 (EFF 2026.10.23) ================= */
const ROUTE_CHIPS = [
  { key: "ALL", label: "전체" },
  { key: "KE-CN", label: "대한항공-중국" },
  { key: "KE-MN", label: "대한항공-몽골" },
  { key: "KE-EU", label: "대한항공-유럽" },
  { key: "KE-JP", label: "대한항공-일본" },
  { key: "KE-SEA", label: "대한항공-동남아" },
  { key: "KE-AM", label: "대한항공-미주" },
  { key: "KE-OC", label: "대한항공-대양주·괌" },
  { key: "KE-ETC", label: "대한항공-기타" },
  { key: "BX", label: "에어부산" },
  { key: "CZ", label: "중국남방항공" },
  { key: "RS", label: "에어서울" },
  { key: "OTHER", label: "외항사" }
];
const ROUTE_WX_ICONS = { "01": "☀️", "02": "🌤️", "03": "⛅", "04": "☁️", "05": "🌧️", "06": "🌨️", "09": "🌦️", "10": "🌧️", "12": "❄️" };
/* 인천(ICN) 출발 기준 공항별 직항 편도 표준 비행시간(분). 앱의 기존 FLIGHT_DUR 출발값 그대로 쓰고, 빠져 있던 YNT(옌타이)는 공개 직항 시간표 약 1시간 20분 기준. URC(우루무치)는 중국남방 CZ6100(옌타이 경유 동일 편명) 공개 시간표 기준 약 8시간 50분(530분). */
const ROUTE_FLIGHT_MINS = {"CXR":315,"NRT":145,"KIX":110,"FUK":85,"CNX":355,"HKG":230,"CAN":235,"CSX":210,"SZX":235,"PVG":125,"PKX":135,"CGO":145,"YNJ":100,"WUH":180,"YNT":80,"CGQ":120,"HRB":135,"DAD":295,"YGJ":85,"DYG":215,"GUM":265,"DEL":495,"MEX":850,"AUH":580,"HAK":260,"CMB":500,"LHR":865,"KTI":335,"NKG":140,"HGH":145,"YNZ":120,"XMN":195,"FOC":170,"XIY":215,"HFE":145,"KMG":280,"TFU":250,"MFM":235,"TPE":160,"RMQ":165,"UBN":230,"TSN":120,"SHE":105,"TAO":90,"PEK":135,"DLC":80,"CDG":855,"MAD":870,"BCN":845,"LIS":915,"AMS":820,"MXP":820,"FCO":825,"VIE":795,"FRA":810,"IST":730,"BUD":780,"PRG":790,"URC":530,"AKL":680,"AOJ":140,"ATL":810,"BKK":350,"BNE":580,"BOS":795,"CEB":275,"CGK":430,"CRK":250,"CTS":165,"DFW":760,"DPS":435,"HAN":280,"HIJ":100,"HKT":400,"HND":135,"HNL":495,"IAD":805,"JFK":835,"KIJ":125,"KMI":95,"KMJ":90,"KMQ":115,"KOJ":100,"KTM":440,"KUL":395,"LAS":680,"LAX":670,"MEL":635,"MNL":255,"NGO":115,"NGS":85,"OIT":90,"OKA":145,"OKJ":105,"ORD":760,"PQC":350,"RGN":380,"SDJ":140,"SEA":600,"SFO":630,"SGN":330,"SIN":395,"SYD":615,"UKB":110,"YVR":585,"YYZ":780,"TAK":100,"CAI":765};
/* 노선 탭 정규시간(스케줄) 고정 맵 — 편명별 주간 정규시각 HHMM. 2026-12-30 dow_map_cache(7일 스캔) 값 기준이라 실시간 지연·변경과 무관하게 항상 같은 정규시간만 표시한다. */
const ROUTE_SCHED_TIME = {"AI313":"1205","AM91":"1140","BX103":"1650","BX223":"0735","BX265":"1535","BX327":"0905","BX331":"1240","BX373":"1505","BX445":"0725","BX453":"1110","BX9029":"1900","BX9835":"2105","CZ3062":"1615","CZ3066":"1340","CZ3090":"1345","CZ314":"1235","CZ316":"0925","CZ338":"1515","CZ340":"0910","CZ370":"2100","CZ6010":"2140","CZ6074":"1435","CZ6080":"1330","CZ6100":"1805","CZ638":"2005","CZ652":"1145","CZ672":"2150","CZ676":"2255","CZ682":"1245","CZ684":"1340","CZ686":"1120","CZ688":"1320","CZ692":"2045","CZ696":"1730","EY823":"1800","EY827":"0115","KE101":"1040","KE103":"1230","KE107":"1140","KE109":"1230","KE11":"1940","KE115":"0920","KE117":"1305","KE121":"0935","KE125":"1005","KE127":"1030","KE133":"0905","KE137":"0915","KE139":"1010","KE145":"2105","KE15":"1230","KE155":"0900","KE159":"0915","KE161":"1845","KE163":"1915","KE17":"1430","KE173":"2015","KE189":"0905","KE19":"2130","KE197":"1220","KE2001":"0810","KE2003":"0900","KE2005":"1335","KE2007":"1925","KE2011":"2000","KE2015":"1040","KE2021":"0800","KE2025":"0900","KE2027":"1350","KE2029":"1620","KE2031":"1415","KE2043":"0745","KE2045":"2020","KE2147":"0830","KE2149":"1450","KE2155":"1645","KE2163":"0920","KE2167":"1155","KE2171":"0825","KE2173":"1550","KE2177":"0915","KE2179":"1440","KE2183":"1035","KE2185":"0905","KE2189":"0725","KE2191":"0800","KE2193":"1005","KE2195":"0935","KE2197":"0820","KE23":"1600","KE27":"2100","KE31":"1020","KE33":"0845","KE35":"1035","KE37":"1040","KE401":"0800","KE403":"2000","KE407":"1940","KE409":"0800","KE41":"1610","KE411":"1825","KE415":"0950","KE417":"1945","KE427":"1640","KE431":"1620","KE433":"1750","KE435":"1540","KE437":"0935","KE441":"0800","KE445":"0910","KE447":"1845","KE449":"1930","KE457":"1110","KE459":"1840","KE467":"1805","KE469":"0730","KE47":"2120","KE471":"0910","KE475":"1850","KE477":"1925","KE479":"2005","KE485":"1825","KE491":"1715","KE497":"1245","KE5":"2100","KE51":"2220","KE53":"2050","KE601":"1845","KE605":"2205","KE615":"0710","KE621":"0750","KE623":"1855","KE625":"2005","KE629":"1920","KE641":"1620","KE643":"1435","KE645":"1835","KE647":"2315","KE651":"1720","KE653":"1905","KE657":"0915","KE659":"2015","KE661":"0710","KE667":"1805","KE675":"1720","KE677":"1645","KE683":"1845","KE689":"1850","KE691":"1955","KE695":"1230","KE701":"0900","KE703":"0955","KE705":"1855","KE707":"1445","KE71":"1815","KE711":"1325","KE713":"1655","KE715":"1535","KE717":"1800","KE721":"1855","KE723":"0850","KE725":"1510","KE727":"1105","KE729":"0720","KE733":"1640","KE735":"1845","KE737":"2055","KE739":"2100","KE743":"0800","KE745":"1035","KE747":"1535","KE749":"1850","KE75":"2255","KE751":"2040","KE755":"2130","KE761":"0800","KE765":"1005","KE769":"1300","KE77":"1020","KE777":"0610","KE779":"1310","KE781":"1840","KE787":"0745","KE791":"1050","KE805":"1015","KE809":"0855","KE81":"1000","KE83":"0840","KE831":"0845","KE833":"1425","KE835":"0815","KE837":"2210","KE841":"0855","KE843":"1255","KE85":"1940","KE851":"0755","KE853":"0820","KE855":"1110","KE859":"1250","KE861":"1500","KE863":"2050","KE865":"0755","KE867":"0900","KE869":"2100","KE87":"2105","KE871":"0935","KE873":"1250","KE881":"0825","KE883":"0905","KE885":"1050","KE887":"1110","KE889":"1410","KE891":"1900","KE893":"2045","KE901":"1205","KE903":"1005","KE907":"1040","KE909":"0940","KE91":"0910","KE913":"1210","KE915":"1200","KE921":"1300","KE925":"1210","KE927":"1215","KE93":"1015","KE931":"1405","KE937":"1205","KE945":"1125","KE955":"1355","KE963":"1220","KE969":"1050","KE9953":"1220","RS115":"2000","RS247":"0810","RS259":"0920","RS267":"1640","RS275":"1240","RS277":"1840","RS297":"0845","RS301":"0715","RS353":"1310","RS379":"1850","RS381":"1520","RS433":"0810","RS457":"1425","RS471":"1320","RS905":"2010","RS95":"2055","UL471":"1215","VS209":"1330","ZA216":"1120"};
function routeSchedTime(fid) {
  const nf = normFid(fid);
  const v = ROUTE_SCHED_TIME[nf];
  if (/^\d{4}$/.test(String(v || ""))) return String(v);
  const wi = getFlightDowInfo(fid, "");
  return (wi && /^\d{4}$/.test(String(wi.t || ""))) ? String(wi.t) : "";
}
function routeFlightDurText(iata) {
  const mins = ROUTE_FLIGHT_MINS[String(iata || "").toUpperCase()];
  if (!mins) return "";
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h && m) return "약 " + h + "시간 " + m + "분";
  if (h) return "약 " + h + "시간";
  return "약 " + m + "분";
}
/* 오늘 실시간 편명(fid) 정확히 1:1 매칭 — rt.dir==="A"면 도착(d==="A") 편, 그 외에는 출발(d==="D") 편만 */
function routeDepItemFor(rt, fid) {
  if (!liveData || !liveData.flights) return null;
  const it = liveData.flights[normFid(fid)];
  const wantDir = (rt && rt.dir === "A") ? "A" : "D";
  if (!it || it.d !== wantDir) return null;
  const ap = String(it.ap || "").trim().toUpperCase();
  if (ap && rt && rt.iata && ap !== String(rt.iata).trim().toUpperCase()) return null;
  return it;
}
/* 오늘(KST) 요일 한 글자 — 월·화·수·목·금·토·일 */
const KST_DOW_KO = ["일", "월", "화", "수", "목", "금", "토"];
function kstTodayDow() {
  try {
    const kst = new Date(new Date().getTime() + 9 * 3600 * 1000);
    return KST_DOW_KO[kst.getUTCDay()] || "";
  } catch (e) {
    return "";
  }
}
function routeDaysLabel(days) {
  const s = String(days || "");
  if (s.length >= 7) return "매일";
  return s.split("").join("·");
}
/* 편명 + 정규시간 1:1 칩 — 노선 탭은 실시간 상태·변경시간 없이 항상 같은 정규시간(스케줄)만 표시한다 */
function routeFidPairHtml(rt, fid) {
  const fTxt = fmtFid4(fid);
  const tRaw = routeSchedTime(fid);
  if (!/^\d{4}$/.test(String(tRaw || ""))) {
    return `<span class="route-pair route-pair-none" title="${esc(fTxt + " 정규시간 정보 없음")}"><span class="route-pfid">${esc(fTxt)}</span><span class="route-ptime">-</span></span>`;
  }
  const tSched = fmtTime(tRaw);
  return `<span class="route-pair route-pair-sched" title="${esc(fTxt + " 정규 " + tSched)}"><span class="route-pfid">${esc(fTxt)}</span><span class="route-ptime">${esc(tSched)}</span></span>`;
}
function routeFidPairsHtml(rt) {
  return rt.flights.map(fid => routeFidPairHtml(rt, fid)).join("");
}
/* 요약 카드 3번째 칸용 초간단 현지 기상: liveData.flights의 도착 공항 wx 재사용 */
function routeQuickWxHtml(rt) {
  let wx = null;
  if (liveData && liveData.flights) {
    const ap = String(rt.iata || "").toUpperCase();
    for (const it of Object.values(liveData.flights)) {
      if (it && String(it.ap || "").toUpperCase() === ap && it.wx) { wx = it.wx; break; }
    }
  }
  const place = rt.aptName || rt.city || rt.iata || "";
  if (!wx) {
    return `<span class="route-qval route-qval-quiet route-qval-wx" title="${esc(place + " 현지 기상 정보 없음")}">정보 없음</span>`;
  }
  const tRaw = (wx.t !== undefined && wx.t !== null) ? wx.t : wx.temp;
  const wRaw = (wx.w !== undefined && wx.w !== null) ? wx.w : wx.wind;
  const tTxt = wxTrimNum(tRaw);
  const wTxt = wxTrimNum(wRaw);
  if (tTxt === "" && wTxt === "") {
    return `<span class="route-qval route-qval-quiet route-qval-wx" title="${esc(place + " 현지 기상 정보 없음")}">정보 없음</span>`;
  }
  const tVal = tTxt === "" ? null : Number(tRaw);
  const wVal = wTxt === "" ? null : Number(wRaw);
  const belowZero = tVal !== null && tVal < 0;
  const strongWind = wVal !== null && wVal >= 9;
  const icRaw = String(wx.ic || "").trim();
  const icKey = /^\d+$/.test(icRaw) ? icRaw.padStart(2, "0") : "";
  let cls = "route-qval route-qval-wx";
  let value = "";
  if (strongWind) {
    value = `⚠️ 강풍 ${wTxt}m/s`;
    cls += " route-qval-wind";
  } else if (belowZero) {
    value = `❄️ ${tTxt}°C`;
    cls += " route-qval-cold";
  } else if (tTxt !== "") {
    value = `${ROUTE_WX_ICONS[icKey] || "🌤️"} ${tTxt}°C`;
  } else {
    value = `💨 ${wTxt}m/s`;
  }
  const tip = [];
  if (place) tip.push(place);
  if (tTxt !== "") tip.push(`${tTxt}°C`);
  const stTxt = wxTrimNum(wx.st);
  if (stTxt !== "" && tTxt !== "") tip.push(`체감 ${stTxt}°C`);
  if (wTxt !== "") tip.push(`${strongWind ? "강풍 " : "바람 "}${wTxt}m/s`);
  if (wx.h !== undefined && wx.h !== null && wx.h !== "") tip.push(`습도 ${wxTrimNum(wx.h)}%`);
  if (liveData && liveData.wx_updated_at) tip.push(`${liveData.wx_updated_at} 기준`);
  return `<span class="${cls}" title="${esc("현지 기상 · " + tip.join(" · "))}">${esc(value)}</span>`;
}

function routeQuickBarHtml(rt, dayHtml) {
  const dur = routeFlightDurText(rt.iata);
  return `<div class="route-quickbar">
      <div class="route-qcell"><span class="route-qlbl">⏱ 비행시간</span><span class="route-qval route-qval-dur${dur ? "" : " route-qval-quiet"}">${dur ? esc(dur) : "정보 없음"}</span></div>
      <div class="route-qcell"><span class="route-qlbl">🌤 현지 기상</span><span class="route-qwx-line">${routeQuickWxHtml(rt)}${dayHtml || ""}</span></div>
    </div>`;
}
let routeQuery = "";
let routeChip = "ALL";
let routeSortMode = "dep_asc";
try {
  const savedRouteSort = sessionStorage.getItem("routeSortMode");
  if (savedRouteSort === "dep_asc" || savedRouteSort === "default" || savedRouteSort === "dur_asc" || savedRouteSort === "dur_desc" || savedRouteSort === "city_asc" || savedRouteSort === "fid_asc") {
    routeSortMode = savedRouteSort;
  }
} catch (e) {}

function routeNormQ(s) {
  return String(s == null ? "" : s).toUpperCase().replace(/[\s\-_/.,()·]+/g, "");
}

function routeCityLabel(rt) {
  return rt.city + (rt.branch ? " (" + rt.branch + ")" : "");
}

function routeChipCount(chipKey) {
  if (chipKey === "ALL") return ROUTE_CARDS.length;
  return ROUTE_CARDS.filter(c => c.rt.chip === chipKey).length;
}

/* ---- 노선 탭 [전체운항 / 오늘운항] 토글 — 오늘운항 = 오늘 liveData.flights에 실재하는 편만 ---- */
let routeDayFilter = "ALL"; // ALL | TODAY
try {
  const savedRouteDay = sessionStorage.getItem("routeDayFilter");
  if (savedRouteDay === "ALL" || savedRouteDay === "TODAY") routeDayFilter = savedRouteDay;
} catch (e) {}
function routeCardIsToday(card) {
  return !!routeDepItemFor(card.rt, card.fid);
}
function routeDayCounts() {
  let today = 0;
  for (const c of ROUTE_CARDS) { if (routeCardIsToday(c)) today++; }
  return { all: ROUTE_CARDS.length, today: today };
}
function syncRouteDayUI() {
  const c = routeDayCounts();
  const elAll = document.getElementById("routeDayCntAll");
  const elToday = document.getElementById("routeDayCntToday");
  if (elAll) elAll.textContent = String(c.all);
  if (elToday) elToday.textContent = String(c.today);
  document.querySelectorAll("#routeDayChips [data-route-day]").forEach(b => {
    const on = (b.dataset.routeDay || "ALL") === routeDayFilter;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

/* ---- 노선표 편명 ↔ 오늘 liveData 매칭 ---- */
function routeLiveNum(fid) {
  const m = normFid(fid).match(/^([A-Z]+)(\d+)$/);
  return m ? parseInt(m[2], 10) : -1;
}

function routeMealPillHtml(rt) {
  for (const f of rt.flights) {
    const p = getMealLoadPill({ f: f, ap: rt.iata });
    if (p) return p;
  }
  return "";
}
/* 편명 카드 1장의 배지(그 편명 자체 기준) */
function routeMealPillForFlight(rt, fid) {
  return getMealLoadPill({ f: fid, ap: rt.iata }) || "";
}

/* ---- 검색 점수 (편명 카드 기준: 편명 관련 일치는 그 편명 카드에만, 도시·공항·항공사는 노선 공통) ---- */
function routeMatchToken(rt, rawTok, fid) {
  const tokU = String(rawTok || "").toUpperCase().trim();
  const tok = routeNormQ(tokU).replace(/^구(?=OZ\d)/, "");
  if (!tok) return 0;
  let best = 0;
  const take = v => { if (v > best) best = v; };
  const fids = fid ? [normFid(fid)] : rt.flights.map(f => normFid(f));
  const fidsU = fid ? [String(fid).toUpperCase()] : rt.flights.map(f => String(f).toUpperCase());
  /* 구 OZ 편명 (도착·출발 카드 old-route와 같은 ROUTES 매핑) — 'OZ102'·'구 OZ102'·숫자 '102' 모두 편명처럼 검색 */
  const oldFids = (fid ? [oldOzFidFor(fid)] : rt.flights.map(f => oldOzFidFor(f))).filter(Boolean);

  // 1) 편명 전체 (KE901, CZ314, BX103, OZ102 ...)
  if (fids.includes(tok) || fidsU.includes(tok) || oldFids.includes(tok)) take(220);

  // 2) 숫자만 (901 → KE901, 102 → 구 OZ102) — 구 OZ는 번호가 정확히 같을 때만(짧은 숫자 검색에 남의 옛 번이 섞이지 않게)
  if (/^\d+$/.test(tok)) {
    const n = String(parseInt(tok, 10));
    const nums = (fid ? [fid] : rt.flights).map(f => String(routeLiveNum(f)));
    if (nums.includes(n)) take(200);
    else if (nums.some(x => x !== "-1" && (x.indexOf(n) === 0 || x.slice(-n.length) === n))) take(120);
    for (const of of oldFids) {
      if (String(routeLiveNum(of)) === n) { take(200); break; }
    }
  }

  // 3) 공항코드 (CDG, NRT, LHR ...)
  if (tok === rt.iata) take(210);
  else if (tok.length >= 3 && rt.iata.indexOf(tok) === 0) take(90);

  // 4) 도시 / 지점 / 국가 / 별칭
  const cityN = routeNormQ(rt.city);
  const branchN = routeNormQ(rt.branch || "");
  const countryN = routeNormQ(rt.country);
  const aliases = (rt.alias || []).map(routeNormQ).filter(Boolean);
  if (cityN === tok) take(190);
  else if (branchN && branchN === tok) take(185);
  else if (countryN === tok) take(165);
  else if (aliases.includes(tok)) take(175);
  else if (tok.length >= 2 && aliases.some(a => a.indexOf(tok) >= 0 || tok.indexOf(a) >= 0)) take(110);

  // 5) 항공사 (대한항공, 에어부산, 중국남방항공, KE ...)
  const airN = routeNormQ(rt.airline);
  const airAliases = (rt.airAlias || []).map(routeNormQ).filter(Boolean);
  if (airN === tok || airAliases.includes(tok)) take(150);
  else if (tok.length >= 2 && (airN.indexOf(tok) >= 0 || airAliases.some(a => a.indexOf(tok) >= 0))) take(100);

  // 6) 도시·국가 부분 일치 (예: "상하" → 상하이)
  if (best < 100 && tok.length >= 2) {
    if (cityN.indexOf(tok) >= 0 || countryN.indexOf(tok) >= 0 || (branchN && branchN.indexOf(tok) >= 0)) take(80);
  }
  // 7) 편명 부분 일치 (구 OZ 편명은 'OZ10'처럼 OZ를 붙여 칠 때만)
  if (tok.length >= 2) {
    for (const ff of fidsU) { if (ff.indexOf(tok) >= 0) { take(70); break; } }
    for (const ff of fids) { if (ff.indexOf(tok) >= 0) { take(70); break; } }
    if (/^OZ/.test(tok)) { for (const of of oldFids) { if (of.indexOf(tok) >= 0) { take(70); break; } } }
  }
  return best;
}

function searchRouteCards(rawQuery) {
  const raw = String(rawQuery || "").trim();
  if (!raw) return ROUTE_CARDS.slice();
  // '구 OZ102'처럼 띄어 쓴 검색도 한 토큰(구OZ102 → OZ102)으로 붙여 판정
  const rawToks = raw.split(/\s+/).filter(Boolean);
  const tokens = [];
  for (let i = 0; i < rawToks.length; i++) {
    if (/^구$/i.test(rawToks[i]) && i + 1 < rawToks.length && /^OZ\d+$/i.test(rawToks[i + 1])) { tokens.push("구" + rawToks[i + 1]); i++; }
    else tokens.push(rawToks[i]);
  }
  const scored = [];
  ROUTE_CARDS.forEach(card => {
    let total = 0;
    for (const t of tokens) {
      let sc = routeMatchToken(card.rt, t, card.fid);
      if (card.pairFid) sc = Math.max(sc, routeMatchToken(card.rt, t, card.pairFid));
      if (!sc) { total = 0; break; }
      total += sc;
    }
    if (total > 0) scored.push({ card, score: total, idx: card.idx });
  });
  scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  return scored.map(x => x.card);
}

/* KE 주간 편명 운항요일 배지(+ 오늘 미운항) — 매일 / 화·목·토 */
function routeDayBadgesHtml(wi) {
  if (!wi) return "";
  const daysTxt = routeDaysLabel(wi.days);
  const today = kstTodayDow();
  const opToday = !!(today && String(wi.days || "").indexOf(today) >= 0);
  let out = `<span class="route-day-badge" title="${esc("운항요일 · " + daysTxt)}">${esc(daysTxt)}</span>`;
  if (!opToday) out += `<span class="route-off-badge" title="${esc("오늘(" + today + ")은 운항하지 않는 편")}">오늘 미운항</span>`;
  return out;
}
/* 도시 줄 — 인천 ✈ 도시 경로 (노선 탭은 인천 출발 정규시간표 기준) */
function routeCityLineHtml(rt, fid) {
  const wi = keWeekInfo(fid);
  if (!wi) {
    return `<div class="route-cityline">
      <span class="route-iata-pill">${esc(rt.iata)}</span>
      <span class="route-city">${esc(routeCityLabel(rt))}</span>
      <span class="route-country">· ${esc(rt.country)}</span>
      <span class="route-airline">${esc(rt.airline)} · ${esc(rt.region)}</span>
    </div>`;
  }
  const cityTxt = routeCityLabel(rt);
  return `<div class="route-cityline">
      <span class="route-origin">인천</span><span class="route-arrow" aria-hidden="true">✈</span><span class="route-city">${esc(cityTxt)}</span>
      <span class="route-iata-pill">${esc(rt.iata)}</span>
      <span class="route-country">· ${esc(rt.country)}</span>
      <span class="route-airline">${esc(rt.airline)}</span>
    </div>`;
}
/* ---- 노선 카드 (편명 1개 = 독립 카드 1장) — 정규시간만 표시 ---- */
function routeCardHtml(card) {
  const rt = card.rt;
  const fid = card.fid;
  const pill = routeMealPillForFlight(rt, fid);
  const wi = keWeekInfo(fid);
  const dowInfo = getFlightDowInfo(fid, wi ? wi.dir : (rt.dir || ""));
  const dayHtml = routeDayBadgesHtml(dowInfo);
  const pairFid = card.pairFid || "";
  const pairOldOz = pairFid ? oldOzFidFor(pairFid) : "";
  let mateHtml = "";
  if (pairFid) {
    const pInfo = getFlightDowInfo(pairFid, "A");
    const pTip = ["짝편 도착 " + fmtFid4(pairFid)];
    if (pairOldOz) pTip.push("구 " + fmtFid4(pairOldOz));
    if (pInfo && /^\d{4}$/.test(pInfo.t || "")) pTip.push(fmtTime(pInfo.t));
    if (pInfo && pInfo.days) pTip.push(routeDaysLabel(pInfo.days));
    mateHtml = `<span class="route-mate-badge" title="${esc(pTip.join(" · "))}">짝편 도착 ${esc(fmtFid4(pairFid))}${pairOldOz ? ` · 구 ${esc(fmtFid4(pairOldOz))}` : ""}</span>`;
  }
  /* ⑥ 운항요일 배지(dayHtml)는 날씨(현지 기상) 옆으로 이동(2026-12-30) — 카드 머리에는 짝편·탑재 배지만 */
  const headBadges = mateHtml + (pill ? `<span class="route-meal">${pill}</span>` : "");
  return `<article class="route-card" data-route-id="${esc(rt.id)}" data-flight-id="${esc(fid)}">
    <div class="route-fidhead">
      <span class="route-fidhead-lbl">🕒 편명 · 정규시간</span>
      ${headBadges ? `<span class="route-fidhead-badges">${headBadges}</span>` : ""}
    </div>
    <div class="route-card-top">
      <div class="route-fidpairs">${routeFidPairHtml(rt, fid)}${oldOzTagHtml(fid)}</div>
      ${routeGalleyJumpHtml(card)}
    </div>
    ${routeCityLineHtml(rt, fid)}
    ${routeQuickBarHtml(rt, dayHtml)}
  </article>`;
}

/* ---- 노선 정렬 (기본 정규시간 빠른순 · 노선표순 · 비행시간 짧은순/긴순 · 도시명 가나다순 · 편명순) ---- */
/* 카드의 정규시간(분): 실시간 변경과 무관하게 고정 정규시간(ROUTE_SCHED_TIME)만 사용. 없으면 null → 맨 뒤 */
function routeCardDepMins(card) {
  const t = routeSchedTime(card.fid);
  if (!/^\d{4}$/.test(String(t || ""))) return null;
  return parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(2, 4), 10);
}
function routeFidKey(card) {
  const fid = String(card.fid || "").trim().toUpperCase();
  const m = fid.match(/^([A-Z]+)0*(\d+)$/);
  if (!m) return { pfx: fid, num: Number.MAX_SAFE_INTEGER };
  return { pfx: m[1], num: parseInt(m[2], 10) };
}
function sortRouteCardList(list, mode) {
  if (!list || list.length < 2) return list;
  const m = mode || "dep_asc";
  const rows = list.map((card, i) => ({ card: card, i: i }));
  if (m === "dep_asc") {
    rows.forEach(x => { x.k = routeCardDepMins(x.card); });
    rows.sort((a, b) => {
      const an = a.k === null ? 1 : 0, bn = b.k === null ? 1 : 0;
      if (an !== bn) return an - bn;
      if (an === 0 && a.k !== b.k) return a.k - b.k;
      return a.i - b.i;
    });
  } else if (m === "default") {
    rows.sort((a, b) => (a.card.idx - b.card.idx) || (a.i - b.i));
  } else if (m === "dur_asc" || m === "dur_desc") {
    rows.forEach(x => {
      const mm = ROUTE_FLIGHT_MINS[String(x.card.rt.iata || "").toUpperCase()];
      x.k = (typeof mm === "number" && mm > 0) ? mm : null;
    });
    const dir = m === "dur_asc" ? 1 : -1;
    rows.sort((a, b) => {
      const an = a.k === null ? 1 : 0, bn = b.k === null ? 1 : 0;
      if (an !== bn) return an - bn;
      if (an === 0 && a.k !== b.k) return (a.k - b.k) * dir;
      return a.i - b.i;
    });
  } else if (m === "city_asc") {
    rows.sort((a, b) => {
      const c = String(a.card.rt.city || "").localeCompare(String(b.card.rt.city || ""), "ko");
      return c || (a.i - b.i);
    });
  } else if (m === "fid_asc") {
    rows.forEach(x => { x.k = routeFidKey(x.card); });
    rows.sort((a, b) => {
      if (a.k.pfx !== b.k.pfx) return a.k.pfx < b.k.pfx ? -1 : 1;
      if (a.k.num !== b.k.num) return a.k.num - b.k.num;
      return a.i - b.i;
    });
  } else {
    return list;
  }
  return rows.map(x => x.card);
}
function syncRouteSortUI() {
  const sel = document.getElementById("routeSortSelect");
  if (!sel) return;
  if (sel.value !== routeSortMode) sel.value = routeSortMode;
  sel.classList.toggle("active", routeSortMode !== "dep_asc");
}
document.getElementById("routeSortSelect")?.addEventListener("change", e => {
  const val = e.target.value || "dep_asc";
  routeSortMode = val;
  try { sessionStorage.setItem("routeSortMode", val); } catch (err) {}
  syncRouteSortUI();
  renderRouteTab();
});

function syncRouteChips() {
  document.querySelectorAll("#routeChips .route-chip").forEach(b => {
    b.classList.toggle("active", (b.dataset.routeChip || "ALL") === routeChip);
  });
}

function renderRouteTab() {
  const qEl = document.getElementById("routeQ");
  const clearEl = document.getElementById("routeClear");
  const sumEl = document.getElementById("routeSummary");
  const listEl = document.getElementById("routeList");
  if (!listEl) return;
  if (qEl && qEl.value !== routeQuery) qEl.value = routeQuery;
  if (clearEl) clearEl.classList.toggle("show", routeQuery.length > 0);
  syncRouteChips();
  syncRouteSortUI();
  syncRouteDayUI();

  const raw = routeQuery.trim();
  const dayOk = c => routeDayFilter !== "TODAY" || routeCardIsToday(c);
  let list;
  if (raw) {
    // 검색 결과도 공통 편명 순위(0 완전 · 1 접두/포함 · 2 그 외 필드)를 먼저 적용하고
    // 같은 순위 안에서는 선택한 정렬 기준(dep_asc 등)을 그대로 따른다.
    const matched = searchRouteCards(raw).filter(dayOk);
    const buckets = [[], [], []];
    // 도착 짝편 편명(예: KE156·156)으로 검색해도 인천 출발 짝편 카드가 최상단(0순위)에 오도록 pairFid까지 대조
    // 구 OZ 편명(OZ102·구 OZ101)으로 검색해도 해당 편명 카드가 최상단에 오도록 oldOz 편명도 함께 대조
    for (const c of matched) {
      const rankFids = [c.fid];
      if (c.pairFid) rankFids.push(c.pairFid);
      const ozOwn = oldOzFidFor(c.fid); if (ozOwn) rankFids.push(ozOwn);
      const ozPair = c.pairFid ? oldOzFidFor(c.pairFid) : ""; if (ozPair) rankFids.push(ozPair);
      buckets[flightSearchRank(raw, rankFids)].push(c);
    }
    list = buckets.map(b => sortRouteCardList(b, routeSortMode)).reduce((acc, b) => acc.concat(b), []);
  } else {
    list = sortRouteCardList(ROUTE_CARDS.filter(c => (routeChip === "ALL" || c.rt.chip === routeChip) && dayOk(c)), routeSortMode);
  }

  if (sumEl) {
    if (raw) {
      sumEl.innerHTML = `<span class="result-count">노선 검색 <strong>${list.length}</strong>편 · “${esc(raw)}”</span><span class="route-summary-hint">EFF ${esc(ROUTE_EFF)}</span>`;
    } else {
      const chipTxt = routeChip === "ALL" ? "전체" : ((ROUTE_CHIPS.find(c => c.key === routeChip) || {}).label || routeChip);
      const dayTxt = routeDayFilter === "TODAY" ? "오늘운항" : "전체운항";
      sumEl.innerHTML = `<span class="result-count">노선 <strong>${list.length}</strong>편 <span style="color:var(--faint);font-weight:600">· ${esc(dayTxt)} · ${esc(chipTxt)}</span></span><span class="route-summary-hint">인천 KE ${ROUTE_CARDS.filter(c => c.rt.prefix === "KE").length}편 · EFF ${esc(ROUTE_EFF)}</span>`;
    }
  }

  if (!list.length) {
    listEl.innerHTML = `<div class="empty"><strong>일치하는 노선이 없어요</strong>이 노선표(EFF ${esc(ROUTE_EFF)})에 없는 편명·공항·도시예요.<br>예: KE901, 파리, CDG, 일본, 상하이, 에어부산처럼 입력해 보세요.</div>`;
    return;
  }

  listEl.innerHTML = list.map(card => routeCardHtml(card)).join("");
}

function onRouteQueryInput() {
  const qEl = document.getElementById("routeQ");
  routeQuery = qEl ? (qEl.value || "") : "";
  renderRouteTab();
}

function routeSearchEnter() {
  const qEl = document.getElementById("routeQ");
  routeQuery = qEl ? (qEl.value || "") : "";
  renderRouteTab();
  if (qEl) { try { qEl.blur(); } catch (e) {} }
}

(function initRouteTab() {
  const qEl = document.getElementById("routeQ");
  const goBtn = document.getElementById("routeGo");
  const clearEl = document.getElementById("routeClear");
  const chipsEl = document.getElementById("routeChips");
  const tabBtn = document.getElementById("tabRoute");
  if (tabBtn) tabBtn.addEventListener("click", () => switchTab("route"));
  if (qEl) {
    qEl.addEventListener("input", onRouteQueryInput);
    bindSearchEnter(qEl, routeSearchEnter);
  }
  if (goBtn) goBtn.addEventListener("click", routeSearchEnter);
  if (clearEl) {
    clearEl.addEventListener("click", () => {
      routeQuery = "";
      if (qEl) { qEl.value = ""; try { qEl.focus(); } catch (e) {} }
      renderRouteTab();
    });
  }
  const dayChipsEl = document.getElementById("routeDayChips");
  if (dayChipsEl) {
    dayChipsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-route-day]");
      if (!btn) return;
      routeDayFilter = btn.dataset.routeDay === "TODAY" ? "TODAY" : "ALL";
      try { sessionStorage.setItem("routeDayFilter", routeDayFilter); } catch (err) {}
      renderRouteTab();
    });
  }
  syncRouteDayUI();
  if (chipsEl) {
    chipsEl.innerHTML = ROUTE_CHIPS.map(c => `<button class="route-chip${c.key === routeChip ? " active" : ""}" type="button" data-route-chip="${esc(c.key)}">${esc(c.label)}<span class="rcnt">${routeChipCount(c.key)}</span></button>`).join("");
    chipsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-route-chip]");
      if (!btn) return;
      routeChip = btn.dataset.routeChip || "ALL";
      routeQuery = "";
      if (qEl) qEl.value = "";
      renderRouteTab();
    });
  }
})();

document.getElementById("tabChecklist")?.addEventListener("click", () => {
  /* 스케쥴 출발편 배지로 점프해 둔 상태였다면 — 직접 체크 탭을 눌렀을 땐 강조·검색어를 지우고 전체 목록으로 */
  if (clJumpHits) {
    clJumpClear();
    clQuery = "";
    const inp = document.getElementById("clSearchInput");
    if (inp) inp.value = "";
  }
  switchTab("checklist");
});
document.getElementById("tabCafe")?.addEventListener("click", () => switchTab("cafe"));
document.getElementById("clSearchInput")?.addEventListener("input", e => {
  clQuery = e.target.value || "";
  clJumpClear();
  clShown = CL_PAGE;
  renderChecklistTab();
});
bindSearchEnter(document.getElementById("clSearchInput"), renderChecklistTab);
document.getElementById("clSearchClear")?.addEventListener("click", () => {
  const inp = document.getElementById("clSearchInput");
  clQuery = "";
  clJumpClear();
  if (inp) { inp.value = ""; inp.focus(); }
  clShown = CL_PAGE;
  renderChecklistTab();
});
document.getElementById("clMoreBtn")?.addEventListener("click", () => {
  clShown += CL_PAGE;
  renderChecklistTab();
});
document.querySelectorAll("#clSheetChips .hagi-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    clSheet = btn.dataset.clsheet || "ALL";
    clJumpClear();
    clShown = CL_PAGE;
    document.querySelectorAll("#clSheetChips .hagi-chip").forEach(b => b.classList.toggle("active", b === btn));
    renderChecklistTab();
  });
});

/* ---- 체크리스트 원본 Excel 표 보기 모달 ---- */
const CL_RAW_ZOOMS = [0.7, 0.85, 1, 1.2, 1.4, 1.7, 2];
let clRawIdx = -1;
let clRawZoomI = 2;
let clRawLoading = false;
let clRawWaiters = [];

function clRawEntryMeta(idx) {
  const d = window.KE_CHECKLIST;
  return (d && d.entries && d.entries[idx]) || null;
}

function clRawRangeText(ent) {
  const rr = (ent && ent.r) || [];
  if (!rr.length) return "";
  if (rr.length === 1) return `${rr[0][0]}~${rr[0][1]}행`;
  return `${rr[0][0]}~${rr[rr.length - 1][1]}행 · ${rr.length}블록`;
}

function clRawCellInfo(c) {
  if (c == null) return { t: "", rs: 1, cs: 1, fl: "" };
  if (typeof c === "string") return { t: c, rs: 1, cs: 1, fl: "" };
  if (Array.isArray(c)) {
    if (typeof c[1] === "number") return { t: c[0] || "", rs: c[1] || 1, cs: c[2] || 1, fl: c[3] || "" };
    return { t: c[0] || "", rs: 1, cs: 1, fl: c[1] || "" };
  }
  return { t: String(c), rs: 1, cs: 1, fl: "" };
}

function clRawTableHtml(idx) {
  const raw = window.KE_CHECKLIST_RAW;
  const meta = clRawEntryMeta(idx);
  if (!raw || !raw.e || !raw.e[idx] || !meta) return "";
  const ent = raw.e[idx];
  const rows = ent.g || [];
  const n = ent.n || 12;
  const widths = (raw.w && raw.w[meta.s]) || [];
  const rowNums = [];
  (ent.r || []).forEach(rg => { for (let r = rg[0]; r <= rg[1]; r++) rowNums.push(r); });
  const blk = ent.b || [];
  const RN_EM = 2.4;
  let totalEm = RN_EM;
  let cols = `<colgroup><col style="width:${RN_EM}em">`;
  for (let c = 0; c < n; c++) {
    const w = Math.max(3.2, Math.round((widths[c] || 8.5) * 0.8 * 10) / 10);
    totalEm += w;
    cols += `<col style="width:${w}em">`;
  }
  cols += "</colgroup>";
  const occ = rows.map(() => new Array(n).fill(false));
  let body = "";
  for (let ri = 0; ri < rows.length; ri++) {
    const row = rows[ri] || [];
    const t0 = clRawCellInfo(row[0]).t.trim();
    const t3 = clRawCellInfo(row[3]).t.trim();
    let rtype = "data";
    if (t0 === "FLT") rtype = "hdr";
    else if (t3 === "CART") rtype = "zhdr";
    else if (/^ITEM/i.test(t3)) rtype = "item";
    else if (/^remark/i.test(t3)) rtype = "rem";
    let hasText = false;
    for (let c = 0; c < n; c++) {
      if (clRawCellInfo(row[c]).t !== "") { hasText = true; break; }
    }
    const rn = rowNums[ri] != null ? rowNums[ri] : "";
    const trCls = "clraw-tr" + (blk.indexOf(ri) > 0 ? " clraw-blkstart" : "") + (!hasText ? " clraw-trsp" : "");
    let tr = `<tr class="${trCls}"><th class="clraw-rn" scope="row">${rn}</th>`;
    for (let ci = 0; ci < n; ci++) {
      if (occ[ri][ci]) continue;
      const info = clRawCellInfo(row[ci]);
      const rs = Math.max(1, Math.min(info.rs, rows.length - ri));
      const cs = Math.max(1, Math.min(info.cs, n - ci));
      for (let rr = ri; rr < ri + rs; rr++) {
        for (let cc = ci; cc < ci + cs; cc++) {
          if (rr !== ri || cc !== ci) occ[rr][cc] = true;
        }
      }
      let cls = "clraw-td";
      if (ci >= 12) cls += " clraw-note";
      else if (rtype === "hdr") cls += " clraw-hdr";
      else if (rtype === "zhdr") cls += " clraw-zhdr";
      else if (rtype === "item") cls += " clraw-item";
      else if (rtype === "rem") cls += " clraw-rem";
      if (rtype !== "hdr" && rtype !== "zhdr") {
        for (const ch of info.fl) {
          if (ch === "o" || ch === "y" || ch === "b" || ch === "g") cls += " clraw-fill-" + ch;
        }
      }
      if (info.fl.indexOf("r") >= 0) cls += " clraw-red";
      if (ci > 1 && ci < 12 && (rtype === "rem" || info.t.length > 18)) cls += " clraw-left";
      const attrs = (rs > 1 ? ` rowspan="${rs}"` : "") + (cs > 1 ? ` colspan="${cs}"` : "");
      tr += `<td class="${cls}"${attrs}>${esc(info.t)}</td>`;
    }
    tr += "</tr>";
    body += tr;
  }
  return `<table class="clraw-table" style="width:${Math.round(totalEm * 100) / 100}em">${cols}<tbody>${body}</tbody></table>`;
}

function clRawZoomBtn() {
  const out = document.getElementById("clRawZoomOut");
  const inn = document.getElementById("clRawZoomIn");
  const lab = document.getElementById("clRawZoomVal");
  const b = document.getElementById("clRawBody");
  const z = CL_RAW_ZOOMS[clRawZoomI] || 1;
  if (b) b.style.setProperty("--zs", String(z));
  if (lab) lab.textContent = Math.round(z * 100) + "%";
  if (out) out.disabled = clRawZoomI <= 0;
  if (inn) inn.disabled = clRawZoomI >= CL_RAW_ZOOMS.length - 1;
}

function clRawStepZoom(delta) {
  const ni = Math.min(CL_RAW_ZOOMS.length - 1, Math.max(0, clRawZoomI + delta));
  if (ni === clRawZoomI) return;
  const b = document.getElementById("clRawBody");
  const oldZ = CL_RAW_ZOOMS[clRawZoomI];
  const newZ = CL_RAW_ZOOMS[ni];
  const ratio = newZ / oldZ;
  const cx = b ? (b.scrollLeft + b.clientWidth / 2) : 0;
  const cy = b ? (b.scrollTop + b.clientHeight / 2) : 0;
  clRawZoomI = ni;
  clRawZoomBtn();
  if (b) {
    b.scrollLeft = Math.max(0, cx * ratio - b.clientWidth / 2);
    b.scrollTop = Math.max(0, cy * ratio - b.clientHeight / 2);
  }
}

function clRawShowError(msg) {
  const body = document.getElementById("clRawBody");
  if (body) body.innerHTML = `<div class="clraw-loading">${esc(msg)}</div>`;
}

function renderClRaw(idx) {
  const body = document.getElementById("clRawBody");
  if (!body) return;
  const html = clRawTableHtml(idx);
  if (!html) { clRawShowError("원본 표 데이터를 찾지 못했어요."); return; }
  body.innerHTML = html;
  body.scrollTop = 0;
  body.scrollLeft = 0;
  clRawZoomBtn();
}

function ensureClRaw(onReady, onError) {
  if (window.KE_CHECKLIST_RAW) { onReady(); return; }
  clRawWaiters.push({ ok: onReady, fail: onError });
  if (clRawLoading) return;
  clRawLoading = true;
  const sc = document.createElement("script");
  sc.src = "checklist_raw.js?v=20261231f";
  sc.async = true;
  sc.onload = () => {
    clRawLoading = false;
    const ws = clRawWaiters.splice(0);
    if (window.KE_CHECKLIST_RAW) ws.forEach(w => w.ok());
    else ws.forEach(w => w.fail());
  };
  sc.onerror = () => {
    clRawLoading = false;
    const ws = clRawWaiters.splice(0);
    ws.forEach(w => w.fail());
    try { if (sc.parentNode) sc.parentNode.removeChild(sc); } catch (e) {}
  };
  document.head.appendChild(sc);
}

function openClRaw(idx) {
  const meta = clRawEntryMeta(idx);
  const modal = document.getElementById("clRawModal");
  if (!meta || !modal) return;
  clRawIdx = idx;
  const titleEl = document.getElementById("clRawTitle");
  const badgeEl = document.getElementById("clRawSheetBadge");
  const rangeEl = document.getElementById("clRawRange");
  const bodyEl = document.getElementById("clRawBody");
  const sheetLabel = CL_SHEET_LABEL[meta.s] || meta.s || "";
  const sheetSrc = CL_SHEET_SRC[meta.s] || sheetLabel;
  if (titleEl) titleEl.textContent = String(meta.flt || "").replace(/\s+/g, " ").trim();
  if (badgeEl) badgeEl.textContent = sheetSrc;
  if (rangeEl) rangeEl.textContent = "";
  if (bodyEl) bodyEl.innerHTML = '<div class="clraw-loading">원본 표 불러오는 중…</div>';
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("clraw-lock");
  updateScrollNav();
  pushModalHistory("clRawModal");
  clRawZoomBtn();
  ensureClRaw(
    () => {
      if (clRawIdx !== idx) return;
      const ent = window.KE_CHECKLIST_RAW && window.KE_CHECKLIST_RAW.e && window.KE_CHECKLIST_RAW.e[idx];
      if (rangeEl && ent) rangeEl.textContent = clRawRangeText(ent);
      renderClRaw(idx);
    },
    () => {
      if (clRawIdx !== idx) return;
      clRawShowError("원본 표를 불러오지 못했어요. 잠시 후 다시 눌러 주세요.");
    }
  );
}

function closeClRaw(fromPopstate) {
  const modal = document.getElementById("clRawModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("clraw-lock");
  updateScrollNav();
  clRawIdx = -1;
  if (fromPopstate !== true) backModalHistory("clRawModal");
}

document.getElementById("clList")?.addEventListener("click", ev => {
  const btn = ev.target && ev.target.closest ? ev.target.closest("[data-clraw]") : null;
  if (!btn) return;
  const idx = parseInt(btn.getAttribute("data-clraw"), 10);
  if (!isNaN(idx)) openClRaw(idx);
});
document.getElementById("clRawClose")?.addEventListener("click", () => closeClRaw(false));
document.getElementById("clRawBottomBack")?.addEventListener("click", () => closeClRaw(false));
document.getElementById("clRawTopBack")?.addEventListener("click", () => closeClRaw(false));
document.getElementById("clRawModal")?.addEventListener("click", ev => {
  if (ev.target === ev.currentTarget) closeClRaw(false);
});
document.getElementById("clRawZoomOut")?.addEventListener("click", () => clRawStepZoom(-1));
document.getElementById("clRawZoomIn")?.addEventListener("click", () => clRawStepZoom(1));
document.addEventListener("keydown", ev => { if (ev.key === "Escape") closeClRaw(false); });

/* ================= 갤리 원본 도면 모달 ================= */
let gvCode = "";
let gvPages = [];
let gvIdx = 0;
let gvStep = 0;
let gvFitW = 0;
const GV_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];

function galleyOrigPages(code) {
  return (typeof GALLEY_ORIG !== "undefined" && GALLEY_ORIG && GALLEY_ORIG[code]) || [];
}

function galleyOrigTitle(code) {
  const list = typeof GALLEY_DATA !== "undefined" ? GALLEY_DATA : [];
  const g = list.find(x => x.code === code);
  return g ? `${g.code} · ${g.name}` : String(code);
}

function gvComputeFit() {
  const body = document.getElementById("gvBody");
  const img = document.getElementById("gvImg");
  if (!body || !img) return;
  const nw = img.naturalWidth || 1440;
  const nh = img.naturalHeight || 1018;
  const cw = Math.max(120, (body.clientWidth || 0) - 16);
  const ch = Math.max(120, (body.clientHeight || 0) - 16);
  gvFitW = Math.max(1, Math.round(nw * Math.min(cw / nw, ch / nh)));
}

function gvApplyZoom(keepCenter) {
  const body = document.getElementById("gvBody");
  const img = document.getElementById("gvImg");
  if (!body || !img) return;
  const cw = body.clientWidth || 0;
  const ch = body.clientHeight || 0;
  const prevSW = body.scrollWidth || 0;
  const prevSH = body.scrollHeight || 0;
  const rx = prevSW ? (body.scrollLeft + cw / 2) / prevSW : 0.5;
  const ry = prevSH ? (body.scrollTop + ch / 2) / prevSH : 0.5;
  img.style.width = Math.max(1, Math.round(gvFitW * GV_STEPS[gvStep])) + "px";
  const zv = document.getElementById("gvZoomReset");
  if (zv) zv.textContent = Math.round(GV_STEPS[gvStep] * 100) + "%";
  const outBtn = document.getElementById("gvZoomOut");
  const inBtn = document.getElementById("gvZoomIn");
  if (outBtn) outBtn.disabled = gvStep <= 0;
  if (inBtn) inBtn.disabled = gvStep >= GV_STEPS.length - 1;
  const nsw = body.scrollWidth || 0;
  const nsh = body.scrollHeight || 0;
  if (keepCenter) {
    body.scrollLeft = Math.max(0, Math.round(rx * nsw - cw / 2));
    body.scrollTop = Math.max(0, Math.round(ry * nsh - ch / 2));
  } else {
    body.scrollLeft = Math.max(0, Math.round((nsw - cw) / 2));
    body.scrollTop = Math.max(0, Math.round((nsh - ch) / 2));
  }
}

function gvSyncPager() {
  const pager = document.getElementById("gvPager");
  const cnt = document.getElementById("gvCount");
  if (pager) pager.style.display = gvPages.length > 1 ? "" : "none";
  if (cnt) cnt.textContent = gvPages.length ? `${gvIdx + 1} / ${gvPages.length}` : "";
}

function gvShowPage(i) {
  if (!gvPages.length) return;
  gvIdx = ((i % gvPages.length) + gvPages.length) % gvPages.length;
  const pg = gvPages[gvIdx];
  gvStep = 0;
  const img = document.getElementById("gvImg");
  const load = document.getElementById("gvLoad");
  const label = document.getElementById("gvLabel");
  if (label) label.textContent = pg.label || "";
  gvSyncPager();
  if (load) { load.style.display = ""; load.textContent = "원본 도면 불러오는 중…"; }
  if (img) {
    img.style.visibility = "hidden";
    img.alt = `${galleyOrigTitle(gvCode)} ${pg.label || ""} 원본 도면`;
    img.setAttribute("data-file", pg.file);
    img.src = "galley_orig/" + pg.file;
  }
  const zv = document.getElementById("gvZoomReset");
  if (zv) zv.textContent = "100%";
  const outBtn = document.getElementById("gvZoomOut");
  const inBtn = document.getElementById("gvZoomIn");
  if (outBtn) outBtn.disabled = true;
  if (inBtn) inBtn.disabled = false;
}

function gvOnImgLoad() {
  const img = document.getElementById("gvImg");
  const load = document.getElementById("gvLoad");
  if (!img || !gvPages.length) return;
  const cur = gvPages[gvIdx];
  if (!cur || img.getAttribute("data-file") !== cur.file) return;
  if (load) load.style.display = "none";
  img.style.visibility = "visible";
  gvComputeFit();
  gvStep = 0;
  gvApplyZoom(false);
}

function gvOnImgError() {
  const img = document.getElementById("gvImg");
  const load = document.getElementById("gvLoad");
  if (!img || !gvPages.length) return;
  const cur = gvPages[gvIdx];
  if (!cur || img.getAttribute("data-file") !== cur.file) return;
  if (load) { load.style.display = ""; load.textContent = "원본 도면을 불러오지 못했어요. 잠시 후 다시 눌러 주세요."; }
}

function gvStepZoom(dir) {
  gvStep = Math.max(0, Math.min(GV_STEPS.length - 1, gvStep + dir));
  gvApplyZoom(true);
}

function openGalleyOrig(code) {
  const pages = galleyOrigPages(code);
  const modal = document.getElementById("galOrigModal");
  if (!pages.length || !modal) return;
  gvCode = code;
  gvPages = pages;
  const title = document.getElementById("gvTitle");
  if (title) title.textContent = galleyOrigTitle(code);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("gv-lock");
  updateScrollNav();
  pushModalHistory("galOrigModal");
  gvShowPage(0);
}

function closeGalleyOrig(fromPopstate) {
  const modal = document.getElementById("galOrigModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("gv-lock");
  updateScrollNav();
  // 2026-12-30: 닫은 뒤에도 마지막 도면 이미지가 남아 다음 탭 클릭을 가로채지 않도록 숨긴다
  const img = document.getElementById("gvImg");
  if (img) img.style.visibility = "hidden";
  gvCode = "";
  gvPages = [];
  gvIdx = 0;
  gvStep = 0;
  if (fromPopstate !== true) backModalHistory("galOrigModal");
}

document.getElementById("gvClose")?.addEventListener("click", () => closeGalleyOrig(false));
document.getElementById("gvBottomBack")?.addEventListener("click", () => closeGalleyOrig(false));
document.getElementById("gvTopBack")?.addEventListener("click", () => closeGalleyOrig(false));
document.getElementById("galOrigModal")?.addEventListener("click", ev => { if (ev.target === ev.currentTarget) closeGalleyOrig(false); });
document.getElementById("gvZoomOut")?.addEventListener("click", () => gvStepZoom(-1));
document.getElementById("gvZoomIn")?.addEventListener("click", () => gvStepZoom(1));
document.getElementById("gvZoomReset")?.addEventListener("click", () => { gvStep = 0; gvApplyZoom(true); });
document.getElementById("gvPrev")?.addEventListener("click", () => gvShowPage(gvIdx - 1));
document.getElementById("gvNext")?.addEventListener("click", () => gvShowPage(gvIdx + 1));
document.getElementById("gvImg")?.addEventListener("load", gvOnImgLoad);
document.getElementById("gvImg")?.addEventListener("error", gvOnImgError);
document.addEventListener("keydown", ev => { if (ev.key === "Escape") closeGalleyOrig(false); });
window.addEventListener("resize", () => {
  const modal = document.getElementById("galOrigModal");
  if (!modal || !modal.classList.contains("open") || !gvPages.length) return;
  gvComputeFit();
  gvApplyZoom(false);
});

/* ================= 탭 점프 뒤로가기(history) 헬퍼 =================
   · 카드의 📐 도면/📐 기종 점프, 편명 점프, #regModal의 📐 기종·갤리에서 보기처럼
     다른 화면으로 건너뛴 경우 history에 상태를 하나 쌓아 두어, 안드로이드 뒤로가기(popstate)로
     앱이 꺼지지 않고 보던 탭·스크롤 위치로 돌아오게 한다.
   · 점프로 들어온 화면에는 하단 고정 48px '← 보던 화면으로' 버튼을 보여 준다.
   · 탭을 직접 누르면 점프 복귀 상태를 깔끔히 해제하고 쌓아 둔 히스토리도 한 칸 되돌린다. */
const KE_JUMP_STORE_KEY = "ke_tab_jump_stack";
let tabJumpStack = [];
let tabJumpPendingBack = 0;
let tabJumpBusy = false;

function keLoadJumpStack() {
  try {
    const raw = sessionStorage.getItem(KE_JUMP_STORE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    tabJumpStack = Array.isArray(arr) ? arr.filter(o => o && typeof o === "object" && o.prevTab) : [];
  } catch (e) { tabJumpStack = []; }
}
function keSaveJumpStack() {
  try {
    if (tabJumpStack.length) sessionStorage.setItem(KE_JUMP_STORE_KEY, JSON.stringify(tabJumpStack));
    else sessionStorage.removeItem(KE_JUMP_STORE_KEY);
  } catch (e) {}
}
function keCurrentScrollY() {
  try { return Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0)); } catch (e) { return 0; }
}
function keScrollPageTo(y) {
  const top = Math.max(0, Math.round(Number(y) || 0));
  try { window.scrollTo(0, top); } catch (e) {}
}
function keBeginTabJump(targetTab, opts) {
  opts = opts || {};
  const snap = {
    prevTab: activeTab,
    prevScrollY: keCurrentScrollY(),
    q: (elQ && typeof elQ.value === "string") ? elQ.value : "",
    selectedKind: selectedKind,
    selectedRegion: selectedRegion,
    arrOnly1h: !!arrOnly1h,
    delayedOnly: !!delayedOnly,
    tightOnly: !!tightOnly,
    targetTab: targetTab,
    ts: Date.now()
  };
  if (opts.replace) {
    try { window.history.replaceState({ keJumpBack: true, targetTab: targetTab }, ""); } catch (e) {}
  } else {
    try { window.history.pushState({ keJumpBack: true, targetTab: targetTab }, ""); } catch (e) {}
  }
  tabJumpStack.push(snap);
  keSaveJumpStack();
  return snap;
}
function updateJumpBackBar() {
  const bar = document.getElementById("jumpBackBar");
  if (!bar) return;
  const top = tabJumpStack.length ? tabJumpStack[tabJumpStack.length - 1] : null;
  const show = !!(top && top.targetTab === activeTab);
  bar.style.display = show ? "" : "none";
  try { bar.setAttribute("aria-hidden", show ? "false" : "true"); } catch (e) {}
  try { if (document.body && document.body.classList) document.body.classList.toggle("jump-bar-show", show); } catch (e2) {}
  updateJumpTopBackBar(show, top);
}
function keTabLabel(tab) {
  const labels = { arr: "도착", dep: "출발", cafe: "식당", hagi: "하기", move: "이동·위치", route: "노선", watch: "알림·별", fav: "알림·별", checklist: "체크", ac: "기종·갤리", sched: "스케쥴" };
  return labels[tab] || "이전 화면";
}
function updateJumpTopBackBar(show, top) {
  const topBar = document.getElementById("jumpBackTopBar");
  /* 스케쥴 탭에서 편명을 눌러 도착/출발 탭으로 점프한 경우: 상단·하단 바를 '← 스케쥴로 돌아가기'로 표시 */
  const toSched = !!(show && top && top.prevTab === "sched");
  if (topBar) {
    topBar.style.display = show ? "" : "none";
    try { topBar.setAttribute("aria-hidden", show ? "false" : "true"); } catch (e1) {}
  }
  const botBtn = document.getElementById("jumpBackBtn");
  if (botBtn) {
    const botTxt = toSched ? "← 스케쥴로 돌아가기" : "← 보던 화면으로";
    try { botBtn.textContent = botTxt; } catch (e0) {}
  }
  if (show && top) {
    const backLabel = keTabLabel(top.prevTab);
    const prefixEl = document.getElementById("jumpBackTopPrefix");
    const tabNameEl = document.getElementById("jumpBackTopTabName");
    if (prefixEl) {
      try { prefixEl.textContent = toSched ? "← 스케쥴로 돌아가기" : "← 보던 화면으로 · "; } catch (e2) {}
    }
    if (tabNameEl) {
      try { tabNameEl.textContent = backLabel; } catch (e5) {}
      if (toSched) { try { tabNameEl.style.display = "none"; } catch (e6) {} }
      else { try { tabNameEl.style.display = ""; } catch (e7) {} }
    }
    const topBtn = document.getElementById("jumpBackTopBtn");
    if (topBtn) { try { topBtn.setAttribute("aria-label", toSched ? "← 스케쥴로 돌아가기" : ("← 보던 화면으로 · " + backLabel)); } catch (e3) {} }
  }
  try { if (document.body && document.body.classList) document.body.classList.toggle("jump-topbar-show", show); } catch (e4) {}
}
function keRestoreJumpState(snap) {
  if (!snap) return;
  if (elQ && typeof snap.q === "string") elQ.value = snap.q;
  if (typeof snap.selectedKind === "string") selectedKind = snap.selectedKind;
  if (typeof snap.selectedRegion === "string") selectedRegion = snap.selectedRegion;
  arrOnly1h = false;
  delayedOnly = !!snap.delayedOnly;
  tightOnly = false;   /* 2027-01-02: 제거된 모아보기 상태는 예전 스냅샷이어도 되살리지 않는다(필터 잠김 방지) */
  try { syncFilterUI(); } catch (e) {}
  try { syncArr1hUI(); } catch (e1) {}
  try { syncSortUI(); } catch (e2) {}
  try { updateClear(); } catch (e3) {}
  tabJumpBusy = true;
  try { switchTab(snap.prevTab || "arr"); } finally { tabJumpBusy = false; }
  keScrollPageTo(snap.prevScrollY || 0);
  updateJumpBackBar();
}
function keRestoreLatestTabJump() {
  if (!tabJumpStack.length) return false;
  const snap = tabJumpStack.pop();
  keSaveJumpStack();
  keRestoreJumpState(snap);
  return true;
}
function keClearTabJumpHistory() {
  if (!tabJumpStack.length) { updateJumpBackBar(); return; }
  tabJumpStack = [];
  keSaveJumpStack();
  updateJumpBackBar();
  let st = null;
  try { st = window.history.state; } catch (e) { st = null; }
  if (st && st.keJumpBack) { // 점프 엔트리에 머물러 있으면 한 칸 되돌려 빈 스텝을 남기지 않는다
    tabJumpPendingBack++;
    try { window.history.back(); } catch (e2) { tabJumpPendingBack = Math.max(0, tabJumpPendingBack - 1); }
  }
}
function keClickJumpBack() {
  if (!tabJumpStack.length) { updateJumpBackBar(); return; }
  let st = null;
  try { st = window.history.state; } catch (e) { st = null; }
  if (st && st.keJumpBack) { try { window.history.back(); return; } catch (e2) {} }
  keRestoreLatestTabJump(); // 히스토리 상태가 없으면(리로드 등) 직접 복원
}

/* ================= 모달 뒤로가기(history) 헬퍼 ================= */
/* 전체화면 모달(팝업)이 열려 있는 동안 history에 상태를 하나 쌓아 둔다.
   · 안드로이드 뒤로가기(popstate): 열려 있는 모달만 닫는다(앱 화면은 그대로).
   · 닫기 ✕·배경 클릭·Escape로 직접 닫을 때: 쌓아 둔 히스토리 엔트리를 history.back()으로 되돌려
     다음 뒤로가기가 빈 스텝을 밟지 않게 한다. */
const MODAL_IDS = ["clRawModal", "galOrigModal", "chgModal", "issueModal", "regModal", "fidChgModal", "schedWorkModal"];
const modalHistoryStack = [];
let modalHistoryPendingBack = 0;

function modalIsOpen(id) {
  const el = document.getElementById(id);
  return !!(el && el.classList.contains("open"));
}

function pushModalHistory(id) {
  if (!id) return;
  const top = modalHistoryStack[modalHistoryStack.length - 1];
  if (top === id && modalIsOpen(id)) return; // 같은 모달이 이미 스택 맨 위 — 중복 push 금지
  try {
    window.history.pushState({ pickleModal: id }, "");
    modalHistoryStack.push(id);
  } catch (_) {}
}

function backModalHistory(id) {
  const at = modalHistoryStack.lastIndexOf(id);
  if (at < 0) return;
  modalHistoryStack.splice(at, 1);
  modalHistoryPendingBack++;
  try {
    window.history.back();
  } catch (_) {
    modalHistoryPendingBack = Math.max(0, modalHistoryPendingBack - 1);
  }
}

window.addEventListener("popstate", () => {
  if (modalHistoryPendingBack > 0) { // 직접 닫기로 인한 history.back()의 popstate
    modalHistoryPendingBack--;
    return;
  }
  if (tabJumpPendingBack > 0) { // 탭 직접 이동으로 점프 복귀 상태를 정리한 history.back()의 popstate
    tabJumpPendingBack--;
    return;
  }
  // 열려 있는 모달 중 가장 최근에 쌓인 것 하나만 닫는다(fromPopstate = true → history.back() 재호출 방지)
  let openId = null;
  for (let i = modalHistoryStack.length - 1; i >= 0; i--) {
    if (modalIsOpen(modalHistoryStack[i])) { openId = modalHistoryStack[i]; break; }
  }
  if (!openId) {
    for (let i = MODAL_IDS.length - 1; i >= 0; i--) {
      if (modalIsOpen(MODAL_IDS[i])) { openId = MODAL_IDS[i]; break; }
    }
  }
  if (openId) {
    const at = modalHistoryStack.lastIndexOf(openId);
    if (at >= 0) modalHistoryStack.splice(at, 1);
    if (openId === "clRawModal") closeClRaw(true);
    else if (openId === "galOrigModal") closeGalleyOrig(true);
    else if (openId === "chgModal") closeChgModal(true);
    else if (openId === "issueModal") closeIssueModal(true);
    else if (openId === "regModal") closeRegModal(true);
    else if (openId === "fidChgModal") closeFidChgModal(true);
    else if (openId === "schedWorkModal") schedWorkCloseEdit(true);
    return;
  }
  // 모달이 닫혀 있으면 탭 점프(도면·기종·편명) 복귀 — 앱이 꺼지지 않고 보던 탭·스크롤로 돌아간다
  if (tabJumpStack.length) keRestoreLatestTabJump();
});
/* 점프 복귀 바 버튼 · 저장된 점프 스택 로드(자동 갱신 리로드 뒤에도 복귀 유지) */
document.getElementById("jumpBackBtn")?.addEventListener("click", () => keClickJumpBack());
document.getElementById("jumpBackTopBtn")?.addEventListener("click", () => keClickJumpBack());
keLoadJumpStack();
if (tabJumpStack.length) {
  const topJump = tabJumpStack[tabJumpStack.length - 1];
  if (!topJump || topJump.targetTab !== activeTab) { tabJumpStack = []; keSaveJumpStack(); }
}
updateJumpBackBar();
(function(){
  const body = document.getElementById("gvBody");
  if (!body) return;
  let drag = null;
  body.addEventListener("pointerdown", ev => {
    if (ev.pointerType && ev.pointerType !== "mouse") return;
    if (ev.button !== undefined && ev.button !== 0) return;
    drag = { x: ev.clientX || 0, y: ev.clientY || 0, l: body.scrollLeft || 0, t: body.scrollTop || 0 };
    body.classList.add("dragging");
    if (ev.preventDefault) ev.preventDefault();
  });
  body.addEventListener("pointermove", ev => {
    if (!drag) return;
    body.scrollLeft = drag.l - ((ev.clientX || 0) - drag.x);
    body.scrollTop = drag.t - ((ev.clientY || 0) - drag.y);
  });
  const endDrag = () => { drag = null; body.classList.remove("dragging"); };
  body.addEventListener("pointerup", endDrag);
  body.addEventListener("pointercancel", endDrag);
  body.addEventListener("pointerleave", endDrag);
})();


/* 식단 기준 날짜(YYYY-MM-DD, KST) — 매일 02:00 식당 자동 갱신이 새 메뉴와 함께 이 두 값을 갱신한다. */
const cafeData = { today: "2026-12-30", tomorrow: "2026-12-31" };
(function(){
  // 블록 순서: 0 = #cafeDayToday(cafeData.today), 1 = #cafeDayTomorrow(cafeData.tomorrow)
  // '오늘'은 위치(idx 0)가 아니라 실제 KST 날짜로 고른다 — 새벽 갱신 전이라 날짜가 밀려도 오늘 메뉴가 기본.
  let cafeIdx = 0;
  let cafeDayStamp = ""; // 마지막으로 기준 날짜를 맞춘 KST YYYY-MM-DD (자정 경과 감지)
  const CAFE_WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];
  function cafeIsoOf(idx) { return idx === 1 ? cafeData.tomorrow : cafeData.today; }
  function cafeKstTodayMs() {
    // 실행 기기 시간대와 무관하게 KST(UTC+9) 기준 오늘 날짜를 계산
    const t = new Date(Date.now() + 9 * 3600 * 1000);
    return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
  }
  function cafeKstTodayIso() {
    const t = new Date(Date.now() + 9 * 3600 * 1000);
    const p2 = n => String(n).padStart(2, "0");
    return `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}-${p2(t.getUTCDate())}`;
  }
  function cafeDayInfo(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    const ms = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const dt = new Date(ms);
    return { ms: ms, md: `${Number(m[2])}월 ${Number(m[3])}일`, text: `${Number(m[2])}월 ${Number(m[3])}일(${CAFE_WEEKDAY[dt.getUTCDay()]})` };
  }
  function cafeRelWord(iso) {
    const info = cafeDayInfo(iso);
    if (!info) return "";
    const diff = Math.round((info.ms - cafeKstTodayMs()) / 86400000);
    if (diff === 0) return "오늘";
    if (diff === 1) return "내일";
    if (diff === -1) return "어제";
    return "";
  }
  /* 오늘(KST) 날짜의 블록을 고른다.
     · 오늘 날짜가 cafeData에 있으면(어느 칸이든) 그 블록을 무조건 선택.
     · 오늘 날짜가 아직 없으면(새벽 갱신 전 등) 가장 가까운 미래 날짜, 미래도 없으면 가장 최신 날짜로 안전 fallback. */
  function cafeResolveTodayIdx() {
    const todayMs = cafeKstTodayMs();
    const cands = [0, 1].map(idx => {
      const info = cafeDayInfo(cafeIsoOf(idx));
      return info ? { idx: idx, ms: info.ms } : null;
    }).filter(Boolean);
    const exact = cands.find(c => c.ms === todayMs);
    if (exact) return exact.idx;
    const future = cands.filter(c => c.ms > todayMs).sort((a, b) => a.ms - b.ms);
    if (future.length) return future[0].idx;
    const past = cands.filter(c => c.ms < todayMs).sort((a, b) => b.ms - a.ms);
    if (past.length) return past[0].idx;
    return 0;
  }
  /* 날짜가 바뀌면(자정 경과) 오늘 기준으로 초기화. force=true는 새 세션(페이지 로드)용. */
  function cafeSyncToToday(force) {
    const cur = cafeKstTodayIso();
    if (force || cur !== cafeDayStamp) {
      cafeDayStamp = cur;
      cafeIdx = cafeResolveTodayIdx();
      return true;
    }
    return false;
  }
  function cafeHasToday() {
    const todayMs = cafeKstTodayMs();
    return [0, 1].some(idx => { const info = cafeDayInfo(cafeIsoOf(idx)); return !!(info && info.ms === todayMs); });
  }
  function cafeTitleText(idx) {
    const info = cafeDayInfo(cafeIsoOf(idx));
    if (!info) return idx === 0 ? "오늘" : "내일";
    const rel = cafeRelWord(cafeIsoOf(idx));
    if (rel === "오늘") return `오늘 · ${info.text}`;    // 실제 오늘 날짜
    if (rel === "내일") return `내일 · ${info.text}`;    // 실제 내일 날짜
    if (rel) return `${rel} 식단 · ${info.text}`;        // 02:00 갱신 전 등 날짜가 어긋날 때 정직하게 표기
    return `${info.text} 식단`;
  }
  function cafeSubText(idx) {
    const iso = cafeIsoOf(idx);
    const other = idx === 0 ? 1 : 0;
    const oIso = cafeIsoOf(other);
    const oInfo = cafeDayInfo(oIso);
    const oRel = cafeRelWord(oIso);
    const oName = oRel ? `${oRel}(${oInfo ? oInfo.md : oIso})` : (oInfo ? oInfo.text : "다른 날짜");
    const otherHint = `${other > idx ? "오른쪽 ▶" : "왼쪽 ◀"} 누르면 ${oName} 식단`;
    if (!cafeHasToday()) {
      // 오늘 날짜가 cafeData에 아직 없음(새벽 갱신 전 등) → fallback 중임을 날짜와 함께 안내
      const tInfo = cafeDayInfo(cafeKstTodayIso());
      return `오늘(${tInfo ? tInfo.md : cafeKstTodayIso()}) 식단은 아직 없어요 · ${otherHint}`;
    }
    return otherHint;
  }
  function cafeCardDateText(idx) {
    const iso = cafeIsoOf(idx);
    const info = cafeDayInfo(iso);
    if (!info) return "";
    const rel = cafeRelWord(iso);
    return rel ? `${rel} · ${info.md}` : info.md;
  }
  function applyCafeCardDates() {
    const tEl = document.getElementById("cafeDayToday");
    const mEl = document.getElementById("cafeDayTomorrow");
    if (tEl) tEl.querySelectorAll(".live-time").forEach(el => { el.textContent = cafeCardDateText(0); });
    if (mEl) mEl.querySelectorAll(".live-time").forEach(el => { el.textContent = cafeCardDateText(1); });
  }
  /* ==== data/cafe.json 동적 렌더링 (GitHub Pages: 매일 자동 갱신) ====
     sync_github.py가 icn-cafeteria.web.app 공개 JSON에서 4곳 오늘·내일 식단을 뽑아 data/cafe.json으로 쓴다.
     여기서는 그 구조를 기존 스냅샷과 같은 카드 모양(빨간 번호 배지 267·247·110·126)으로 그린다.
     data/cafe.json을 못 받거나 깨져 있으면 index.html의 내장 스냅샷과 cafeData 날짜를 그대로 둔다. */
  const CAFE_UI = {
    "cj-02": { name: "T2 AS 동편", num: "267번", provider: "씨제이", border: "rgba(251,191,36,0.35)", bg: "rgba(251,191,36,0.16)", fg: "#FDE68A", bd: "rgba(251,191,36,0.4)" },
    "dw-02": { name: "T2 AS 서편", num: "247번", provider: "동원", border: "rgba(96,165,250,0.35)", bg: "rgba(96,165,250,0.16)", fg: "#BFDBFE", bd: "rgba(96,165,250,0.4)" },
    "am-03": { name: "T1 탑승동 동편", num: "110번", provider: "아모제", border: "rgba(167,139,250,0.35)", bg: "rgba(167,139,250,0.16)", fg: "#C4B5FD", bd: "rgba(167,139,250,0.4)" },
    "cj-03": { name: "탑승동서편점", num: "126번", provider: "씨제이", border: "rgba(52,211,153,0.35)", bg: "rgba(52,211,153,0.16)", fg: "#6EE7B7", bd: "rgba(52,211,153,0.4)" }
  };
  const CAFE_ORDER = ["cj-02", "dw-02", "am-03", "cj-03"];
  const CAFE_MEAL_COLOR = { "조식": "#93C5FD", "중식": "#86EFAC", "석식": "#FDE68A", "야식": "#C4B5FD" };
  function cafeEsc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function cafeCardHeadHtml(ui, meta, idx) {
    const name = cafeEsc(meta.name || ui.name);
    const num = cafeEsc(meta.num || ui.num);
    const prov = cafeEsc(meta.provider || ui.provider);
    return `<div class="live-head" style="margin-bottom:8px">` +
      `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">` +
      `<span style="font-size:15px;font-weight:800;color:#F8FAFC">${name}</span>` +
      `<span class="cafe-num-badge" style="background:#DC2626;color:#FFFFFF;font-size:11.5px;font-weight:800;padding:2px 7px;border-radius:999px;letter-spacing:-0.01em">${num}</span>` +
      `<span class="badge" style="background:${ui.bg};color:${ui.fg};border-color:${ui.bd}">${prov}</span>` +
      `</div>` +
      `<span class="live-time" style="color:var(--quiet);font-size:11px">${cafeEsc(cafeCardDateText(idx))}</span>` +
      `</div>`;
  }
  function cafeMealsHtml(meals) {
    let html = `<div style="display:grid;gap:8px;font-size:13px;line-height:1.5;color:#E2E8F0">`;
    (meals || []).forEach(m => {
      if (!m || typeof m !== "object") return;
      const corners = (Array.isArray(m.corners) ? m.corners : [])
        .filter(c => c && Array.isArray(c.items) && c.items.length);
      if (!corners.length) return;
      const time = cafeEsc(m.time || "");
      const hours = m.hours ? " · " + cafeEsc(m.hours) : "";
      const color = CAFE_MEAL_COLOR[m.time] || "#93C5FD";
      let body = "";
      if (corners.length <= 1) {
        body = `<div>${corners[0].items.map(cafeEsc).join(" · ")}</div>`;
      } else {
        body = corners.map(c => `<div><strong>${cafeEsc(c.name || m.time)}</strong> ${c.items.map(cafeEsc).join(" · ")}</div>`).join("");
      }
      html += `<div style="padding:8px 10px;border-radius:8px;background:rgba(15,23,42,0.55)">` +
        `<div style="font-size:11.5px;font-weight:800;color:${color};margin-bottom:2px">${time}${hours}</div>` +
        body + `</div>`;
    });
    html += `</div>`;
    return html;
  }
  function cafeDayHtml(payload, iso, idx) {
    const cafes = (payload && payload.cafes && typeof payload.cafes === "object") ? payload.cafes : {};
    const word = idx === 1 ? "내일" : "오늘";
    let anyFilled = false;
    let cards = [];
    CAFE_ORDER.forEach(cid => {
      const ui = CAFE_UI[cid];
      const meta = (cafes[cid] && typeof cafes[cid] === "object") ? cafes[cid] : {};
      const days = (meta.days && typeof meta.days === "object") ? meta.days : {};
      const meals = Array.isArray(days[iso]) ? days[iso] : [];
      const mt = cards.length ? 10 : 0;
      if (meals.length) {
        anyFilled = true;
        cards.push(`<div class="live-block" style="margin-top:${mt}px;border-color:${ui.border}">` +
          cafeCardHeadHtml(ui, meta, idx) + cafeMealsHtml(meals) + `</div>`);
      } else {
        cards.push(`<div class="live-block" style="margin-top:${mt}px;border-color:${ui.border}">` +
          cafeCardHeadHtml(ui, meta, idx) +
          `<div style="padding:10px;border-radius:8px;background:rgba(15,23,42,0.55);font-size:12.5px;color:#94A3B8">${word} 식단이 아직 올라오지 않았어요.</div></div>`);
      }
    });
    if (!anyFilled) {
      const isoInfo = cafeDayInfo(iso);
      return `<div class="live-block" style="margin-top:0;border-color:rgba(148,163,184,0.3)">` +
        `<div style="padding:14px 12px;text-align:center;font-size:13px;color:#94A3B8">${word} 식단이 아직 올라오지 않았어요.${isoInfo ? ` <span style="opacity:.8">(${cafeEsc(isoInfo.text)})</span>` : ""}</div></div>`;
    }
    return cards.join("");
  }
  function cafeApplyPayload(payload, force) {
    try {
      if (!payload || typeof payload !== "object" || !payload.cafes || typeof payload.cafes !== "object") return false;
      const isoRe = /^\d{4}-\d{2}-\d{2}$/;
      if (!isoRe.test(payload.today || "") || !isoRe.test(payload.tomorrow || "")) return false;
      const tEl = document.getElementById("cafeDayToday");
      const mEl = document.getElementById("cafeDayTomorrow");
      if (!tEl || !mEl) return false;
      cafeData.today = payload.today;
      cafeData.tomorrow = payload.tomorrow;
      tEl.innerHTML = cafeDayHtml(payload, payload.today, 0);
      mEl.innerHTML = cafeDayHtml(payload, payload.tomorrow, 1);
      const note = document.getElementById("cafeSyncNote");
      if (note) note.textContent = payload.updated_at ? `식단 자동 반영 · ${payload.updated_at}` : "식단 자동 반영";
      if (force) cafeDayStamp = "";
      cafeSyncToToday(!!force);
      renderCafeDay();
      return true;
    } catch (e) { return false; }
  }
  window.__cafeApplyPayloadText = function(text, force) {
    try { return cafeApplyPayload(JSON.parse(text), force); } catch (e) { return false; }
  };
  function renderCafeDay() {
    const tEl = document.getElementById("cafeDayToday");
    const mEl = document.getElementById("cafeDayTomorrow");
    const titleEl = document.getElementById("cafeDayTitle");
    const prevBtn = document.getElementById("cafePrevBtn");
    const nextBtn = document.getElementById("cafeNextBtn");
    if (!tEl || !mEl || !titleEl) return;
    tEl.style.display = cafeIdx === 0 ? "" : "none";
    mEl.style.display = cafeIdx === 1 ? "" : "none";
    const titleTxt = cafeTitleText(cafeIdx);
    const isToday = cafeRelWord(cafeIsoOf(cafeIdx)) === "오늘";
    const titleColor = isToday ? "#F8FAFC" : "#FDE68A";
    titleEl.innerHTML = `<div style="font-size:14.5px;font-weight:900;color:${titleColor}">${titleTxt}</div><div style="font-size:11px;color:#94A3B8">${cafeSubText(cafeIdx)}</div>`;
    applyCafeCardDates();
    if (prevBtn) prevBtn.style.opacity = cafeIdx === 0 ? "0.35" : "1";
    if (nextBtn) nextBtn.style.opacity = cafeIdx === 1 ? "0.35" : "1";
  }
  /* 식당 탭이 열릴 때: 날짜가 바뀌었으면(자정 경과) 오늘 기준으로 초기화 후 다시 그림.
     같은 세션에서 사용자가 ◀/▶로 고른 다른 날짜는 날짜가 바뀌기 전까지 유지한다. */
  function cafeOnTabOpen() {
    cafeSyncToToday(false);
    renderCafeDay();
  }
  document.getElementById("cafePrevBtn")?.addEventListener("click", () => { if (cafeIdx > 0) { cafeIdx = 0; renderCafeDay(); } });
  document.getElementById("cafeNextBtn")?.addEventListener("click", () => { if (cafeIdx < 1) { cafeIdx = 1; renderCafeDay(); } });
  window.__cafeOnTabOpen = cafeOnTabOpen;
  // 자정 경과 감지: 30초마다 + 앱으로 돌아올 때(visibilitychange) 날짜가 바뀌었으면 오늘 기준으로 되돌린다.
  function cafeCheckDayRollover() {
    if (cafeSyncToToday(false)) renderCafeDay();
  }
  setInterval(cafeCheckDayRollover, 30000);
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("visibilitychange", () => {
      if (!document.visibilityState || document.visibilityState === "visible") cafeCheckDayRollover();
    });
  }
  /* data/cafe.json(부트스트랩에서 window.__KE_BOOT_TEXTS.cafe로 전달)이 있으면 스냅샷 대신 동적 렌더링, 없으면 내장 스냅샷 유지 */
  try {
    if (window.__KE_BOOT_TEXTS && typeof window.__KE_BOOT_TEXTS.cafe === "string") {
      window.__cafeApplyPayloadText(window.__KE_BOOT_TEXTS.cafe, true);
    }
  } catch (e) {}
  cafeSyncToToday(true); // 새 세션(페이지 로드) → 오늘(KST) 날짜 기본 선택
  renderCafeDay();
})();
(function(){
  const el = document.getElementById("liveClockBox");
  if (!el) return;
  const DAYS = ["일", "월", "화", "수", "목", "금", "토"];
  function tick() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const m = {};
    for (const p of parts) m[p.type] = p.value;
    const h = m.hour === "24" ? "00" : m.hour;
    const w = (m.weekday || "").replace(/[^일월화수목금토]/g, "");
    el.textContent = `${m.year}년 ${m.month}월 ${m.day}일 (${w}) ${h}:${m.minute}:${m.second}`;
    if (m.second === "00") { try { syncDepUrgentClasses(); } catch (e2) {} try { refreshRegTlNowMarker(); } catch (e3) {} }
    try { arrBlinkTick(); } catch (e4) {} /* 2026-12-31: 도착 3분 빤짝 만료 자동 정지 */
  }
  tick();
  setInterval(tick, 1000);
})();

// ==== ARR-LIVE-BLOCK-START ====
// 1분 실시간 도착 상태 — 화면이 보일 때만 60초마다 GET api/arr-live(서버 캐시 55초)를
// 조용히 불러, 메모리 안의 liveData.flights[fid](도착편 d==="A")의
// r(상태) · e(예상시각) · g(탑승구) · c(수취대) · x(출구)만 in-place 패치한다.
// localStorage 에는 쓰지 않고, 값이 실제로 바뀐 편이 있을 때만 화면을 다시 그린다.
const ARR_LIVE_POLL_MS = 60000;
const ARR_LIVE_MIN_GAP_MS = 55000;
const ARR_LIVE_FIELDS = ["r", "e", "g", "c", "x"];
let arrLiveLastTry = 0;
let arrLiveBusy = false;
let arrLiveStopped = false;
let arrLiveIntervalId = null;
let arrLiveTimeoutId = null;

function stopArrLivePolling() {
  arrLiveStopped = true;
  if (arrLiveIntervalId != null) { clearInterval(arrLiveIntervalId); arrLiveIntervalId = null; }
  if (arrLiveTimeoutId != null) { clearTimeout(arrLiveTimeoutId); arrLiveTimeoutId = null; }
}

function arrLiveStampNow(hhmmss) {
  const el = document.getElementById("arrLiveStamp");
  if (!el) return;
  let t = String(hhmmss || "").trim();
  if (!/^\d{2}:\d{2}:\d{2}$/.test(t)) {
    const kst = new Date(Date.now() + 9 * 3600 * 1000);
    const p2 = n => String(n).padStart(2, "0");
    t = `${p2(kst.getUTCHours())}:${p2(kst.getUTCMinutes())}:${p2(kst.getUTCSeconds())}`;
  }
  el.textContent = `1분 실시간 ${t}`;
  el.hidden = false;
}

function applyArrLivePatch(d) {
  if (!liveData || !liveData.flights || !d || !d.items || typeof d.items !== "object") return 0;
  let changedFlights = 0;
  for (const rawFid of Object.keys(d.items)) {
    const patch = d.items[rawFid];
    if (!patch || typeof patch !== "object") continue;
    const it = liveData.flights[normFid(rawFid)];
    if (!it || it.d !== "A") continue; // 도착편만 — 출발편·연결편 정보는 건드리지 않는다
    let changed = false;
    for (const f of ARR_LIVE_FIELDS) {
      if (!Object.prototype.hasOwnProperty.call(patch, f)) continue;
      const nv = patch[f] == null ? "" : String(patch[f]).trim();
      const ov = it[f] == null ? "" : String(it[f]).trim();
      if (nv === ov) continue;
      it[f] = nv; // prev · next · wx · reg · st · t 등 다른 필드는 그대로 둔다
      changed = true;
    }
    if (changed) changedFlights++;
  }
  return changedFlights;
}

function refreshOpenViewAfterLivePatch() {
  try { updateLiveBar(); } catch (e) {}
  try { updateCounts(); } catch (e) {}
  try { if (modalIsOpen("issueModal")) renderIssueList(); } catch (e) {}
  if (editingNoteId) return; // 메모 입력 중에는 입력 칸을 지우지 않도록 다시 그리지 않는다
  try {
    if (activeTab === "arr" || activeTab === "dep" || activeTab === "memo") render();
    else if (activeTab === "hagi") renderHagiTab();
    else if (activeTab === "move") renderMoveTab();
    else if (activeTab === "route") renderRouteTab();
    else if (activeTab === "ac") renderAc();
    else if (activeTab === "checklist") renderChecklistTab();
    else if (activeTab === "sched") { renderSchedTab(); renderWatchTab(); }
  } catch (e) {}
}

async function pollArrLive() {
  if (window.__KE_STANDALONE) { stopArrLivePolling(); return; }
  if (arrLiveStopped) return;
  if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") return;
  if (arrLiveBusy) return;
  const nowMs = Date.now();
  if (arrLiveLastTry && (nowMs - arrLiveLastTry) < ARR_LIVE_MIN_GAP_MS) return;
  arrLiveLastTry = nowMs;
  arrLiveBusy = true;
  try {
    const resp = await fetch("api/arr-live", { cache: "no-store" });
    if (!resp || !resp.ok) return;
    let d = null;
    try { d = await resp.json(); } catch (e) { return; }
    if (!d || typeof d !== "object") return;
    if (d.unavailable === true) {
      // 이 백엔드에는 인증키가 없다(보기 전용·함께 쓰기 등) — 조용히 기존 liveData만 보여 주고
      // 이 페이지 세션에서는 60초 폴링을 즉시 멈춘다.
      stopArrLivePolling();
      return;
    }
    if (d.ok !== true) return; // ok:false 는 조용히 무시
    if (d.stale === true) return; // stale 도 조용히 무시 — 기존 liveData 그대로
    const changed = applyArrLivePatch(d);
    if (changed > 0) {
      refreshOpenViewAfterLivePatch();
      arrLiveStampNow(d.checked_at);
    }
  } catch (e) {
    // 네트워크 오류 등도 조용히 무시 (오류 팝업·경고 금지)
  } finally {
    arrLiveBusy = false;
  }
}

if (typeof document !== "undefined") {
  arrLiveIntervalId = setInterval(pollArrLive, ARR_LIVE_POLL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!arrLiveStopped && document.visibilityState === "visible") pollArrLive();
  });
  arrLiveTimeoutId = setTimeout(pollArrLive, 1500);
}
// ==== ARR-LIVE-BLOCK-END ====

// ==== ADSB-GROUND-BLOCK-START ====
// adsb.lol 인천공항 반경 12nm 지상 항공기 실시간 GPS(인증키 없음).
// 화면이 보일 때만 60초마다 GET api/adsb-ground(서버 캐시 45초)를 조용히 불러
// 메모리(adsbGroundData)에만 저장한다(localStorage 무쓰기).
// 공식 liveData.flights[fid].r 는 절대 덮어쓰지 않고, 오류·stale·미매칭은 조용히 무시한다.
const ADSB_EST_TITLE = "ADSB.lol 실시간 지상 GPS 추정 (공식 도착 아님)";
const ADSB_EST_IATA_TO_ICAO = {
  KE: "KAL", CZ: "CSN", AM: "AMX", BX: "ABL", RS: "ASV", AI: "AIC", UL: "ALK", HU: "CHH", EY: "ETD",
  OZ: "AAR", "7C": "JJA", TW: "TWB", LJ: "SMA", ZE: "ESR"
};
const ADSB_EST_WINDOW_MIN = 30;
const ADSB_GROUND_POLL_MS = 60000;
const ADSB_GROUND_MIN_GAP_MS = 45000;
let adsbGroundLastTry = 0;
let adsbGroundBusy = false;
let adsbGroundStopped = false;
let adsbGroundIntervalId = null;
let adsbGroundTimeoutId = null;

function stopAdsbGroundPolling() {
  adsbGroundStopped = true;
  if (adsbGroundIntervalId != null) { clearInterval(adsbGroundIntervalId); adsbGroundIntervalId = null; }
  if (adsbGroundTimeoutId != null) { clearTimeout(adsbGroundTimeoutId); adsbGroundTimeoutId = null; }
}

function adsbNormReg(reg) {
  return String(reg || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function adsbCallsignCandidates(fid) {
  const f = normFid(fid);
  const m = f.match(/^([A-Z]{2,3})([0-9]+)([A-Z]*)$/);
  if (!m) return f ? [f] : [];
  const pfx = m[1], num = m[2], suf = m[3];
  const out = [];
  const add = (v) => { if (v && out.indexOf(v) < 0) out.push(v); };
  const icao = ADSB_EST_IATA_TO_ICAO[pfx] || (pfx.length === 3 ? pfx : "");
  if (icao) {
    add(icao + num + suf);
    if (num.length < 3) add(icao + num.padStart(3, "0") + suf);
    if (num.length < 4) add(icao + num.padStart(4, "0") + suf);
  }
  add(pfx + num + suf);
  return out;
}

function adsbMatchGround(it) {
  if (!adsbGroundData || !it) return null;
  const byReg = adsbGroundData.by_reg || {};
  const byCs = adsbGroundData.by_cs || {};
  const rk = adsbNormReg(it.reg);
  if (rk && byReg[rk]) return byReg[rk];
  for (const cs of adsbCallsignCandidates(it.f)) {
    if (byCs[cs]) return byCs[cs];
  }
  return null;
}

function adsbEstEligible(it) {
  if (!it || it._isPrevDay) return false;
  if (it.d !== "A") return false; // 도착편만 — 출발편·연결편은 제외
  const st = String(it.r || "");
  if (/도착|결항|회항/.test(st)) return false; // 이미 공식 종료된 편은 표시하지 않는다
  if (/착륙/.test(st)) return true; // 착륙 후 지상 이동/정지가 가장 잘 보이는 구간
  const raw = (it.e && /^\d{4}$/.test(it.e)) ? it.e : (it.s && /^\d{4}$/.test(it.s) ? it.s : "");
  if (!raw) return false;
  const etaMin = Number(raw.slice(0, 2)) * 60 + Number(raw.slice(2));
  const d = diffMinWrap(etaMin, nowKSTMinutes());
  return d >= -ADSB_EST_WINDOW_MIN && d <= ADSB_EST_WINDOW_MIN;
}

function getAdsbEstBadgeHtml(it) {
  try {
    if (!adsbEstEligible(it)) return "";
    const m = adsbMatchGround(it);
    if (!m) return "";
    if (m.state !== "stopped" && m.state !== "taxi") return ""; // air(공중)는 숨김
    const ttl = ` title="${ADSB_EST_TITLE}"`;
    if (m.state === "stopped") {
      return `<span class="adsb-est-badge stopped"${ttl}><span class="adsb-est-dot" aria-hidden="true">●</span> 주기장 정지(추정)</span>`;
    }
    const kt = (typeof m.gs === "number" && isFinite(m.gs)) ? Math.max(1, Math.round(m.gs)) + "kt" : "";
    return `<span class="adsb-est-badge taxi"${ttl}><span class="adsb-est-dot" aria-hidden="true">●</span> 지상 이동(추정)${kt ? " · " + esc(kt) : ""}</span>`;
  } catch (e) {
    return "";
  }
}

function adsbGroundSignature(byReg, byCs) {
  try {
    const parts = [];
    const regs = byReg && typeof byReg === "object" ? byReg : {};
    for (const k of Object.keys(regs).sort()) {
      const r = regs[k] || {};
      parts.push("r:" + k + ":" + r.state + ":" + (r.gs == null ? "" : r.gs));
    }
    const css = byCs && typeof byCs === "object" ? byCs : {};
    for (const k of Object.keys(css).sort()) {
      const r = css[k] || {};
      parts.push("c:" + k + ":" + r.state + ":" + (r.gs == null ? "" : r.gs));
    }
    return parts.join("|");
  } catch (e) {
    return "";
  }
}

function refreshOpenViewAfterAdsbGround() {
  if (editingNoteId) return; // 메모 입력 중에는 입력 칸을 지우지 않는다
  try {
    if (activeTab === "sched") { renderSchedTab(); renderWatchTab(); }
    else if (activeTab === "arr" || activeTab === "dep" || activeTab === "memo") render();
    else if (activeTab === "hagi") renderHagiTab();
    else if (activeTab === "move") renderMoveTab();
    else if (activeTab === "route") renderRouteTab();
    else if (activeTab === "ac") renderAc();
    else if (activeTab === "checklist") renderChecklistTab();
  } catch (e) {}
}

async function pollAdsbGround() {
  if (window.__KE_STANDALONE) { stopAdsbGroundPolling(); return; }
  if (adsbGroundStopped) return;
  if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") return;
  if (adsbGroundBusy) return;
  const nowMs = Date.now();
  if (adsbGroundLastTry && (nowMs - adsbGroundLastTry) < ADSB_GROUND_MIN_GAP_MS) return;
  adsbGroundLastTry = nowMs;
  adsbGroundBusy = true;
  try {
    const resp = await fetch("api/adsb-ground", { cache: "no-store" });
    if (!resp || !resp.ok) return;
    let d = null;
    try { d = await resp.json(); } catch (e) { return; }
    if (!d || typeof d !== "object") return;
    if (d.ok !== true) return; // ok:false 는 조용히 무시
    if (d.stale === true) return; // stale 도 조용히 무시 — 기존 메모리 값 유지
    const byReg = (d.by_reg && typeof d.by_reg === "object") ? d.by_reg : {};
    const byCs = (d.by_cs && typeof d.by_cs === "object") ? d.by_cs : {};
    const sig = adsbGroundSignature(byReg, byCs);
    const changed = sig !== adsbGroundSig;
    adsbGroundData = { by_reg: byReg, by_cs: byCs, checked_at: String(d.checked_at || ""), count: Number(d.count || 0) };
    adsbGroundSig = sig;
    if (changed) refreshOpenViewAfterAdsbGround();
  } catch (e) {
    // 네트워크 오류 등도 조용히 무시 (오류 팝업·경고 금지)
  } finally {
    adsbGroundBusy = false;
  }
}

if (typeof document !== "undefined") {
  adsbGroundIntervalId = setInterval(pollAdsbGround, ADSB_GROUND_POLL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!adsbGroundStopped && document.visibilityState === "visible") pollAdsbGround();
  });
  adsbGroundTimeoutId = setTimeout(pollAdsbGround, 2000);
}
// ==== ADSB-GROUND-BLOCK-END ====

/* ==== SCROLL-NAV-3STEP-START ====
   오른쪽 아래 3단 스크롤 점프 버튼(맨위·중간·아래) — 모든 탭 공통.
   · 스크롤 가능 높이(scrollHeight - innerHeight)가 220px를 넘으면 묶음 표시 — 맨 위에서도 중간·아래로 바로 내려갈 수 있다.
   · 맨 위(0)·맨 아래(max)에선 갈 곳 없는 버튼만 .at-edge로 연하게. 모달(gv-lock/clraw-lock) 열리면 숨김.
   · 도착·출발 '오늘'에선 가운데 버튼이 '지금'(현재 시각에 가장 가까운 이착륙 편명 카드로 점프), 그 밖엔 '중간'(50%).
   · scroll·resize 리스너는 passive + requestAnimationFrame, smooth 미지원 시 즉시 이동 폴백. */
let scrollNavRaf = 0;
function scrollNavMax() {
  let sh = 0, ih = 0;
  try { sh = Number(document.documentElement && document.documentElement.scrollHeight) || 0; } catch (e) { sh = 0; }
  try { ih = Number(window.innerHeight) || 0; } catch (e2) { ih = 0; }
  return Math.max(0, Math.round(sh - ih));
}
function updateScrollNav() {
  const group = document.getElementById("scrollNavGroup");
  if (!group) return;
  let y = 0;
  try { y = Math.max(0, window.scrollY || window.pageYOffset || 0); } catch (e) { y = 0; }
  if (!isFinite(y)) y = 0;
  let locked = false;
  try {
    const bc = document.body && document.body.classList;
    locked = !!(bc && (bc.contains("gv-lock") || bc.contains("clraw-lock") || bc.contains("chg-lock") || bc.contains("issue-lock") || bc.contains("reg-lock")));
  } catch (e2) { locked = false; }
  const max = scrollNavMax();
  const show = !locked && max > 220;
  group.classList.toggle("show", show);
  group.setAttribute("aria-hidden", show ? "false" : "true");
  const topBtn = document.getElementById("scrollTopBtn");
  const midBtn = document.getElementById("scrollMidBtn");
  const botBtn = document.getElementById("scrollBotBtn");
  if (topBtn) {
    topBtn.tabIndex = show ? 0 : -1;
    topBtn.classList.toggle("at-edge", y <= 2);
  }
  if (midBtn) {
    midBtn.tabIndex = show ? 0 : -1;
    const nowMode = syncScrollNavMidLabel();
    /* '지금' 모드에선 max/2 지점에 와 있다고 연하게 만들지 않는다 — 지금 시간대 카드로는 언제든 갈 수 있다 */
    midBtn.classList.toggle("at-edge", !nowMode && Math.abs(y - max / 2) <= 2);
  }
  if (botBtn) {
    botBtn.tabIndex = show ? 0 : -1;
    botBtn.classList.toggle("at-edge", max <= 0 || y >= max - 2);
  }
}
function scrollNavTo(target) {
  const top = Math.max(0, Math.round(Number(target) || 0));
  let smooth = false;
  try {
    const ds = document.documentElement && document.documentElement.style;
    smooth = !!(ds && typeof ds.scrollBehavior === "string");
  } catch (e) { smooth = false; }
  if (smooth) {
    try { window.scrollTo({ top: top, behavior: "smooth" }); return; } catch (e) {}
  }
  try { window.scrollTo(0, top); } catch (e2) {}
}
/* ==== SCROLL-NOW-MID-START ====
   도착·출발 탭이 '오늘'(과거·미래 미리보기 아님)일 때 가운데 버튼 = '지금' 점프.
   · 카드마다 renderCard가 심어 둔 data-now-times(변경 e 우선, 없으면 예정 s HHMM)를 읽어
     지금 KST 시각(nowKSTMinutes)에 가장 가까운 이착륙 시각의 카드로 이동한다.
     - 직전 5분 이내에 막 도래한 시각이 있고 그 거리가 다가오는 시각보다 짧으면 그 카드(방금 도래),
       아니면 지금 이상 첫 시각의 카드(임박), 모두 지났으면 가장 최근에 지난 카드(마지막).
   · 카드가 없거나 시각 데이터가 없으면 null → 호출부(scrollPageToMid)가 기존 50% 이동으로 폴백.
   · 다른 탭·1·2일전·1·2일후에서는 이 블록을 타지 않고 기존 50% 이동 그대로. */
const SCROLL_NOW_GAP = 16;          // 목표 카드 위 여유(px) — 화면 맨 위에 딱 붙지 않게
const SCROLL_NOW_GAP_TOPBAR = 64;   // 상단 노란 복귀 바(48px)가 떠 있을 때 그만큼 더
const SCROLL_NOW_GRACE_MIN = 5;     // 방금 막 도래한 시각(지난 5분 이내)까지 '지금'으로 인정

function scrollNowModeOn() {
  if (activeTab !== "arr" && activeTab !== "dep") return false;
  try {
    if (typeof pvIsPreview === "function" && pvIsPreview()) return false;
  } catch (e) { return false; }
  return true;
}
function scrollNowCardTimes(raw) {
  const out = [];
  const parts = String(raw || "").split(",");
  for (let i = 0; i < parts.length; i++) {
    const s = parts[i].replace(/\s+/g, "");
    if (!/^\d{4}$/.test(s)) continue;
    const h = Number(s.slice(0, 2));
    const m = Number(s.slice(2, 4));
    if (h > 23 || m > 59) continue;
    out.push(h * 60 + m);
  }
  return out;
}
/* nowMins에 가장 가까운 카드 고르기 — cardTimesList[i] = 카드 i의 KST 분 배열 */
function scrollNowPick(nowMins, cardTimesList) {
  if (!cardTimesList || !cardTimesList.length) return null;
  let bestUp = null;   // 지금 이상 중 가장 가까운(최소) 시각
  let bestDown = null; // 지금 미만 중 가장 가까운(최대) 시각
  for (let i = 0; i < cardTimesList.length; i++) {
    const arr = cardTimesList[i] || [];
    for (let j = 0; j < arr.length; j++) {
      const t = arr[j];
      if (!(t >= 0 && t < 1440)) continue;
      if (t >= nowMins) {
        if (!bestUp || t < bestUp.minute) bestUp = { index: i, minute: t, side: "up", gap: t - nowMins };
      } else {
        if (!bestDown || t > bestDown.minute) bestDown = { index: i, minute: t, side: "down", gap: nowMins - t };
      }
    }
  }
  if (bestDown && bestUp) {
    if (bestDown.gap <= SCROLL_NOW_GRACE_MIN && bestDown.gap < bestUp.gap) return bestDown;
    return bestUp;
  }
  return bestUp || bestDown;
}
/* 지금 시간대 카드와 스크롤 목표(px) — 없으면 null */
function scrollNowTarget() {
  if (!scrollNowModeOn()) return null;
  let nodes = [];
  try { nodes = document.querySelectorAll("#resultList article.item") || []; } catch (e) { return null; }
  const cards = [];
  const timesList = [];
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    let tms = [];
    try { tms = scrollNowCardTimes(el && el.getAttribute ? el.getAttribute("data-now-times") : ""); } catch (e2) { tms = []; }
    cards.push(el);
    timesList.push(tms);
  }
  if (!cards.length) return null;
  const pick = scrollNowPick(nowKSTMinutes(), timesList);
  if (!pick || !cards[pick.index]) return null;
  let docTop = NaN;
  try {
    const curY = Math.max(0, Number(window.scrollY || window.pageYOffset || 0) || 0);
    const rect = cards[pick.index].getBoundingClientRect();
    docTop = curY + Number(rect && rect.top !== undefined && rect.top !== null ? rect.top : NaN);
  } catch (e3) { docTop = NaN; }
  if (!isFinite(docTop)) return null;
  let gap = SCROLL_NOW_GAP;
  try {
    if (document.body && document.body.classList && document.body.classList.contains("jump-topbar-show")) gap = SCROLL_NOW_GAP_TOPBAR;
  } catch (e4) {}
  const max = scrollNavMax();
  let top = Math.max(0, Math.round(docTop - gap));
  if (max > 0 && top > max) top = max;
  return { top: top, index: pick.index, minute: pick.minute, side: pick.side, gap: pick.gap, el: cards[pick.index] };
}
let scrollNowFlashTimer = 0;
let scrollNowFlashEl = null;
function flashScrollNowCard(el) {
  if (!el || !el.classList) return;
  try {
    if (scrollNowFlashTimer) { clearTimeout(scrollNowFlashTimer); scrollNowFlashTimer = 0; }
    if (scrollNowFlashEl && scrollNowFlashEl.classList) scrollNowFlashEl.classList.remove("scroll-now-hit");
    el.classList.remove("scroll-now-hit");
    void el.offsetWidth; // 같은 카드를 다시 눌러도 애니메이션이 다시 시작되도록
    el.classList.add("scroll-now-hit");
    scrollNowFlashEl = el;
    scrollNowFlashTimer = setTimeout(() => {
      scrollNowFlashTimer = 0;
      try { if (scrollNowFlashEl && scrollNowFlashEl.classList) scrollNowFlashEl.classList.remove("scroll-now-hit"); } catch (e) {}
      scrollNowFlashEl = null;
    }, 1500);
  } catch (e) {}
}
/* 가운데 버튼 라벨 — 도착·출발 '오늘'은 '지금', 그 밖(다른 탭·과거·미래)은 기존 '중간' */
function syncScrollNavMidLabel() {
  const midBtn = document.getElementById("scrollMidBtn");
  const nowMode = scrollNowModeOn();
  if (!midBtn) return nowMode;
  midBtn.classList.toggle("now-mode", nowMode);
  const wantLabel = nowMode ? "지금" : "중간";
  const wantAria = nowMode ? "지금 시간대 편명으로 이동" : "화면 중간으로 이동";
  let lbl = null;
  try { lbl = midBtn.querySelector ? midBtn.querySelector(".st-label") : null; } catch (e) { lbl = null; }
  if (lbl && lbl.textContent !== wantLabel) lbl.textContent = wantLabel;
  if (midBtn.getAttribute("aria-label") !== wantAria) midBtn.setAttribute("aria-label", wantAria);
  if (midBtn.getAttribute("title") !== wantAria) midBtn.setAttribute("title", wantAria);
  return nowMode;
}
/* ==== SCROLL-NOW-MID-END ==== */

function scrollPageToTop() { scrollNavTo(0); }
function scrollPageToMid() {
  const nowT = scrollNowTarget();
  if (nowT) {
    scrollNavTo(nowT.top);
    flashScrollNowCard(nowT.el);
    return;
  }
  scrollNavTo(scrollNavMax() / 2);
}
function scrollPageToBottom() { scrollNavTo(scrollNavMax()); }
(function initScrollNav() {
  const topBtn = document.getElementById("scrollTopBtn");
  const midBtn = document.getElementById("scrollMidBtn");
  const botBtn = document.getElementById("scrollBotBtn");
  if (topBtn) topBtn.addEventListener("click", scrollPageToTop);
  if (midBtn) midBtn.addEventListener("click", scrollPageToMid);
  if (botBtn) botBtn.addEventListener("click", scrollPageToBottom);
  const scheduleScrollNav = () => {
    if (scrollNavRaf) return;
    if (typeof requestAnimationFrame === "function") {
      scrollNavRaf = requestAnimationFrame(() => { scrollNavRaf = 0; updateScrollNav(); });
    } else {
      updateScrollNav();
    }
  };
  window.addEventListener("scroll", scheduleScrollNav, { passive: true });
  window.addEventListener("resize", scheduleScrollNav, { passive: true });
  updateScrollNav();
})();
/* ==== SCROLL-NAV-3STEP-END ==== */

/* ==== YJ-WX-BLOCK-START ====
   영종구(영종2동) 날씨 — hero 헤더 안, 시계 바로 밑 초간소화 라인. state 키 live_yj_wx (5분 자동 갱신, 스크립트가 푸시).
   · 날짜 화살표(‹ ›)로 오늘→내일→모레… 최대 저장 일수(오늘 포함 10일)까지 넘기고,
     가운데 날짜를 탭하면 오늘로 복귀. 선택 날짜는 저장하지 않아 앱을 새로 열면 오늘부터.
   · 오전(00~11시) / 오후(12~23시) 두 칸: 대표 아이콘 + 강수확률(시간대 max pop) + 대표기온(시간대 최고기온).
   · 대표 아이콘: 강수(번개>진눈깨비>눈>소나기>비>이슬비)가 있으면 가장 심한 것, 없으면 가장 많이 나온 아이콘(동률은 더 흐린 쪽).
   · 요약: 오늘은 '현재 N°' + '최저 N° / 최고 N°' (+ 미세·초미세 있을 때만), 다른 날은 '최저 / 최고' + 상태 (+ 미세·초미세). */
const YJ_WX_KEY = "live_yj_wx";
let yjWxData = null;
try {
  const rawYj = localStorage.getItem(YJ_WX_KEY);
  if (rawYj) yjWxData = JSON.parse(rawYj);
} catch (e) { yjWxData = null; }
let yjWxIdx = 0;          // 0 = 오늘 기본
const YJ_WX_DOW_KO = ["일", "월", "화", "수", "목", "금", "토"];
const YJ_WX_ICON_CODES = ["clear", "mostly-clear", "partly-cloudy", "mostly-cloudy", "cloudy", "rain", "shower", "drizzle", "sleet", "snow", "fog", "thunder", "wind"];
/* 강수 아이콘 심각도 — 숫자가 클수록 우선 */
const YJ_WX_PRECIP_RANK = { thunder: 6, sleet: 5, snow: 4, shower: 3, rain: 2, drizzle: 1 };
/* 강수가 없을 때 다수결 동률 처리 — 뒤에 있는(더 흐린) 아이콘 우선 */
const YJ_WX_TIE_ORDER = ["clear", "mostly-clear", "partly-cloudy", "mostly-cloudy", "cloudy", "fog", "wind"];

function yjKstNow() {
  const t = new Date(Date.now() + 9 * 3600 * 1000);
  const p2 = n => String(n).padStart(2, "0");
  return {
    iso: `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}-${p2(t.getUTCDate())}`,
    h: t.getUTCHours(), m: t.getUTCMinutes(), mins: t.getUTCHours() * 60 + t.getUTCMinutes()
  };
}
function yjWxDays() { return (yjWxData && Array.isArray(yjWxData.d)) ? yjWxData.d : []; }
function yjTodayIdx() {
  const days = yjWxDays(); const iso = yjKstNow().iso;
  for (let i = 0; i < days.length; i++) if (days[i] && days[i].date === iso) return i;
  return 0;
}
function yjGradeColor(g) {
  const s = String(g || "");
  if (s.indexOf("매우") >= 0) return "#FCA5A5";
  if (s.indexOf("나쁨") >= 0) return "#FCD34D";
  if (s.indexOf("보통") >= 0) return "#34D399";
  if (s.indexOf("좋음") >= 0) return "#7DD3FC";
  return "";
}
function yjGradeKey(g) {
  const s = String(g || "");
  if (s.indexOf("매우") >= 0) return "verybad";
  if (s.indexOf("나쁨") >= 0) return "bad";
  if (s.indexOf("보통") >= 0) return "normal";
  if (s.indexOf("좋음") >= 0) return "good";
  return "";
}
function yjGradeChip(label, g) {
  if (!g) return "";
  const c = yjGradeColor(g);
  const k = yjGradeKey(g);
  return `<span class="yjwx-pm">${esc(label)} <b${k ? ` data-g="${k}"` : ""} style="color:${c || "inherit"}">${esc(g)}</b></span>`;
}
function yjAttrSafeText(s) {
  return String(s || "")
    .replace(/&(?!#x?[0-9a-fA-F]+;)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function yjAttrLinkHtml(raw) {
  const s = String(raw || "");
  const m = s.match(/^\[([\s\S]+)\]\((https?:\/\/[^\s)]+)\)\s*$/);
  if (m) {
    const label = yjAttrSafeText(m[1]);
    const url = m[2].replace(/"/g, "%22");
    return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
  }
  return yjAttrSafeText(s);
}

/* ── 인라인 SVG 날씨 그림 (32×32) ── */
function yjSun(cx, cy, r, rays) {
  let s = `<circle class="wy-sun-f" cx="${cx}" cy="${cy}" r="${r}"/>`;
  if (rays) {
    const inner = r + 2.2, outer = r + 4.9;
    let l = "";
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      const c = Math.cos(a), sn = Math.sin(a);
      l += `<line x1="${(cx + c * inner).toFixed(2)}" y1="${(cy + sn * inner).toFixed(2)}" x2="${(cx + c * outer).toFixed(2)}" y2="${(cy + sn * outer).toFixed(2)}"/>`;
    }
    s += `<g class="wy-sun-s" stroke-width="2" stroke-linecap="round">${l}</g>`;
  }
  return s;
}
function yjMoon(cx, cy, k) {
  return `<g transform="translate(${(cx - 12 * k).toFixed(2)} ${(cy - 12 * k).toFixed(2)}) scale(${k})"><path class="wy-moon-f" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></g>`;
}
function yjStars() {
  return `<circle class="wy-moon-f" cx="24.5" cy="7.5" r="1.25"/><circle class="wy-moon-f" cx="27" cy="13" r="0.9"/><circle class="wy-moon-f" cx="20.5" cy="3.8" r="0.8"/>`;
}
function yjCloud(x, y, s, cls) {
  return `<g class="${cls || "wy-cl-f"}" transform="translate(${x} ${y}) scale(${s})"><path d="M7.8 24.5h16.4a5.3 5.3 0 0 0 .5-10.6A8.8 8.8 0 0 0 7.6 12.2 6.2 6.2 0 0 0 7.8 24.5Z"/></g>`;
}
function yjDrops(xs, y1, len) {
  let s = "";
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    s += `<line class="wy-rain-s" stroke-width="2.2" stroke-linecap="round" x1="${x}" y1="${y1}" x2="${(x - 1.3).toFixed(1)}" y2="${(y1 + len).toFixed(1)}"/>`;
  }
  return s;
}
function yjFlake(x, y, r) {
  let s = "";
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI / 3;
    const dx = Math.cos(a) * r, dy = Math.sin(a) * r;
    s += `<line class="wy-snow-s" stroke-width="1.7" stroke-linecap="round" x1="${(x - dx).toFixed(2)}" y1="${(y - dy).toFixed(2)}" x2="${(x + dx).toFixed(2)}" y2="${(y + dy).toFixed(2)}"/>`;
  }
  return s;
}
const WY_ICON_JS = {
  "clear": function (night) {
    return night ? yjMoon(15, 15.5, 1.3) + yjStars() : yjSun(16, 16, 6.4, true);
  },
  "mostly-clear": function (night) {
    return night ? yjMoon(12.5, 12.5, 1.0) + yjCloud(11, 12.5, 0.66, "wy-cl-f")
                 : yjSun(13, 13, 5.6, true) + yjCloud(11, 12.5, 0.66, "wy-cl-f");
  },
  "partly-cloudy": function (night) {
    return night ? yjMoon(10.5, 10.5, 0.85) + yjCloud(6, 8.5, 0.84, "wy-cl-f")
                 : yjSun(10.5, 10.5, 4.6, true) + yjCloud(6, 8.5, 0.84, "wy-cl-f");
  },
  "mostly-cloudy": function (night) {
    return (night ? yjMoon(9.5, 9.5, 0.8) : yjSun(9.5, 9.5, 4.2, true)) + yjCloud(2.5, 8, 0.92, "wy-cl-f");
  },
  "cloudy": function () {
    return yjCloud(1, 6.5, 0.86, "wy-cl2-f") + yjCloud(4.5, 11, 0.86, "wy-cl-f");
  },
  "rain": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f") + yjDrops([11, 16, 21], 22.5, 4.4);
  },
  "shower": function (night) {
    return (night ? yjMoon(9.5, 9.5, 0.7) : yjSun(9.5, 9.5, 4.2, true)) + yjCloud(7.5, 4, 0.8, "wy-cl-f") + yjDrops([14, 19.5, 24], 23.2, 3.8);
  },
  "drizzle": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f") + yjDrops([13, 19], 22.5, 3.2);
  },
  "sleet": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f") + yjDrops([12], 22.5, 4.2) + yjFlake(18, 26.5, 2.3) + yjFlake(23.5, 23.2, 1.6);
  },
  "snow": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f") + yjFlake(11, 26, 2.4) + yjFlake(19, 26, 2.4) + yjFlake(15, 29.6, 1.7);
  },
  "fog": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f")
      + `<line class="wy-fog-s" stroke-width="2.2" stroke-linecap="round" x1="7" y1="24.5" x2="21" y2="24.5"/>`
      + `<line class="wy-fog-s" stroke-width="2.2" stroke-linecap="round" x1="12" y1="28" x2="25" y2="28"/>`;
  },
  "thunder": function () {
    return yjCloud(3, -1.5, 0.86, "wy-cl-f") + `<path class="wy-bolt-f" d="M18.4 19.5l-5.6 7.3h3.5l-1.4 5 5.8-8h-3.6l1.7-4.3Z"/>`;
  },
  "wind": function () {
    return `<g class="wy-wind-s" stroke-width="2.5" stroke-linecap="round">`
      + `<path d="M5 12.5h12.5a3.3 3.3 0 1 0-3.2-4"/>`
      + `<path d="M5 18.5h17.5a3.3 3.3 0 1 1-3.2 4"/>`
      + `<path d="M8.5 24.5h7a2.6 2.6 0 1 1-2.5 3.1"/>`
      + `</g>`;
  }
};
function wyIconSvg(ic, night) {
  const fn = WY_ICON_JS[ic] || WY_ICON_JS.cloudy;
  return `<svg class="wy-svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${fn(!!night)}</svg>`;
}

/* ── 날짜 라벨 ── */
function yjWxDd(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(iso || "");
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return `${m[2]}.${m[3]}.(${YJ_WX_DOW_KO[dt.getUTCDay()]})`;
}
function yjWxDateLabel(idx) {
  const days = yjWxDays();
  const day = days[idx] || {};
  const diff = idx - yjTodayIdx();
  let prefix = "";
  if (diff === 0) prefix = "오늘 ";
  else if (diff === 1) prefix = "내일 ";
  else if (diff === 2) prefix = "모레 ";
  return `${prefix}${yjWxDd(day.date)}`;
}

/* ── 오전(00~11시) / 오후(12~23시) 대표값 계산 ── */
function yjWxPeriod(day, fromH, toH) {
  const hours = (day && Array.isArray(day.h)) ? day.h : [];
  const counts = {};
  let n = 0, pop = null, peak = null, worstIc = "", worstRank = 0;
  for (let i = 0; i < hours.length; i++) {
    const h = hours[i] || {};
    const hh = Number(h.h);
    if (!(hh >= fromH && hh <= toH)) continue;
    n++;
    const code = h.ic || "";
    if (code) counts[code] = (counts[code] || 0) + 1;
    const r = YJ_WX_PRECIP_RANK[code] || 0;
    if (r > worstRank) { worstRank = r; worstIc = code; }
    if (h.pop !== undefined && h.pop !== null && isFinite(Number(h.pop))) {
      const p = Number(h.pop);
      pop = (pop === null) ? p : Math.max(pop, p);
    }
    if (h.t !== undefined && h.t !== null && isFinite(Number(h.t))) {
      const t = Number(h.t);
      peak = (peak === null) ? t : Math.max(peak, t);
    }
  }
  if (!n) return null;
  let ic = worstIc;
  if (!ic) {
    let best = "", bestN = -1, bestTie = -2;
    for (const code in counts) {
      if (!Object.prototype.hasOwnProperty.call(counts, code)) continue;
      const cnt = counts[code];
      const tie = YJ_WX_TIE_ORDER.indexOf(code);
      if (cnt > bestN || (cnt === bestN && tie > bestTie)) { best = code; bestN = cnt; bestTie = tie; }
    }
    ic = best || "cloudy";
  }
  return { ic: ic, pop: pop, temp: (peak === null ? null : Math.round(peak)) };
}
function yjWxHalfHtml(day, period) {
  const isAm = period === "am";
  const label = isAm ? "오전" : "오후";
  const s = yjWxPeriod(day, isAm ? 0 : 12, isAm ? 11 : 23) || { ic: "", pop: null, temp: null };
  const tempTxt = (s.temp !== null && s.temp !== undefined) ? `${s.temp}°` : "–";
  const popTxt = (s.pop !== null && s.pop !== undefined) ? `${Math.round(s.pop)}%` : "–";
  const ic = s.ic || "cloudy";
  const on = (s.pop !== null && s.pop !== undefined && Number(s.pop) > 0);
  const aria = `${label} 날씨 · 강수확률 ${popTxt} · 대표기온 ${tempTxt}`;
  return `<div class="yjwx-half" data-yj-period="${period}" data-yj-ic="${esc(ic)}" role="group" aria-label="${esc(aria)}">`
    + `<span class="yjwx-ic">${wyIconSvg(ic, false)}</span>`
    + `<span class="yjwx-lbl">${label}</span>`
    + `<span class="yjwx-pop${on ? " on" : ""}">${esc(popTxt)}</span>`
    + `<span class="yjwx-ptemp">${esc(tempTxt)}</span>`
    + `</div>`;
}
function yjWxRangeHtml(day) {
  day = day || {};
  const loT = (day.lo !== undefined && day.lo !== null) ? `${Math.round(day.lo)}°` : "–";
  const hiT = (day.hi !== undefined && day.hi !== null) ? `${Math.round(day.hi)}°` : "–";
  return `<span class="yjwx-range"><span class="yjwx-lo">최저 ${esc(loT)}</span> <span class="yjwx-slash">/</span> <span class="yjwx-hi">최고 ${esc(hiT)}</span></span>`;
}
function yjPmChipsHtml(src) {
  let out = "";
  if (src && src.pm10) out += yjGradeChip("미세", src.pm10);
  if (src && src.pm25) out += yjGradeChip("초미세", src.pm25);
  return out;
}
function yjWxSumHtml(idx) {
  const days = yjWxDays();
  const day = days[idx] || {};
  const now = (yjWxData && yjWxData.now) || {};
  const isTodayIdx = idx === yjTodayIdx();
  let html = "";
  if (isTodayIdx && now.t !== undefined && now.t !== null) {
    html += `<span class="yjwx-now"><span class="yjwx-now-lb">현재</span><span class="yjwx-nowtemp">${esc(Math.round(now.t))}°</span></span>`;
    html += yjWxRangeHtml(day);
    html += yjPmChipsHtml(now);
  } else {
    html += yjWxRangeHtml(day);
    if (day.cond) html += `<span class="yjwx-cond">${esc(day.cond)}</span>`;
    html += yjPmChipsHtml(day);
  }
  return html;
}

function renderYjWx() {
  const card = document.getElementById("yjWxCard");
  if (!card) return;
  const days = yjWxDays();
  if (!yjWxData || !days.length) {
    card.hidden = true;
    try { card.style.display = "none"; } catch (e0) {}
    return;
  }
  card.hidden = false;
  try { card.style.display = ""; } catch (e1) {}
  const tIdx = yjTodayIdx();
  if (yjWxIdx < 0) yjWxIdx = 0;
  if (yjWxIdx >= days.length) yjWxIdx = days.length - 1;
  const idx = yjWxIdx;
  const day = days[idx] || {};
  const dateEl = document.getElementById("yjWxDate");
  if (dateEl) dateEl.textContent = yjWxDateLabel(idx);
  const prevBtn = document.getElementById("yjWxPrev");
  const nextBtn = document.getElementById("yjWxNext");
  const todayBtn = document.getElementById("yjWxToday");
  if (prevBtn) { prevBtn.disabled = idx <= 0; prevBtn.setAttribute("aria-disabled", idx <= 0 ? "true" : "false"); }
  if (nextBtn) { nextBtn.disabled = idx >= days.length - 1; nextBtn.setAttribute("aria-disabled", idx >= days.length - 1 ? "true" : "false"); }
  if (todayBtn) {
    if (idx === tIdx) todayBtn.classList.add("is-today"); else todayBtn.classList.remove("is-today");
  }
  const sumBox = document.getElementById("yjWxSum");
  if (sumBox) sumBox.innerHTML = yjWxSumHtml(idx);
  const halves = document.getElementById("yjWxHalves");
  if (halves) halves.innerHTML = yjWxHalfHtml(day, "am") + yjWxHalfHtml(day, "pm");
  const attrEl = document.getElementById("yjWxAttr");
  if (attrEl) {
    const ap = [];
    if (yjWxData.attr) ap.push(yjAttrLinkHtml(yjWxData.attr));
    if (yjWxData.aq_attr) ap.push(yjAttrLinkHtml(yjWxData.aq_attr));
    attrEl.innerHTML = ap.join('<span class="yjwx-attr-sep"> · </span>');
  }
}
function yjWxStep(delta) {
  const days = yjWxDays();
  if (!days.length) return;
  const next = Math.max(0, Math.min(days.length - 1, yjWxIdx + delta));
  if (next === yjWxIdx) return;
  yjWxIdx = next;
  renderYjWx();
}
(function initYjWx() {
  const prev = document.getElementById("yjWxPrev");
  const next = document.getElementById("yjWxNext");
  const today = document.getElementById("yjWxToday");
  if (prev) prev.addEventListener("click", function () { yjWxStep(-1); });
  if (next) next.addEventListener("click", function () { yjWxStep(1); });
  if (today) today.addEventListener("click", function () {
    const t = yjTodayIdx();
    if (yjWxIdx !== t) yjWxIdx = t;
    renderYjWx();
  });
  renderYjWx();
  /* 스크립트 앞쪽(updateLiveBar)에서 이미 인천공항 한 줄 날씨를 그렸을 수 있어, 영종구 위젯이 있으면 중복 줄을 다시 정리한다 */
  try { updateWeatherBar(); } catch (e4) {}
})();
/* ==== YJ-WX-BLOCK-END ==== */

/* ==== SCHED-TAB-BLOCK-START (2026-12-30 신설 — 🗓️ 스케쥴 탭 · 좌 도착 · 우 출발 · SVG 연결선 · 🔔 실시간 알림 통합)
   · 왼쪽 = 도착편(날짜+시간 빠른 도착순 · 변경 e 우선, 없으면 예정 s) · 오른쪽 = 출발편(빠른 출발순)
   · 연결편(prev/next 포인터 · 같은 기체 reg)은 가운데 여백의 <svg> 베지어 곡선으로 이어 준다.
   · 체류 120분 미만이면 '타이트' 배지 + 카드·선 강조. 카드 클릭 → 해당 편 카드로 점프(쌍 강조 토글은 제거).
   · 2026-12-31 행 정렬: 오른쪽 아웃바운드(출발)는 빠른 출발시간순, 왼쪽엔 그 출발편의 연결 도착편을 같은 행(grid 1fr 30px 1fr)에 1:1 배치.
     단독 도착편은 맨 아래에 빠른 도착순, 연결 도착편 없는 출발편은 왼쪽 빈 슬롯.
   · 입력한 편명은 localStorage["ke_sched_fids"]에만 저장(사용자 폰 전용 · 공유 안 됨).
   · ?addsched=KE602,KE2021,... 1탭 추가(?addfav 패턴) · 오늘/내일 토글 없음(항상 현재 KST 오늘 · 자정 자동 전환).
   · 날짜: 오늘(live_icn) / 내일(live_preview[내일YYYYMMDD]) — 전날 밤 도착편이 내일 출발편과 연결되면
     live_icn + live_preview를 함께 탐색해 연결·체류시간·도착 날짜를 정확히 계산한다.
   · 2026-12-30 통합 지시: '알림·별' 탭을 없애고 #watchSection(🔔 실시간 알림)을 이 탭과 함께 보여 준다.
   · 2026-12-31 지시: 스케쥴 보드(#schedSection)를 위로, #watchSection(🔔 실시간 알림)을 아래로 순서 변경.
   · 2026-12-31 추가 지시: 스케쥴 등록 도착편(연결 도착편 포함)이 착륙·지연·도착으로 바뀌면 하단 '스케쥴' 탭(#tabSched)이 60초 화려하게 깜빡임
     (SCHED_TAB_GLOW_* · localStorage["ke_sched_tab_glow"] 만료 시각 · 상태색 착륙=노랑/도착=초록/지연=빨강 · 기존 카드 빤짝임은 그대로).
     #favSection(⭐ 즐겨찾기)과 카드의 ⭐ 별 버튼은 제거했다.
   · 2026-12-30 점선 예정 카드: 오늘(live_icn)에 없는 등록 편명이 내일(live_preview[내일YYYYMMDD])에 있으면
     도착/출발 열 끝에 점선 카드(날짜 칩 · 예정 시간 · 편명 · AC · 기종 · ×)로 표시, 내일에도 없을 때만 '미운항'.
   · 2026-12-30 익일 롤포워드: 오늘 출발 완료(r='출발')된 출발편이 내일(live_preview[내일])에도 같은 편명으로 있으면
     자정 전 등록해도 오늘 카드 대신 '내일 예정(upcoming)' 카드로 자동 전환 → 같은 reg 도착편과 연결선 유지.
     (도착편은 롤포워드하지 않는다 — 오늘 도착편이 내일 출발편과 reg로 이어지므로 그대로 둔다.) */
const SCHED_LS_KEY = "ke_sched_fids";
const SCHED_TIGHT_MIN = 120;
/* 2026-12-31 지시: 연결쌍마다 전부 다른 진한 색 — 테두리·SVG 연결선·편명 글자색이 1:1 일치. 타이트(<120분)는 진한 주황/빨강 */
const SCHED_PAIR_COLORS = ["#00E5FF", "#FFC400", "#00E676", "#FF4D8D", "#C084FC", "#C6FF00"];
const SCHED_TIGHT_COLOR = "#FF4D00";
/* 2027-01-01: 출발 완료된 출발편과 연결된 연결선·점의 무채색 회색(흑백 처리) */
const SCHED_DEPARTED_COLOR = "#8E8E93";
let schedFids = loadSchedFids();
let schedSelPair = "";
let schedLastModel = null;
let schedShownDayKey = "";
let schedLineRaf = 0;
let schedResizeObs = null;

/* 2026-12-30 지시: 스케쥴은 항상 현재 KST '오늘' 하나만 — 오늘/내일 토글·ke_sched_day 제거.
   · 자정(00:00 KST)을 넘으면 pvDateKey(0)이 새 날짜로 바뀐다. 60초 타이머·2분 갱신·탭 전환 때마다
     renderSchedTab()이 현재 KST 날짜로 다시 계산하고, 날짜가 바뀌었으면 자동으로 다시 그린다. */
function schedCheckDayRollover() {
  const k = pvDateKey(0);
  if (schedShownDayKey && schedShownDayKey !== k) {
    if (activeTab === "sched") { try { renderSchedTab(); } catch (e) {} }
    else schedShownDayKey = k;
  }
}
function loadSchedFids() {
  const out = [];
  try {
    const raw = localStorage.getItem(SCHED_LS_KEY);
    if (!raw) return out;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return out;
    for (let i = 0; i < arr.length; i++) {
      const nf = normFid(arr[i]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && out.indexOf(nf) < 0) out.push(nf);
    }
  } catch (e) {}
  return out;
}
function saveSchedFids() {
  try { localStorage.setItem(SCHED_LS_KEY, JSON.stringify(schedFids)); } catch (e) {}
  /* 스케쥴 등록·해제 즉시 🔔 스케쥴 탭 배지·알림 등록 문구 갱신 */
  try { updateCounts(); } catch (eCnt) {}
}
/* 카드의 🗓️ 스케쥴 등록/해제 토글 — 저장소를 다시 읽어 schedFids를 맞춘 뒤 단일 편명을 넣거나 뺀다 */
function toggleSchedFidFromCard(fid) {
  const nf = normFid(fid);
  if (!nf || !/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf)) return false;
  schedFids = loadSchedFids();
  const i = schedFids.indexOf(nf);
  let on = false;
  if (i >= 0) {
    schedFids.splice(i, 1);
    if (schedSelPair && schedSelPair.split("|").indexOf(nf) >= 0) schedSelPair = "";
    saveSchedFids();
    clearSchedDock(nf); /* 2026-12-31: 스케쥴에서 빼면 그 편 도크 배정도 같이 정리 */
    clearSchedTeam(nf); /* 2027-01-01: 스케쥴에서 빼면 그 편 공동작업 조도 같이 정리 */
    clearSchedManual(nf); /* 2027-01-01 지시: 스케쥴에서 빼면 그 편 표 기준 정보도 같이 정리 */
    clearSchedNote(nf); /* 2027-01-01 지시: 스케쥴에서 빼면 그 편 확인바람 배지도 같이 정리 */
    showToast(fmtFid4(nf) + " 스케쥴에서 뺐어요");
  } else {
    schedFids.push(nf);
    saveSchedFids();
    on = true;
    showToast(fmtFid4(nf) + " 스케쥴에 추가했어요");
  }
  updateSchedToggleButtons(nf, on);
  if (activeTab === "sched") { try { renderSchedTab(); } catch (e) {} }
  return on;
}
/* ───── 2026-12-31 지시: 스케쥴 출발편 도크 번호 (ke_sched_docks)
   · localStorage["ke_sched_docks"] = 편명→도크 JSON 맵 (예: {"KE2021":"1R","KE885":"15R","KE913":"4"})
   · 도크는 당일 배정 — ke_sched_docks_day 에 그 날짜(YYYYMMDD)를 함께 저장하고 자정 날짜가 바뀌면 자동 초기화.
   · ?addsched=...&dock=KE2021:1R,KE885:15R,KE913:4 1탭 링크로 저장(주소에서 dock 파라미터 제거).
   · × 삭제 · 전체 지우기 · 카드 🗓️ 해제 때 해당 편(또는 전체) 도크도 같이 정리.
   · 출발편(D) 카드에만 '도크1R' 빨강 배지(.sched-dock-badge) — 도착편(A)엔 달지 않는다. */
const SCHED_DOCKS_LS_KEY = "ke_sched_docks";
const SCHED_DOCKS_DAY_LS_KEY = "ke_sched_docks_day";
let schedDocks = loadSchedDocks();
function schedCleanDockVal(v) {
  let s = String(v == null ? "" : v).trim();
  s = s.replace(/^도크\s*/i, "").trim();
  if (s.length > 24) s = s.slice(0, 24);
  return s;
}
function loadSchedDocks() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_DOCKS_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_DOCKS_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 도크 자동 초기화 */
      try { localStorage.removeItem(SCHED_DOCKS_LS_KEY); localStorage.removeItem(SCHED_DOCKS_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const ks = Object.keys(obj);
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanDockVal(obj[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) out[nf] = val;
    }
  } catch (e) {}
  return out;
}
function saveSchedDocks() {
  try {
    const clean = {};
    const ks = Object.keys(schedDocks || {});
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanDockVal(schedDocks[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) clean[nf] = val;
    }
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_DOCKS_LS_KEY);
      localStorage.removeItem(SCHED_DOCKS_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_DOCKS_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_DOCKS_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function schedDockOf(fid) {
  const nf = normFid(fid);
  if (!nf) return "";
  return (schedDocks && schedDocks[nf]) ? String(schedDocks[nf]) : "";
}
function clearSchedDock(fid) {
  const nf = normFid(fid);
  if (!nf || !schedDocks || !schedDocks[nf]) return false;
  delete schedDocks[nf];
  saveSchedDocks();
  return true;
}
function clearAllSchedDocks() {
  schedDocks = Object.create(null);
  saveSchedDocks();
}
/* ───── 2027-01-01 지시: 스케쥴 공동작업 조 (ke_sched_teams · 앞조/중간조/뒷조)
   · localStorage["ke_sched_teams"] = 편명→조 JSON 맵 (예: {"KE894":"2/30","KE915":"2/30","KE20":"17/25/24/30","CZ683":"30"})
   · 당일 스코프 — ke_sched_teams_day 에 그 날짜(YYYYMMDD)를 함께 저장하고 자정 날짜가 바뀌면 자동 초기화.
   · ?addsched=...&team=KE894:2/30,KE20:17/25/24/30 1탭 링크로 저장(주소에서 team 파라미터 제거).
   · × 삭제 · 전체 지우기 · 카드 🗓️ 해제 때 해당 편(또는 전체) 조도 같이 정리.
   · 표시: "30"→30조 · "2/30"→앞2 · 뒤30 · "1/2/3"→앞1 · 중2 · 뒤3 · "17/25/24/30"→앞17 · 중25,24 · 뒤30
     숫자 아닌 텍스트(KC&D 등)는 원문 그대로 안전 표시. */
const SCHED_TEAMS_LS_KEY = "ke_sched_teams";
const SCHED_TEAMS_DAY_LS_KEY = "ke_sched_teams_day";
let schedTeams = loadSchedTeams();
function schedCleanTeamVal(v) {
  let s = String(v == null ? "" : v).trim();
  s = s.replace(/\s+/g, " ");
  if (s.length > 40) s = s.slice(0, 40);
  if (!s || /^[\/\s]+$/.test(s)) return "";
  return s;
}
function loadSchedTeams() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_TEAMS_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_TEAMS_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 공동작업 조 자동 초기화 */
      try { localStorage.removeItem(SCHED_TEAMS_LS_KEY); localStorage.removeItem(SCHED_TEAMS_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const ks = Object.keys(obj);
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanTeamVal(obj[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) out[nf] = val;
    }
  } catch (e) {}
  return out;
}
function saveSchedTeams() {
  try {
    const clean = {};
    const ks = Object.keys(schedTeams || {});
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanTeamVal(schedTeams[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) clean[nf] = val;
    }
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_TEAMS_LS_KEY);
      localStorage.removeItem(SCHED_TEAMS_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_TEAMS_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_TEAMS_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function schedTeamOf(fid) {
  const nf = normFid(fid);
  if (!nf) return "";
  return (schedTeams && schedTeams[nf]) ? String(schedTeams[nf]) : "";
}
function clearSchedTeam(fid) {
  const nf = normFid(fid);
  if (!nf || !schedTeams || !schedTeams[nf]) return false;
  delete schedTeams[nf];
  saveSchedTeams();
  return true;
}
function clearAllSchedTeams() {
  schedTeams = Object.create(null);
  saveSchedTeams();
}
/* ───── 2027-01-01 지시 2: 공동작업 조 멤버 이름 (ke_sched_team_members · 당일 스코프)
   · 작업조 빨간 숫자 = 고정 조 번호(예: 2, 17, 24, 25, 30) / 리마크 숫자 = 매일 바뀌는 조 배정
   · localStorage["ke_sched_team_members"] = 조번호→이름 JSON 맵 (예: {"2":"강호진,박근록","30":"장윤석,장재영"})
   · ke_sched_team_members_day 에 그 날짜(YYYYMMDD)를 함께 저장하고 자정에 자동 초기화(리마크는 매일 변함).
   · 2027-01-01 추가: 빨간 숫자 고정 조 명단(FIXED_SCHED_TEAM_MEMBERS)을 앱 기본값으로 심음 → 스케쥴표 사진 1장만 올려도(&members= 생략) 고정 조 이름이 항상 자동 표시.
     오늘 &members=(Remark 반영) 값이 그 조에 있으면 그것이 우선이고, 없으면 아래 고정 조 명단이 깔린다.
   · ?members=2:강호진,박근록|17:김기욱,임종선 1탭 링크로 저장(주소에서 members 파라미터 제거).
   · 전체 지우기 때 함께 정리(× 삭제는 편별 조만 지우고 조 번호→이름 맵은 유지). */
const SCHED_TEAM_MEMBERS_LS_KEY = "ke_sched_team_members";
const SCHED_TEAM_MEMBERS_DAY_LS_KEY = "ke_sched_team_members_day";
let schedTeamMembers = loadSchedTeamMembers();
function schedCleanMemberVal(v) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  s = s.replace(/\s+/g, " ");
  s = s.split(",").map(function (x) { return x.trim(); }).filter(Boolean).join(",");
  if (s.length > 80) s = s.slice(0, 80);
  s = s.split(",").map(function (x) { return x.trim(); }).filter(Boolean).join(",");
  if (!s || /^[,\s]+$/.test(s)) return "";
  return s;
}
function loadSchedTeamMembers() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_TEAM_MEMBERS_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_TEAM_MEMBERS_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 멤버 이름 자동 초기화 */
      try { localStorage.removeItem(SCHED_TEAM_MEMBERS_LS_KEY); localStorage.removeItem(SCHED_TEAM_MEMBERS_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const ks = Object.keys(obj);
    for (let i = 0; i < ks.length; i++) {
      const key = String(ks[i] == null ? "" : ks[i]).trim();
      const val = schedCleanMemberVal(obj[ks[i]]);
      if (/^\d{1,4}$/.test(key) && val) out[key] = val;
    }
  } catch (e) {}
  return out;
}
function saveSchedTeamMembers() {
  try {
    const clean = {};
    const ks = Object.keys(schedTeamMembers || {});
    for (let i = 0; i < ks.length; i++) {
      const key = String(ks[i] == null ? "" : ks[i]).trim();
      const val = schedCleanMemberVal(schedTeamMembers[ks[i]]);
      if (/^\d{1,4}$/.test(key) && val) clean[key] = val;
    }
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_TEAM_MEMBERS_LS_KEY);
      localStorage.removeItem(SCHED_TEAM_MEMBERS_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_TEAM_MEMBERS_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_TEAM_MEMBERS_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function clearAllSchedTeamMembers() {
  schedTeamMembers = Object.create(null);
  saveSchedTeamMembers();
}
/* ───── 2027-01-01 지시: 빨간 숫자 고정 조 명단(1~64조) — 앱 기본값
   · 이름 앞 빨간 숫자 = 고정 조 번호(변하지 않음) → 스케쥴표 사진 1장만 올려도 항상 이 이름이 먼저 깔린다.
   · 오늘 &members=(Remark 리마크 이동 반영)가 그 조에 있으면 그 값이 우선(덮어쓰기), 없으면 이 고정 조 이름.
   · 28조는 배정표에 없어 키를 두지 않는다. 자정 초기화·전체 지우기는 ke_sched_team_members 만 비우므로 다음 날에도 이 기본값으로 돌아온다. */
const FIXED_SCHED_TEAM_MEMBERS = {
  "1": "강수현,박헌진", "2": "강호진,박근록", "3": "권영우", "4": "김광태", "5": "김규진",
  "6": "김동주,안명훈", "7": "김윤태", "8": "김철호", "9": "김태경", "10": "나성훈,유기훈",
  "11": "남상용,박지상", "12": "박희철,홍진선", "13": "안성모,이현주", "14": "조영태,최강석", "15": "최현철,조호원",
  "16": "홍성원,김주훈", "17": "김기욱,임종선", "18": "김성호,이정준", "19": "김태수,반지환", "20": "김태한,홍준표",
  "21": "김현남,김지승", "22": "노재하", "23": "송욱호,현준용", "24": "신재동,임상혁", "25": "이명균,안상준",
  "26": "이승열", "27": "이승완,장재영", "29": "장순철,이준민", "30": "장윤석", "31": "황희원,송승훈",
  "32": "남상훈,김석일", "33": "문동현,전봉규", "34": "박종확", "35": "변원섭,백종석", "36": "손국태",
  "37": "양은기", "38": "오영석,서선욱", "39": "옥재호", "40": "왕준현,정석진", "41": "이지훈,전재호",
  "42": "이진혁", "43": "임종탁", "44": "임효진,정도혁", "45": "정상두,박범철", "46": "조경만",
  "47": "채승호,양건영", "48": "최형섭", "49": "홍성대", "50": "김경환", "51": "김효원,홍종석",
  "52": "나신영,박정희", "53": "박우진,이태서", "54": "박준수,이영서", "55": "박호영", "56": "서주식,이한혁",
  "57": "신준서,박새한,이동준", "58": "유승훈", "59": "이재현", "60": "장원철", "61": "정지훈,김기복",
  "62": "조성근,이종호,김동훈", "63": "최성원,박성호", "64": "하정우"
};
/* ───── 2027-01-01 지시: 작업조별 배차 차량 번호 (ke_sched_team_cars · 당일 스코프)
   · 작업조 이름 옆에 '· 차량 28호'를 함께 표시한다.
   · localStorage["ke_sched_team_cars"] = 조번호→차량번호 JSON 맵 (예: {"29":"28","30":"13"})
   · ke_sched_team_cars_day 에 그 날짜(YYYYMMDD)를 함께 저장하고 자정에 자동 초기화(배차는 매일 바뀜).
   · ?cars=29:28|30:13|25:5 1탭 링크로 저장(주소에서 cars 파라미터 제거).
   · 값에 '차량'이나 '호'가 이미 붙어 와도 숫자만 남겨 저장하므로 '호호' 중복이 없다.
   · 전체 지우기 때 함께 정리(× 삭제는 편별 조만 지우고 조 번호→차량 맵은 유지). */
const SCHED_TEAM_CARS_LS_KEY = "ke_sched_team_cars";
const SCHED_TEAM_CARS_DAY_LS_KEY = "ke_sched_team_cars_day";
let schedTeamCars = loadSchedTeamCars();
function schedCleanCarVal(v) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  s = s.replace(/\s+/g, " ");
  s = s.replace(/^차량\s*/, "").replace(/\s*호$/, "").trim();
  if (!/^\d{1,4}$/.test(s)) return "";
  return s;
}
function schedCarLabel(v) {
  const c = schedCleanCarVal(v);
  return c ? ("차량 " + c + "호") : "";
}
function loadSchedTeamCars() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_TEAM_CARS_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_TEAM_CARS_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 배차 차량 자동 초기화 */
      try { localStorage.removeItem(SCHED_TEAM_CARS_LS_KEY); localStorage.removeItem(SCHED_TEAM_CARS_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const ks = Object.keys(obj);
    for (let i = 0; i < ks.length; i++) {
      const key = String(ks[i] == null ? "" : ks[i]).trim();
      const val = schedCleanCarVal(obj[ks[i]]);
      if (/^\d{1,4}$/.test(key) && val) out[key] = val;
    }
  } catch (e) {}
  return out;
}
function saveSchedTeamCars() {
  try {
    const clean = {};
    const ks = Object.keys(schedTeamCars || {});
    for (let i = 0; i < ks.length; i++) {
      const key = String(ks[i] == null ? "" : ks[i]).trim();
      const val = schedCleanCarVal(schedTeamCars[ks[i]]);
      if (/^\d{1,4}$/.test(key) && val) clean[key] = val;
    }
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_TEAM_CARS_LS_KEY);
      localStorage.removeItem(SCHED_TEAM_CARS_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_TEAM_CARS_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_TEAM_CARS_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function clearAllSchedTeamCars() {
  schedTeamCars = Object.create(null);
  saveSchedTeamCars();
}
/* ───── 2027-01-01 지시: 스케쥴 카드 '확인바람' 경고 배지 (ke_sched_notes_v1 · 당일 스코프)
   · &note=KE856:확인바람,KE123:기체확인 — 편명→문구 JSON 맵으로 저장해 모든 스케쥴 카드(실시간·예정·표 기준)의
     편명 아래 / 팀 배지 위에 '⚠️ 확인바람' 호박/빨강 경고 배지(.sched-note-badge)를 띄운다.
   · localStorage["ke_sched_notes_v1"] = 편명→문구 JSON 맵 (예: {"KE856":"확인바람"})
   · ke_sched_notes_v1_day 에 그 날짜(YYYYMMDD)를 함께 저장하고 자정 날짜가 바뀌면 자동 초기화.
   · ?addsched=...&note=KE856:확인바람 1탭 링크로 저장(주소에서 note 파라미터 제거, URL 인코딩 안전 처리).
   · × 삭제 · 카드 🗓️ 해제 · 전체 지우기 때 함께 정리. */
const SCHED_NOTES_LS_KEY = "ke_sched_notes_v1";
const SCHED_NOTES_DAY_LS_KEY = "ke_sched_notes_v1_day";
let schedNotes = loadSchedNotes();
function schedCleanNoteVal(v) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  s = s.replace(/\s+/g, " ");
  if (s.length > 40) s = s.slice(0, 40);
  return s;
}
function loadSchedNotes() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_NOTES_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_NOTES_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 확인바람 문구 자동 초기화 */
      try { localStorage.removeItem(SCHED_NOTES_LS_KEY); localStorage.removeItem(SCHED_NOTES_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    const ks = Object.keys(obj);
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanNoteVal(obj[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) out[nf] = val;
    }
  } catch (e) {}
  return out;
}
function saveSchedNotes() {
  try {
    const clean = {};
    const ks = Object.keys(schedNotes || {});
    for (let i = 0; i < ks.length; i++) {
      const nf = normFid(ks[i]);
      const val = schedCleanNoteVal(schedNotes[ks[i]]);
      if (nf && /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) && val) clean[nf] = val;
    }
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_NOTES_LS_KEY);
      localStorage.removeItem(SCHED_NOTES_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_NOTES_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_NOTES_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function schedNoteOf(fid) {
  const nf = normFid(fid);
  if (!nf) return "";
  return (schedNotes && schedNotes[nf]) ? String(schedNotes[nf]) : "";
}
function clearSchedNote(fid) {
  const nf = normFid(fid);
  if (!nf || !schedNotes || !schedNotes[nf]) return false;
  delete schedNotes[nf];
  saveSchedNotes();
  return true;
}
function clearAllSchedNotes() {
  schedNotes = Object.create(null);
  saveSchedNotes();
}
/* 2027-01-01 추가 지시: 출도착 AC 넘버 불일치 자동 '확인바람' 배지 (모든 스케쥴 카드)
   · 연결된 도착·출발편의 양쪽 reg(AC 넘버)가 모두 있는데 서로 다를 때 자동으로 ⚠️ 확인바람 배지를 띄운다.
     ① buildSchedModel 이 묶은 연결쌍(arr ↔ dep)의 reg 가 다를 때
     ② 카드의 rec.prev / rec.next 연결편(종이표·운항 스케쥴 연결)의 실제 reg 와 다를 때 — prev·next 의 day(MM/DD)에 해당하는
        날짜 맵(오늘 live_icn · 어제 live_past · 내일 live_preview)에서 그 편의 실제 reg 를 찾아 비교하고, 없으면 &manual= 의 reg 로 비교
     ③ 같은 편명의 &manual=(표 기준) AC 와 실시간 reg 가 다를 때
   · 한쪽이라도 reg 가 비어 있으면(미배정) 오탐 방지로 띄우지 않는다 · 정상적으로 같은 reg 쌍은 절대 안 뜬다.
   · schedAcAutoNotes[fid] = 'AC 불일치: HLxxxx ≠ HLyyyy' 같은 상세 문구(배지 title·aria-label 에 포함). */
let schedAcAutoNotes = Object.create(null);
function schedMmddNorm(s) {
  const m = String(s == null ? "" : s).match(/^(\d{1,2})[\/\-](\d{1,2})/);
  return m ? (Number(m[1]) + "/" + Number(m[2])) : "";
}
function schedAcRegNorm(v) {
  return String(v == null ? "" : v).trim().toUpperCase();
}
function schedBuildAcMismatchMap(model) {
  const out = Object.create(null);
  if (!model) return out;
  /* 2027-01-01 지시: 자정 직후(00:00~00:05) live_icn이 아직 전날 데이터인 과도기에는 비교하지 않는다.
     (stale live_icn과 오늘 날짜 모델을 비교하면 거짓 'AC 불일치' 확인바람이 뜨므로 즉시 빈 맵) */
  let staleLive = false;
  try { staleLive = schedLiveDataStale(model); } catch (eSt) { staleLive = false; }
  if (staleLive) return out;
  const acMap = {};
  try { if (liveData && liveData.flights) acMap[pvDateKey(0)] = liveData.flights; } catch (e0) {}
  try { acMap[pvDateKey(-1)] = schedPastArrMapFor(pvDateKey(-1)); } catch (e1) {}
  try { acMap[pvDateKey(1)] = schedPreviewMapFor(pvDateKey(1)); } catch (e2) {}
  const mapKeys = Object.keys(acMap);
  const keyMmdd = {};
  for (let ki = 0; ki < mapKeys.length; ki++) keyMmdd[mapKeys[ki]] = schedMmddNorm(schedMmddFromKey(mapKeys[ki]));
  function recReg(rec) { return rec ? schedAcRegNorm(rec.reg) : ""; }
  function add(fid, detail) {
    const nf = normFid(fid);
    if (!nf || !detail || out[nf]) return;
    out[nf] = detail;
  }
  function targetReg(pf, dayTxt, ownDateKey) {
    const dm = schedMmddNorm(dayTxt || "");
    const order = [];
    if (dm) {
      for (let i = 0; i < mapKeys.length; i++) if (keyMmdd[mapKeys[i]] === dm) order.push(mapKeys[i]);
    } else if (ownDateKey && acMap[ownDateKey]) {
      order.push(ownDateKey);
    }
    for (let i = 0; i < mapKeys.length; i++) if (order.indexOf(mapKeys[i]) < 0) order.push(mapKeys[i]);
    for (let i = 0; i < order.length; i++) {
      const m = acMap[order[i]];
      if (m && m[pf]) return recReg(m[pf]);
    }
    try { const tm = schedManualOf(pf); if (tm) return schedCleanManualReg(tm.reg); } catch (eM) {}
    return "";
  }
  const arrs = model.arr || [], deps = model.dep || [];
  /* ① 모델이 묶은 연결쌍(arr ↔ dep) 의 reg 가 서로 다를 때 */
  const pairDone = Object.create(null);
  for (let i = 0; i < deps.length; i++) {
    const dep = deps[i];
    if (!dep || !dep.pairKey || pairDone[dep.pairKey]) continue;
    /* 2027-01-01 수정: pairKey로 실제 짝 도착편을 찾는다 — 같은 편명의 전일·오늘 도착 카드가 공존할 때
       편명만으로 찾으면 다른 날짜 카드와 비교해 거짓 'AC 불일치'가 뜬다(예: 12/31 KE2194↔KE851 + 01/01 KE2194↔KE891). */
    let arr = null;
    for (let j = 0; j < arrs.length; j++) { if (arrs[j] && arrs[j].pairKey === dep.pairKey) { arr = arrs[j]; break; } }
    pairDone[dep.pairKey] = true;
    if (!arr) continue;
    const ar = schedAcRegNorm(arr.reg), dr = schedAcRegNorm(dep.reg);
    if (ar && dr && ar !== dr) {
      const detail = "AC 불일치: " + fmtFid4(arr.fid) + " " + ar + " ≠ " + fmtFid4(dep.fid) + " " + dr;
      add(arr.fid, detail); add(dep.fid, detail);
    }
  }
  /* ② rec.prev / rec.next 연결편의 실제 reg 와 다를 때 · ③ &manual= 표 기준 AC 와 실시간 reg 가 다를 때 */
  const items = arrs.concat(deps);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!it) continue;
    const fid = normFid(it.fid);
    const ownReg = schedAcRegNorm(it.reg);
    if (!fid || !ownReg) continue;
    if (!it.manual && it.rec) {
      const pKeys = ["prev", "next"];
      for (let pi = 0; pi < pKeys.length; pi++) {
        const p = it.rec[pKeys[pi]];
        if (!p || typeof p !== "object") continue;
        const pf = normFid(p.f || "");
        if (!pf || pf === fid) continue;
        const tr = targetReg(pf, p.day, it.dateKey || "");
        if (!tr || tr === ownReg) continue;
        const detail = "AC 불일치: " + fmtFid4(fid) + " " + ownReg + " ≠ " + fmtFid4(pf) + " " + tr;
        add(fid, detail); add(pf, detail);
      }
    }
    if (!it.manual) {
      const man = schedManualOf(fid);
      const mr = man ? schedCleanManualReg(man.reg) : "";
      if (mr && mr !== ownReg) add(fid, "AC 불일치: 실시간 " + fmtFid4(fid) + " " + ownReg + " ≠ 표 기준 " + mr);
    }
  }
  return out;
}
/* 확인바람 배지 HTML — 수동 &note= 문구 + 자동 AC 불일치 배지를 한 배지로 깔끔하게
   · 둘 다 없으면 빈 문자열(기존 카드 HTML 1바이트도 안 바뀜) · 문구는 esc() 처리 */
function schedNoteBadgeHtml(fid) {
  const nf = normFid(fid);
  const val = schedNoteOf(nf);
  const auto = (schedAcAutoNotes && schedAcAutoNotes[nf]) ? String(schedAcAutoNotes[nf]) : "";
  if (!val && !auto) return "";
  let text = "", label = "";
  if (val && auto) { text = "⚠️ " + val; label = "확인바람: " + val + " · " + auto; }
  else if (val) { text = "⚠️ " + val; label = "확인바람: " + val; }
  else { text = "⚠️ 확인바람"; label = "확인바람 · " + auto; }
  return `\n    <div class="sched-note-line"><span class="sched-note-badge" title="${esc(label)}" aria-label="${esc(label)}">${esc(text)}</span></div>`;
}
function schedNoteAriaText(fid) {
  const nf = normFid(fid);
  const val = schedNoteOf(nf);
  if (val) return (val === "확인바람") ? " 확인바람" : (" 확인바람 " + val);
  if (schedAcAutoNotes && schedAcAutoNotes[nf]) return " 확인바람";
  return "";
}
/* ───── 2027-01-01 지시: 실시간 미등재 편(중정비·특별편) 표 기준 폴백 카드 (ke_sched_manual_v1 · 당일 스코프)
   · 스케쥴표에 적힌 정보(편명·방향·시간·기종·AC번호·메모)만으로 카드를 띄운다 —
     실시간 피드(live_icn·live_past·live_preview)에 그 편명이 있으면 실시간 카드가 항상 우선(중복 카드 금지),
     어디에도 없을 때만 &manual=(ke_sched_manual_v1)의 정보로 '표 기준' 카드를 표시한다(미운항으로 숨기지 않음).
   · localStorage["ke_sched_manual_v1"] = 편명→{fid,dir,time,sub,reg,memo} JSON 맵 · ke_sched_manual_v1_day 에 날짜(YYYYMMDD) 저장, 자정 자동 초기화.
   · &manual=편명|방향(A/D)|시간(HHMM)|기종|AC번호|메모,... 1탭 링크로 저장(주소에서 manual 파라미터 제거). 빈 칸 허용.
   · AC번호 7726 같은 숫자만 오면 HL7726 으로 정리(HLHL7726 중복 방지). × 삭제 · 전체 지우기 때 함께 정리. */
const SCHED_MANUAL_LS_KEY = "ke_sched_manual_v1";
const SCHED_MANUAL_DAY_LS_KEY = "ke_sched_manual_v1_day";
let schedManual = loadSchedManual();
function schedManualFidOk(nf) { return /^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(String(nf || "")); }
function schedCleanManualDir(v) {
  const s = String(v == null ? "" : v).trim().toUpperCase();
  return (s === "D" || s === "출발") ? "D" : "A";
}
function schedCleanManualTime(v) {
  let s = String(v == null ? "" : v).trim().toUpperCase().replace(/[^0-9]/g, "");
  if (!s) return "";
  if (s.length === 3) s = "0" + s;
  if (s.length !== 4) return "";
  const hh = Number(s.slice(0, 2)), mm = Number(s.slice(2, 4));
  if (hh > 23 || mm > 59) return "";
  return s;
}
function schedCleanManualSub(v) {
  let s = String(v == null ? "" : v).trim().toUpperCase().replace(/\s+/g, "");
  s = s.replace(/[^A-Z0-9]/g, "");
  if (s.length > 8) s = s.slice(0, 8);
  return s;
}
function schedCleanManualReg(v) {
  let s = String(v == null ? "" : v).trim().toUpperCase().replace(/[\s\-]+/g, "");
  s = s.replace(/[^A-Z0-9]/g, "");
  if (!s) return "";
  s = s.replace(/^(HL)+/, "HL");                 /* HLHL7726 → HL7726 중복 방지 */
  if (/^\d{2,5}[A-Z]?$/.test(s)) s = "HL" + s;    /* 7726 → HL7726 */
  if (!/^[A-Z0-9]{2,12}$/.test(s)) return "";
  return s;
}
function schedCleanManualMemo(v) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  s = s.replace(/\s+/g, " ");
  if (s.length > 80) s = s.slice(0, 80);
  return s;
}
function schedManualMemoParts(memo) {
  return String(memo || "").split(/[·,\/+|]/).map(function (x) { return x.trim(); }).filter(Boolean);
}
function schedManualSanitize(obj) {
  const out = Object.create(null);
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  const ks = Object.keys(obj);
  for (let i = 0; i < ks.length; i++) {
    const raw = obj[ks[i]];
    if (!raw || typeof raw !== "object") continue;
    const fid = normFid(raw.fid || ks[i]);
    if (!schedManualFidOk(fid)) continue;
    const time = schedCleanManualTime(raw.time);
    if (!time) continue;
    out[fid] = {
      fid: fid,
      dir: schedCleanManualDir(raw.dir),
      time: time,
      sub: schedCleanManualSub(raw.sub),
      reg: schedCleanManualReg(raw.reg),
      memo: schedCleanManualMemo(raw.memo)
    };
  }
  return out;
}
function loadSchedManual() {
  const out = Object.create(null);
  try {
    const raw = localStorage.getItem(SCHED_MANUAL_LS_KEY);
    if (!raw) return out;
    const day = localStorage.getItem(SCHED_MANUAL_DAY_LS_KEY) || "";
    const today = pvDateKey(0);
    if (day !== today) {
      /* 자정 날짜 전환 → 전날 표 기준 편 자동 초기화 */
      try { localStorage.removeItem(SCHED_MANUAL_LS_KEY); localStorage.removeItem(SCHED_MANUAL_DAY_LS_KEY); } catch (e0) {}
      return out;
    }
    return schedManualSanitize(JSON.parse(raw));
  } catch (e) { return out; }
}
function saveSchedManual() {
  try {
    const clean = schedManualSanitize(schedManual);
    if (!Object.keys(clean).length) {
      localStorage.removeItem(SCHED_MANUAL_LS_KEY);
      localStorage.removeItem(SCHED_MANUAL_DAY_LS_KEY);
    } else {
      localStorage.setItem(SCHED_MANUAL_LS_KEY, JSON.stringify(clean));
      localStorage.setItem(SCHED_MANUAL_DAY_LS_KEY, pvDateKey(0));
    }
  } catch (e) {}
}
function schedManualOf(fid) {
  const nf = normFid(fid);
  if (!nf || !schedManual || !schedManual[nf]) return null;
  return schedManual[nf];
}
function clearSchedManual(fid) {
  const nf = normFid(fid);
  if (!nf || !schedManual || !schedManual[nf]) return false;
  delete schedManual[nf];
  saveSchedManual();
  return true;
}
function clearAllSchedManual() {
  schedManual = Object.create(null);
  saveSchedManual();
}
/* manual 토큰 1개 '편명|방향|시간|기종|AC번호|메모' → {fid,dir,time,sub,reg,memo} · 빈 칸 허용 · 각 칸 decodeURIComponent 안전 처리 */
function schedParseManualToken(tok) {
  const tk = String(tok == null ? "" : tok).trim();
  if (!tk) return null;
  const parts = tk.split("|");
  function dec(x) {
    let s = String(x == null ? "" : x).trim();
    if (!s) return "";
    try { s = decodeURIComponent(s); } catch (e) {}
    return s;
  }
  const fid = normFid(dec(parts[0]));
  if (!schedManualFidOk(fid)) return null;
  const dir = schedCleanManualDir(dec(parts[1]));
  const time = schedCleanManualTime(dec(parts[2]));
  if (!time) return null;
  const sub = schedCleanManualSub(dec(parts[3]));
  const reg = schedCleanManualReg(dec(parts[4]));
  const memo = schedCleanManualMemo(parts.length > 5 ? parts.slice(5).map(dec).join("|") : "");
  return { fid: fid, dir: dir, time: time, sub: sub, reg: reg, memo: memo };
}
function schedParseManualList(raw) {
  const out = [];
  const toks = String(raw || "").split(/[,\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  for (let i = 0; i < toks.length; i++) {
    const it = schedParseManualToken(toks[i]);
    if (it) out.push(it);
  }
  return out;
}
function schedMakeManualItem(fid, man, dateMmdd, dayNum, dateKey) {
  if (!fid || !man) return null;
  const mins = hhmmToMin(man.time);
  if (mins == null) return null;
  const isDep = man.dir === "D";
  return {
    fid: fid, dir: isDep ? "D" : "A", rec: {}, dateMmdd: dateMmdd, dayNum: dayNum, dateKey: String(dateKey || ""),
    mins: mins, absMin: (dayNum != null ? dayNum : 0) * 1440 + mins,
    changed: false, delayMin: 0, delayed: false,
    departed: false, departedPair: false,
    ap: "", nm: "", gate: "",
    reg: String(man.reg || "").toUpperCase(), sub: String(man.sub || "").toUpperCase(),
    regChg: null, subChg: null,
    pairKey: "", pairColor: "", stayMin: null, tight: false,
    upcoming: false, manual: true,
    time: String(man.time || ""), memo: String(man.memo || "")
  };
}
/* 원문 조 문자열 → 카드 배지 표시 {text, aria} — 슬래시 앞=앞조 · 3개면 가운데=중간조 · 4개 이상은 가운데 전부=중간조
   2027-01-01 지시 2: membersMap[조번호] 이름이 있으면 '{조번호}조 이름,이름' · 이름 있는 조는 ' / '로 이어 통째로 한 줄 가로 배치(접두어 없음) ·
   2027-01-01 추가: membersMap(오늘 &members= · Remark 반영)에 그 조 이름이 없으면 FIXED_SCHED_TEAM_MEMBERS(빨간 숫자 고정 조 명단) 기본값을 쓴다.
   고정 조 명단에도 없는 조번호(예: 99)만 이름 없이 숫자 조 폴백('30조' · '앞2 · 뒤30' · '앞1 · 중2 · 뒤3') 그대로 유지.
   2027-01-01 지시: carsMap[조번호] 배차 차량이 있으면 이름 뒤에 ' · 차량 28호'를 함께 붙인다(이름 없이 차량만 있으면 '30조 · 차량 13호').
   rows[{label, car}] — label='29조 장순철,이준민', car='· 차량 28호' · items[]는 차량까지 합친 한 줄 표시 문자열.
   2027-01-02 지시: 카드 표시는 rows 를 한 조에 한 줄씩 '<br>' 로 잇는다(한 줄에 ' / ' 로 이어 붙이지 않음). 조 1개는 한 줄 유지. */
function schedTeamInfo(raw, membersMap, carsMap) {
  const orig = schedCleanTeamVal(raw);
  if (!orig) return null;
  const parts = orig.split("/").map(function (x) { return x.trim(); }).filter(Boolean);
  if (!parts.length) return null;
  let allNum = true;
  for (let i = 0; i < parts.length; i++) {
    if (!/^\d{1,4}$/.test(parts[i])) { allNum = false; break; }
  }
  if (!allNum) {
    /* 숫자 아닌 텍스트(KC&D · 한글 이름 직접 입력 등)는 원문 그대로 표시해 안전하게 처리 */
    const rawDisp = parts.join("/");
    if (parts.length > 1) return { text: rawDisp, aria: "공동작업: " + rawDisp, raw: true, rows: parts.map(function (p) { return { label: p, car: "" }; }) };
    return { text: rawDisp, aria: "공동작업: " + rawDisp, raw: true };
  }
  const n = parts.length;
  const mm = membersMap || (typeof schedTeamMembers !== "undefined" ? schedTeamMembers : null);
  const cm = carsMap || (typeof schedTeamCars !== "undefined" ? schedTeamCars : null);
  const names = [];
  const cars = [];
  let anyName = false;
  let anyCar = false;
  for (let i = 0; i < n; i++) {
    /* 오늘 &members=(Remark 반영) 우선 → 없으면 고정 조 명단 기본값 */
    let nm = (mm && mm[parts[i]]) ? schedCleanMemberVal(mm[parts[i]]) : "";
    if (!nm) nm = schedCleanMemberVal(FIXED_SCHED_TEAM_MEMBERS[parts[i]] || "");
    const car = (cm && cm[parts[i]]) ? schedCleanCarVal(cm[parts[i]]) : "";
    names.push(nm);
    cars.push(car);
    if (nm) anyName = true;
    if (car) anyCar = true;
  }
  if (anyName || anyCar) {
    const items = [];
    const rows = [];
    const ariaParts = [];
    for (let i = 0; i < n; i++) {
      const label = parts[i] + "조" + (names[i] ? " " + names[i] : "");
      const carTxt = cars[i] ? schedCarLabel(cars[i]) : "";
      items.push(label + (carTxt ? " · " + carTxt : ""));
      rows.push({ label: label, car: carTxt ? ("· " + carTxt) : "" });
      let role = "";
      if (n === 2) role = (i === 0) ? "앞조 " : "뒷조 ";
      else if (n >= 3) role = (i === 0) ? "앞조 " : (i === n - 1 ? "뒷조 " : "중간조 ");
      ariaParts.push(role + label + (carTxt ? " · " + carTxt : ""));
    }
    return { text: items.join(" / "), aria: "공동작업: " + ariaParts.join(" · "), raw: false, items: items, rows: rows };
  }
  /* 2027-01-02 지시: 조가 2개 이상이면 한 조에 한 줄씩 표시할 수 있도록 이름 없는 폴백도 rows 를 함께 돌려준다(text 는 기존 호환 유지). */
  if (n === 1) return { text: parts[0] + "조", aria: "공동작업: " + parts[0] + "조", raw: false, rows: [{ label: parts[0] + "조", car: "" }] };
  if (n === 2) return { text: "앞" + parts[0] + " · 뒤" + parts[1], aria: "공동작업: 앞조 " + parts[0] + "조 · 뒷조 " + parts[1] + "조", raw: false, rows: [{ label: parts[0] + "조", car: "" }, { label: parts[1] + "조", car: "" }] };
  if (n === 3) return { text: "앞" + parts[0] + " · 중" + parts[1] + " · 뒤" + parts[2], aria: "공동작업: 앞조 " + parts[0] + "조 · 중간조 " + parts[1] + "조 · 뒷조 " + parts[2] + "조", raw: false, rows: [{ label: parts[0] + "조", car: "" }, { label: parts[1] + "조", car: "" }, { label: parts[2] + "조", car: "" }] };
  const mid = parts.slice(1, n - 1).join(",");
  return { text: "앞" + parts[0] + " · 중" + mid + " · 뒤" + parts[n - 1], aria: "공동작업: 앞조 " + parts[0] + "조 · 중간조 " + mid + "조 · 뒷조 " + parts[n - 1] + "조", raw: false, rows: parts.map(function (p) { return { label: p + "조", car: "" }; }) };
}
/* 2027-01-02 지시: 공동작업 조 배지 안쪽 HTML — 조가 2개 이상(rows 2줄 이상)이면 한 조에 한 줄씩 '<br>' 로 잇는다.
   조가 1개뿐이면 기존과 똑같이 한 줄. 차량 번호는 그 조 줄(label) 뒤에 ' · 차량 ○호'로 붙는다. */
function schedTeamBadgeInnerHtml(teamInfo) {
  if (!teamInfo) return "";
  if (teamInfo.rows && teamInfo.rows.length) {
    return teamInfo.rows.map(function (r) {
      return '<span class="sched-team-item">' + esc(r.label) + (r.car ? ' <span class="sched-team-car">' + esc(r.car) + '</span>' : '') + '</span>';
    }).join("<br>");
  }
  return esc(teamInfo.text);
}
function schedMmddFromKey(k) { const s = String(k || ""); return s.slice(4, 6) + "/" + s.slice(6, 8); }
function schedTodayMmdd() { return schedMmddFromKey(pvDateKey(0)); }

function schedPreviewMapFor(key) {
  let data = null;
  try { data = getPreviewData(); } catch (e) { data = null; }
  const list = (data && Array.isArray(data[key])) ? data[key] : [];
  const map = Object.create(null);
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    if (!it || typeof it !== "object") continue;
    const nf = normFid(it.f);
    if (nf && !map[nf]) map[nf] = it;
  }
  return map;
}

function schedPickTimeMins(rec) {
  if (!rec) return null;
  const eM = hhmmToMin(rec.e);
  if (eM != null) return eM;
  return hhmmToMin(rec.s);
}
function schedNormDay(raw) {
  const m = String(raw || "").trim().match(/^(\d{1,2})[\/\-](\d{1,2})/);
  return m ? (Number(m[1]) + "/" + Number(m[2])) : "";
}
function makeSchedItem(fid, rec, dir, dateMmdd, dayNum, dateKey) {
  if (!fid || !rec) return null;
  const mins = schedPickTimeMins(rec);
  if (mins == null) return null;
  const sM = hhmmToMin(rec.s);
  const eM = hhmmToMin(rec.e);
  const delayMin = (typeof calcDelayMinutes === "function") ? calcDelayMinutes(rec) : 0;
  const delayed = /지연/.test(String(rec.r || "")) || delayMin >= 5;
  /* 2027-01-01 지시: 출발편(!isArr)의 rec.r에 '출발'이 있고 결항·회항이 아니면 departed = true
     → 오늘 자리 유지(익일 롤포워드 폐지) + '출발' 배지 + 연결 도착편·연결선까지 흑백 처리 */
  const rTxt = String(rec.r || "");
  const departed = (dir === "D") && /출발/.test(rTxt) && !/결항|회항/.test(rTxt);
  return {
    fid: fid, dir: dir, rec: rec, dateMmdd: dateMmdd, dayNum: dayNum, dateKey: String(dateKey || ""),
    mins: mins, absMin: (dayNum != null ? dayNum : 0) * 1440 + mins,
    changed: (sM != null && eM != null && sM !== eM),
    delayMin: delayMin, delayed: delayed,
    departed: departed, departedPair: false,
    ap: String(rec.ap || "").trim().toUpperCase(),
    nm: String(rec.nm || "").trim(),
    gate: String(rec.g || "").trim(),
    reg: String(rec.reg || "").trim().toUpperCase(),
    sub: String(rec.sub || rec.ac || "").trim().toUpperCase(),
    regChg: null, subChg: null,
    pairKey: "", pairColor: "", stayMin: null, tight: false
  };
}
/* next/prev 포인터가 이 짝을 가리키는지 — 포인터에 날짜(day)가 있으면 그 날짜와 일치해야 한다 */
function schedPointerMatch(arrItem, depItem) {
  const nx = (arrItem && arrItem.rec) ? arrItem.rec.next : null;
  if (nx && nx.f && normFid(nx.f) === depItem.fid) {
    const nd = schedNormDay(nx.day);
    /* B1 수정(2026-12-31): depItem.dateMmdd("01/01") 와 비교할 때도 schedNormDay 로 정규화 */
    if (!nd || nd === schedNormDay(depItem.dateMmdd)) return true;
  }
  const pv = (depItem && depItem.rec) ? depItem.rec.prev : null;
  if (pv && pv.f && normFid(pv.f) === arrItem.fid) {
    const pd = schedNormDay(pv.day);
    /* B1 수정(2026-12-31): arrItem.dateMmdd("01/01") 와 비교할 때도 schedNormDay 로 정규화 */
    if (!pd || pd === schedNormDay(arrItem.dateMmdd)) return true;
  }
  return false;
}
/* 2027-01-02: 날짜(day)까지 명시적으로 맞는 포인터만 인정 — day가 없는 포인터는 어제 도착편에도 true가 되므로,
   '어제 도착편을 오늘 같은 편명 도착편 대신 끌어올지' 판단에는 이 엄격한 함수를 쓴다.
   (예: 출발편 prev = {f:'KE712', day:'01/01'} ↔ 어제 01/01 KE712 도착이면 true · prev = {f:'RS382'} day 없음이면 false) */
function schedExplicitPointerMatch(arrItem, depItem) {
  const nx = (arrItem && arrItem.rec) ? arrItem.rec.next : null;
  if (nx && nx.f && normFid(nx.f) === depItem.fid) {
    const nd = schedNormDay(nx.day);
    if (nd && nd === schedNormDay(depItem.dateMmdd)) return true;
  }
  const pv = (depItem && depItem.rec) ? depItem.rec.prev : null;
  if (pv && pv.f && normFid(pv.f) === arrItem.fid) {
    const pd = schedNormDay(pv.day);
    if (pd && pd === schedNormDay(arrItem.dateMmdd)) return true;
  }
  return false;
}

/* 어제(live_past[어제YYYYMMDD]) 도착편 맵 — 전날 밤 늦게 도착해 오늘 새벽·오전 출발편과 연결되는 편을 찾는다 */
function schedPastArrMapFor(key) {
  let data = null;
  try { data = getPastData(); } catch (e) { data = null; }
  const list = (data && Array.isArray(data[key])) ? data[key] : [];
  const map = Object.create(null);
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    if (!it || typeof it !== "object" || it.d !== "A") continue;
    const nf = normFid(it.f);
    if (nf && !map[nf]) map[nf] = it;
  }
  return map;
}

function buildSchedModel(fids) {
  const dayKey = pvDateKey(0);
  const dayMmdd = schedMmddFromKey(dayKey);
  const prevKey = pvDateKey(-1);
  const prevMmdd = schedMmddFromKey(prevKey);
  const todayMap = (liveData && liveData.flights) ? liveData.flights : {};
  const yestMap = schedPastArrMapFor(prevKey);
  const dayNum = gtDayNum(dayMmdd);
  const prevDayNum = (dayNum != null) ? dayNum - 1 : null;
  const model = { day: "today", dayKey: dayKey, dayMmdd: dayMmdd, prevMmdd: prevMmdd,
                  arr: [], dep: [], pairs: [], missing: [], upcoming: [], totalFids: fids.length };

  /* 내일(live_preview[내일]) 미리보기 맵 — 아래 출발편 롤포워드(2-0)·예정 카드(2-1)에서 함께 쓴다 */
  const nextKey = pvDateKey(1);
  const nextMmdd = schedMmddFromKey(nextKey);
  const nextDayNum = (dayNum != null) ? dayNum + 1 : gtDayNum(nextMmdd);
  const nextMap = schedPreviewMapFor(nextKey);
  /* 2-0) 2027-01-01 지시: 익일 롤포워드 폐지 — 오늘 출발 완료(r에 '출발')한 출발편을 '내일 예정'으로 넘기지 않는다.
     · 오늘 출발한 편은 자정(00:00 KST) 전까지 오늘 출발 열 자리에 그대로 남고 기존 연결(pairKey)도 유지한다.
       대신 출발편 카드에 '출발' 배지 + 연결된 도착편·연결선까지 흑백(departed)으로 표시한다.
     · 자정이 지나 pvDateKey(0)이 다음 날로 넘어가면 buildSchedModel 이 새 날의 실시간 카드로 자동 전환된다.
     · 오늘(live_icn)·어제(live_past)에 아예 없는 편명이 내일 미리보기(live_preview[내일])에만 있으면
       기존대로 아래 2-1)에서 점선 '예정' 카드로 보여 준다. */
  /* 1) 출발편 — 오늘(live_icn) 출발하는 편 전부(출발 완료 포함 · 오늘 자리 유지) */
  const deps = [];
  for (let i = 0; i < fids.length; i++) {
    const fid = fids[i];
    const rec = todayMap[fid];
    if (!rec || rec.d !== "D") continue;
    const it = makeSchedItem(fid, rec, "D", dayMmdd, dayNum, dayKey);
    if (it) deps.push(it);
  }
  /* 2) 도착 후보 — 오늘 도착편(live_icn) + 어제 밤 도착편(live_past[어제]) */
  const arrCands = [];
  for (let i = 0; i < fids.length; i++) {
    const fid = fids[i];
    const aRec = todayMap[fid];
    if (aRec && aRec.d === "A") { const a = makeSchedItem(fid, aRec, "A", dayMmdd, dayNum, dayKey); if (a) arrCands.push(a); }
    const pRec = yestMap[fid];
    if (pRec) { const p = makeSchedItem(fid, pRec, "A", prevMmdd, prevDayNum, prevKey); if (p) arrCands.push(p); }
  }
  /* 2-1) 내일(live_preview[내일]) 예정 카드 후보 — 오늘(live_icn)·어제(live_past) 어디에도 없는 등록 편명만
     · 2026-12-30 지시: 자정 전에 등록한 오늘 미운항 편명이 내일(live_preview[내일YYYYMMDD])에 운항하면
       '미운항'으로 숨기지 않고 해당 열(도착/출발) 끝에 점선 '예정' 카드로 미리 보여 준다.
         카드 내용 = 날짜 칩(12/31) · 예정 시간 · 편명 · AC 넘버(reg) · 기종(sub) · × 삭제.
     · 2026-12-30 추가 지시: 예정 카드도 출발편 AC 넘버(reg) 기준 연결선 매칭에 포함한다.
     · 내일에도 없으면 기존처럼 미운항(missing) 목록에 유지.
     · 자정(00:00 KST)이 지나 pvDateKey(0)이 내일 날짜가 되고 live_icn에 그 편이 들어오면
       위 1)~4) 경로로 자동으로 실시간 카드(연결선·지연·탑승구·도시·비행시간)가 그려진다. */
  const upArr = [], upDep = [], manualArr = [], manualDep = [];
  for (let i = 0; i < fids.length; i++) {
    const fid = fids[i];
    let found = false;
    for (let j = 0; j < arrCands.length; j++) { if (arrCands[j].fid === fid) { found = true; break; } }
    if (!found) for (let j = 0; j < deps.length; j++) { if (deps[j].fid === fid) { found = true; break; } }
    if (found) continue;
    const pRec = nextMap[fid];
    const pDir = (pRec && String(pRec.d || "").toUpperCase() === "D") ? "D" : "A";
    const pIt = pRec ? makeSchedItem(fid, pRec, pDir, nextMmdd, nextDayNum, nextKey) : null;
    if (pIt) {
      pIt.upcoming = true;
      pIt.delayed = false; pIt.delayMin = 0; pIt.changed = false;
      pIt.departed = false; pIt.departedPair = false;
      pIt.pairKey = ""; pIt.pairColor = ""; pIt.stayMin = null; pIt.tight = false;
      if (pDir === "A") upArr.push(pIt); else upDep.push(pIt);
      model.upcoming.push(fid);
    } else {
      /* 2027-01-01 지시: 실시간 피드(오늘 live_icn·어제 live_past·내일 live_preview) 어디에도 없는 편명이
         &manual=(ke_sched_manual_v1)에 있으면 '미운항'으로 숨기지 않고 스케쥴표에 적힌 정보 그대로
         해당 방향(왼쪽 도착 A / 오른쪽 출발 D)에 '표 기준' 카드로 띄운다.
         위에서 found·pIt(실시간 피드에 있음)이면 여기까지 오지 않으므로 실시간 카드가 항상 우선이고 중복 카드도 생기지 않는다. */
      const man = schedManualOf(fid);
      const mIt = man ? schedMakeManualItem(fid, man, dayMmdd, dayNum, dayKey) : null;
      if (mIt) {
        if (mIt.dir === "A") manualArr.push(mIt); else manualDep.push(mIt);
      } else {
        model.missing.push(fid);
      }
    }
  }
  /* 3) 연결 매칭 — 출발편의 현재 AC 넘버(reg)가 기준(anchor). 후보에 내일 예정 카드도 포함한다.
     · ① 출발편 reg가 있으면: 출발 시각 이전(오늘·어제 밤 live_past·내일 예정 도착 포함)에 도착한 '같은 현재 reg' 도착편만 잇는다.
       예) 오늘 18:17 도착 KE914(HL8361) ↔ 내일 12:10 예정 출발 KE913(HL8361) → 같은 HL8361이라 바로 연결.
       출발편 reg가 바뀌면(오늘/내일 무관) 예전 도착편에 끌리지 않고 새 reg가 탄 도착편으로 자동 교체(포인터는 동점 우선순위로만).
     · ② 출발편 reg가 아직 없을 때만 prev/next 포인터(앞뒤 날짜 일치) 폴백.
     · 같은 점수면 체류가 짧은(늦게 도착한) 쪽 우선. */
  const depPool = deps.concat(upDep);
  const arrPool = arrCands.concat(upArr);
  const links = [];
  for (let di = 0; di < depPool.length; di++) {
    const dep = depPool[di];
    const anchorReg = String(dep.reg || "").trim().toUpperCase();
    for (let ai = 0; ai < arrPool.length; ai++) {
      const arr = arrPool[ai];
      const ptr = schedPointerMatch(arr, dep);
      /* 2027-01-02 수정: 어제 도착편(arr.dateKey === prevKey)과 같은 편명의 오늘 도착편(todayMap)이 이미 있으면,
         출발편 prev가 '어제 그 편(day=prevMmdd)'을 명시적으로 가리킬 때만 어제 도착편을 연결 후보로 쓴다.
         (예: RS95 01/02 20:55 출발에 어제 RS382 01/01 20:49 도착이 24시간 체류로 잘못 붙던 문제 방지 ·
          KE2194처럼 전날 도착편이 dep.prev.day=prevMmdd로 정상 연결된 공존 케이스는 그대로 유지) */
      if (arr.dateKey === prevKey && !schedExplicitPointerMatch(arr, dep) && todayMap[arr.fid] && todayMap[arr.fid].d === "A") continue;
      const stay = dep.absMin - arr.absMin;
      if (!isFinite(stay) || stay < 0 || stay > GT_MAX_MIN) continue;
      let score = 0;
      if (anchorReg) {
        const arrReg = String(arr.reg || "").trim().toUpperCase();
        if (arrReg !== anchorReg) continue;
        score = 100;
        if (ptr) score += 50;
      } else if (ptr) {
        score = 100;
      }
      if (!score) continue;
      links.push({ ai: ai, di: di, arr: arr, dep: dep, stay: stay, score: score });
    }
  }
  links.sort((x, y) => (y.score - x.score) || (x.stay - y.stay) || (x.di - y.di) || (x.ai - y.ai));
  const usedArr = {}, usedDep = {};
  for (let k = 0; k < links.length; k++) {
    const L = links[k];
    if (usedArr[L.ai] || usedDep[L.di]) continue;
    usedArr[L.ai] = true; usedDep[L.di] = true;
    L.arr.pairKey = L.arr.fid + "|" + L.dep.fid;
    L.dep.pairKey = L.arr.pairKey;
    L.arr.stayMin = L.stay; L.dep.stayMin = L.stay;
    L.arr.tight = L.stay < SCHED_TIGHT_MIN; L.dep.tight = L.arr.tight;
    /* 2026-12-30 지시: 스케쥴 출발 카드에 '체류' 대신 연결 도착편 도착 시간('도착 HH:MM')을 표시 — 출발편이 연결된 도착편을 참조 */
    L.dep.pairArr = L.arr;
    /* 2027-01-01 지시: 연결된 출발편이 이미 출발 완료면 연결쌍 전체(도착편 카드 + 출발편 카드 + SVG 연결선·점)를 흑백으로 */
    if (L.dep.departed) { L.dep.departedPair = true; L.arr.departed = true; L.arr.departedPair = true; }
  }
  /* 3-1) 2027-01-01 지시: 전일(어제) 도착편이 이미 오늘 출발편과 연결쌍(pairKey)을 이룬 편명(fid)은
     짝 없는 오늘(dayKey) 오후 중복 도착 카드를 자동으로 숨긴다.
     예) 12/31 KE118 ↔ 01/01 KE117 연결 시 짝 없는 01/01 KE118 숨김 · 12/31 KE2194 ↔ 01/01 KE851 · 12/31 KE2180 ↔ 01/01 KE139 동일.
     오늘 도착편이 다른 출발편과 연결쌍(pairKey)을 이루면 그대로 유지한다(예: 23조 01/01 KE2194 ↔ KE891). */
  const pairedPrevFids = Object.create(null);
  for (let i = 0; i < arrCands.length; i++) {
    const a = arrCands[i];
    if (a && a.dateKey === prevKey && a.pairKey) pairedPrevFids[a.fid] = true;
  }
  /* 4) 표시할 도착 카드 — 연결쌍(pairKey)이 있는 후보는 같은 편명이라도 모두 유지한다.
     (예: 32조 전일 12/31 KE2194↔KE851 + 23조 오늘 01/01 KE2194↔KE891 공존)
     · 짝이 있는 후보는 날짜가 달라도 전부 표시(전일·오늘 공존 시 둘 다 연결선·색·행 배치 유지)
     · 짝이 없는 후보는 기존처럼 편명당 1장(오늘 우선 → 전날 밤 도착 차선)만 고르고,
       전일 연결쌍이 있는 편명의 짝 없는 오늘 중복 도착 카드는 자동 숨김. */
  const chosenArr = [];
  for (let i = 0; i < fids.length; i++) {
    const fid = fids[i];
    const paired = [];
    for (let c = 0; c < arrCands.length; c++) {
      const a = arrCands[c];
      if (a.fid === fid && a.pairKey) paired.push(a);
    }
    if (paired.length) {
      for (let c = 0; c < paired.length; c++) {
        if (chosenArr.indexOf(paired[c]) < 0) chosenArr.push(paired[c]);
      }
      continue;
    }
    let pick = null;
    for (let c = 0; c < arrCands.length; c++) {
      const a = arrCands[c];
      if (a.fid !== fid) continue;
      /* 2027-01-02: 같은 편명의 오늘 도착편이 이미 있는데 짝도 없는 어제 도착편(예: 01/01 RS382)은 낡은 카드라 숨김 */
      if (a.dateKey === prevKey && !a.pairKey && todayMap[fid] && todayMap[fid].d === "A") continue;
      if (!pick) pick = a;
      else if (pick.dateMmdd !== dayMmdd && a.dateMmdd === dayMmdd) pick = a;
    }
    /* 3-1) 전일 연결쌍이 있는 편명의 짝 없는 오늘 도착 카드는 숨김 */
    if (pick && !(pick.dateKey === dayKey && !pick.pairKey && pairedPrevFids[pick.fid])) chosenArr.push(pick);
  }
  chosenArr.sort((a, b) => (a.absMin - b.absMin) || String(a.fid).localeCompare(String(b.fid)));
  const depAll = deps.concat(upDep).concat(manualDep);
  depAll.sort((a, b) => (a.absMin - b.absMin) || String(a.fid).localeCompare(String(b.fid)));
  upArr.sort((a, b) => (a.absMin - b.absMin) || String(a.fid).localeCompare(String(b.fid)));
  manualArr.sort((a, b) => (a.absMin - b.absMin) || String(a.fid).localeCompare(String(b.fid)));
  /* 표 기준(manual) 도착 카드는 오늘 시간순 자리에 넣고, 내일 예정 카드는 기존처럼 열 끝에 둔다 */
  const arrAll = chosenArr.concat(manualArr).sort((a, b) => (a.absMin - b.absMin) || String(a.fid).localeCompare(String(b.fid))).concat(upArr);
  /* 5) 연결쌍 색 — 도착 순서대로 6색 순환, 120분 미만(타이트)은 주황 고정(예정 카드 연결쌍도 동일) */
  let pi = 0;
  for (let i = 0; i < arrAll.length; i++) {
    const a = arrAll[i];
    if (!a.pairKey) continue;
    const color = a.tight ? SCHED_TIGHT_COLOR : SCHED_PAIR_COLORS[pi % SCHED_PAIR_COLORS.length];
    a.pairColor = color;
    for (let j = 0; j < depAll.length; j++) { if (depAll[j].pairKey === a.pairKey) { depAll[j].pairColor = color; break; } }
    model.pairs.push({ key: a.pairKey, arrFid: a.fid, depFid: a.pairKey.split("|")[1] || "", arrDateKey: String(a.dateKey || ""), stayMin: a.stayMin, tight: a.tight, color: color, departed: !!a.departed });
    pi++;
  }
  model.arr = arrAll;
  model.dep = depAll;
  return model;
}

function schedHagiHtml(fid, ap) {
  const nf = normKeFid(fid);
  if (nf) {
    let ggk = false;
    try { ggk = isGgkFlight(nf, ap, ""); } catch (e) { ggk = false; }
    return `<span class="sched-hagi ${ggk ? "ggk" : "ke"}">${ggk ? "GGK 하기" : "KE 하기"}</span>`;
  }
  return `<span class="sched-hagi other">외항사</span>`;
}
function schedFlightDurText(it) {
  let t = "";
  try { t = flightDurForDir("인천", it.ap, it.dir) || ""; } catch (e) { t = ""; }
  if (!t) { try { t = routeFlightDurText(it.ap) || ""; } catch (e2) { t = ""; } }
  return String(t).trim();
}
/* 스케쥴 카드 전용: 연결된 도착편의 도착 시각 텍스트 — 체류 시간 대신 '도착 HH:MM'(날짜가 다르면 '도착 MM/DD HH:MM'), 변경 e 우선 */
function schedArrTimeLabel(arrIt, dayMmdd) {
  if (!arrIt) return "";
  const r = arrIt.rec || {};
  const raw = (r.e && /^\d{4}$/.test(String(r.e))) ? String(r.e) : String(r.s || "");
  const t = fmtTime(raw);
  if (!t) return "";
  const mmdd = String(arrIt.dateMmdd || "");
  return "도착 " + (mmdd && mmdd !== dayMmdd ? mmdd + " " : "") + t;
}
/* 2027-01-01 추가 지시: 출발편 카드에 보드 내 연결쌍이 없을 때(!it.pairKey) rec.prev 가 있으면 카드 하단에
   '직전 도착 · 12/31 18:05 BX332' 작은 한 줄을 보여 준다.
   · pairKey 가 있는 연결 출발편 카드에는 중복 표시하지 않는다(빈 문자열).
   · rec.prev 가 없거나 편명이 비었으면 빈 라벨·undefined 없이 빈 문자열. */
function schedPrevArrLineHtml(it, isArr) {
  if (isArr || !it || it.manual || it.pairKey) return "";
  const prev = (it.rec && it.rec.prev && typeof it.rec.prev === "object") ? it.rec.prev : null;
  if (!prev) return "";
  const pf = normFid(prev.f || "");
  if (!pf) return "";
  const dayTxt = String(prev.day || "").trim();
  const rawT = (prev.s && /^\d{4}$/.test(String(prev.s))) ? String(prev.s) : ((prev.e && /^\d{4}$/.test(String(prev.e))) ? String(prev.e) : "");
  const tTxt = rawT ? fmtTime(rawT) : "";
  const mid = [dayTxt, (tTxt && tTxt !== "-" ? tTxt : ""), fmtFid4(pf)].filter(Boolean).join(" ");
  if (!mid) return "";
  return `\n    <div class="sched-prev-arr" title="보드에 연결되지 않은 출발편의 직전 도착편">직전 도착 · ${esc(mid)}</div>`;
}
/* 2027-01-01 추가 지시: 도착편 카드에 보드 내 연결쌍이 없을 때(!it.pairKey) rec.next 가 있으면 카드 하단에
   '다음 출발 · 21:05 KE145' / (다른 날이면) '다음 출발 · 01/02 10:05 KE2193' 작은 한 줄을 보여 준다.
   · 출발편의 '직전 도착'(schedPrevArrLineHtml)과 같은 스타일·배치의 대칭 버전.
   · pairKey 가 있는 도착편 카드(이미 오른쪽 출발편이 선으로 연결)에는 중복 표시하지 않는다(빈 문자열).
   · rec.next 가 없거나 편명이 비었으면 빈 라벨·undefined 없이 빈 문자열. */
function schedNextDepLineHtml(it, isArr) {
  if (!isArr || !it || it.manual || it.pairKey) return "";
  const nx = (it.rec && it.rec.next && typeof it.rec.next === "object") ? it.rec.next : null;
  if (!nx) return "";
  const nf = normFid(nx.f || "");
  if (!nf) return "";
  const nd = schedNormDay(nx.day);
  const myDay = schedNormDay(it.dateMmdd);
  const dayTxt = (nd && myDay && nd !== myDay) ? String(nx.day || "").trim() : "";
  const rawT = (nx.s && /^\d{4}$/.test(String(nx.s))) ? String(nx.s) : ((nx.e && /^\d{4}$/.test(String(nx.e))) ? String(nx.e) : "");
  const tTxt = rawT ? fmtTime(rawT) : "";
  const mid = [dayTxt, (tTxt && tTxt !== "-" ? tTxt : ""), fmtFid4(nf)].filter(Boolean).join(" ");
  if (!mid) return "";
  return `\n    <div class="sched-prev-arr sched-next-dep" title="보드에 연결되지 않은 도착편의 다음 출발편">다음 출발 · ${esc(mid)}</div>`;
}
/* 내일(예정) 미리보기 카드 — 점선 테두리 · 날짜 칩 · 예정 시간 · 편명 · AC 넘버(reg) · 기종(sub) · × 삭제만 깔끔하게
   (+ 연결된 도착편이 있으면 '도착 12/30 20:12' 한 줄 · 120분 미만이면 타이트 배지) */
function schedUpcomingCardHtml(it, isArr) {
  const fidDisp = fmtFid4(it.fid);
  const cls = ["sched-card", isArr ? "sched-card-arr" : "sched-card-dep", "sched-card-upcoming"];
  /* 2026-12-30 추가: 예정 카드도 연결선 매칭 대상 — 같은 reg 도착편과 이어지면 카드 강조(타이트 배지) */
  if (it.pairKey) cls.push("has-pair");
  if (it.tight) cls.push("is-tight");
  if (it.pairKey && it.pairKey === schedSelPair) cls.push("is-sel");
  const styleAttr = it.pairColor ? ` style="--sc:${esc(it.pairColor)}"` : "";
  const idAttr = it._domId || ((isArr ? "schedArrCard-" : "schedDepCard-") + it.fid);
  const rec = it.rec || {};
  const timeRaw = (rec.s && /^\d{4}$/.test(String(rec.s))) ? String(rec.s) : String(rec.e || "");
  const timeTxt = fmtTime(timeRaw);
  const regDisp = String(it.reg || "").toUpperCase();
  const subDisp = String(it.sub || "").toUpperCase();
  /* 2026-12-31: 스케쥴 카드에도 기종·갤리 📐 도면 버튼 — 클릭하면 점프 없이 바로 원본 도면 모달 */
  const schedGalBtn = galleyJumpBtnHtml({ fid: it.fid, reg: it.reg || "", sub: it.sub || "", cls: "sched-galley-jump" });
  /* 2026-12-31 지시: 스케쥴 출발편 카드 — 기종·AC넘버·편명이 모두 일치할 때만 기종 옆 📋 체크 배지 */
  const schedCheckBtn = schedCheckBadgeHtml(it, isArr);
  const noteHtml = schedNoteBadgeHtml(it.fid);
  /* 2027-01-02 지시: 출발편(오른쪽) 카드에 전날 밤 21:00~당일 AC·기종 변경 빨강 배지 */
  const depChgBadge = isArr ? "" : depChgBadgeHtml(it.fid, depChgSchedDayKey(it));
  if (depChgBadge) cls.push("has-dep-chg");
  const depChgLine = depChgBadge ? `\n    <div class="sched-depchg-line">${depChgBadge}</div>` : "";
  const aria = fidDisp + " " + (isArr ? "도착" : "출발") + " " + it.dateMmdd + " " + timeTxt + " 예정" + schedNoteAriaText(it.fid);
  const jumpLabel = (isArr ? "도착" : "출발") + " 탭에서 보기";
  /* 스케쥴 출발 예정 카드: 연결된 도착편이 있으면 체류 대신 '도착 MM/DD HH:MM' + (타이트면) 타이트 배지 */
  let pairHtml = "";
  if (!isArr && it.pairKey && it.pairArr) {
    const arrTxt = schedArrTimeLabel(it.pairArr, "");
    if (arrTxt || it.tight) pairHtml = `\n    <div class="sched-stay">${arrTxt ? `<span class="sched-stay-txt">${esc(arrTxt)}</span>` : ""}${it.tight ? ` <span class="sched-tight">타이트</span>` : ""}</div>`;
  }
  /* 2026-12-30 지시: 편명 버튼 대신 카드 전체(× 제외) 클릭 → 해당 탭 카드로 점프 — data-sched-jump·date를 카드 루트에 */
  return `<div class="${cls.join(" ")}" id="${idAttr}" data-sched-card="1" data-sched-side="${isArr ? "A" : "D"}" data-sched-fid="${esc(it.fid)}" data-sched-jump="${esc(it.fid)}" data-sched-date="${esc(it.dateMmdd)}" data-sched-upcoming="1"${it.pairKey ? ` data-sched-pair="${esc(it.pairKey)}"` : ""}${styleAttr} role="button" tabindex="0" aria-label="${esc(aria + " · " + jumpLabel)}" title="${esc(jumpLabel)}">
    <button type="button" class="sched-del" data-sched-del="${esc(it.fid)}" aria-label="${esc(fidDisp)} 삭제">×</button>
    <div class="sched-top"><span class="sched-date-chip is-upcoming">${esc(it.dateMmdd)}</span><span class="sched-time">${esc(timeTxt)}</span><span class="sched-upcoming-tag">예정</span></div>
    ${schedCdHtml(it, isArr)}<div class="sched-fid${chgFidHas(it.fid) ? " has-chg" : ""}" data-fid-chg="${esc(it.fid)}">${esc(fidDisp)}${chgDotHtml(it.fid)}</div>${depChgLine}${noteHtml}${pairHtml}
    <div class="sched-ac-line"><span class="sched-ac-reg">${esc(regDisp || "-")}</span>${czPanBadgeHtml(it.reg, it.fid)}<span class="sched-ac-dot">·</span><span class="sched-ac-sub">${acIconSvg(subDisp)}${esc(subDisp || "-")}</span>${schedCheckBtn}${schedGalBtn}</div>${schedPrevArrLineHtml(it, isArr)}${schedNextDepLineHtml(it, isArr)}
  </div>`;
}
/* 2027-01-01 지시: 실시간 미등재 특별편(중정비·장착물하기·전량하기·AM090 등) '표 기준' 폴백 카드
   · 실시간 피드(live_icn·live_past·live_preview) 어디에도 없는 편명만 스케쥴표에 적힌 정보 그대로 그린다.
   · 날짜 칩(오늘) · 시간 · 편명 · × 삭제 · [표 기준] + 메모 배지(중정비/장착물하기 등) · 기종·AC번호(있는 값만) · 팀 배지(조/이름/차량) · 도크 배지(출발편 D 카드에만). */
function schedManualCardHtml(it, isArr) {
  const fidDisp = fmtFid4(it.fid);
  const cls = ["sched-card", isArr ? "sched-card-arr" : "sched-card-dep", "sched-card-manual"];
  const idAttr = it._domId || ((isArr ? "schedArrCard-" : "schedDepCard-") + it.fid);
  const timeTxt = fmtTime(it.time);
  const regDisp = String(it.reg || "").toUpperCase();
  const subDisp = String(it.sub || "").toUpperCase();
  const memoParts = schedManualMemoParts(it.memo);
  const memoHtml = memoParts.length
    ? `\n    <div class="sched-manual-memos">${memoParts.map(function (m) { return `<span class="sched-manual-memo">${esc(m)}</span>`; }).join("")}</div>`
    : "";
  /* 2026-12-31 지시: 도크 번호는 출발편(D) 카드에만 빨강 배지 '도크1R' — 도착편(A)엔 달지 않는다 */
  const dockVal = isArr ? "" : schedDockOf(it.fid);
  const dockHtml = dockVal ? `\n    <div class="sched-dock-line"><span class="sched-dock-badge" title="도크 ${esc(dockVal)}">도크${esc(dockVal)}</span></div>` : "";
  /* 2027-01-01 지시: 공동작업 조 배지 — 기존 카드와 똑같이 조/고정 조·Remark 이름/배차 차량 표시 */
  const teamInfo = schedTeamInfo(schedTeamOf(it.fid), schedTeamMembers, schedTeamCars);
  const teamInner = schedTeamBadgeInnerHtml(teamInfo);
  const teamHtml = teamInfo ? `\n    <div class="sched-team-line"><span class="sched-team-badge${teamInfo.rows && teamInfo.rows.length > 1 ? " is-multi" : ""}" title="${esc(teamInfo.aria)}" aria-label="${esc(teamInfo.aria)}">${teamInner}</span></div>` : "";
  /* 기종 · AC번호 — 있는 값만 깔끔히 (모두 비면 줄 생략) */
  const acParts = [];
  if (regDisp) acParts.push(`<span class="sched-ac-reg">${esc(regDisp)}</span>${czPanBadgeHtml(it.reg, it.fid)}`);
  if (subDisp) acParts.push(`${regDisp ? '<span class="sched-ac-dot">·</span>' : ""}<span class="sched-ac-sub">${acIconSvg(subDisp)}${esc(subDisp)}</span>`);
  const acHtml = acParts.length ? `\n    <div class="sched-ac-line">${acParts.join("")}</div>` : "";
  const aria = fidDisp + " " + (isArr ? "도착" : "출발") + " " + timeTxt + " 표 기준" + (memoParts.length ? " " + memoParts.join(" ") : "") + (teamInfo ? " " + teamInfo.aria : "") + schedNoteAriaText(it.fid);
  const noteHtml = schedNoteBadgeHtml(it.fid);
  /* 2027-01-02 지시: 출발편(오른쪽) 카드에 전날 밤 21:00~당일 AC·기종 변경 빨강 배지 */
  const depChgBadge = isArr ? "" : depChgBadgeHtml(it.fid, depChgSchedDayKey(it));
  if (depChgBadge) cls.push("has-dep-chg");
  const depChgLine = depChgBadge ? `\n    <div class="sched-depchg-line">${depChgBadge}</div>` : "";
  return `<div class="${cls.join(" ")}" id="${idAttr}" data-sched-card="1" data-sched-side="${isArr ? "A" : "D"}" data-sched-fid="${esc(it.fid)}" data-sched-date="${esc(it.dateMmdd)}" data-sched-manual="1" role="button" tabindex="0" aria-label="${esc(aria)}" title="스케쥴표 기준 카드 (실시간 데이터 없음)">
    <button type="button" class="sched-del" data-sched-del="${esc(it.fid)}" aria-label="${esc(fidDisp)} 삭제">×</button>
    <div class="sched-top"><span class="sched-date-chip is-manual">오늘</span><span class="sched-time">${esc(timeTxt)}</span><span class="sched-manual-tag" title="실시간 데이터에 안 잡혀 스케쥴표 기준으로 표시">표 기준</span></div>
    <div class="sched-fid${chgFidHas(it.fid) ? " has-chg" : ""}" data-fid-chg="${esc(it.fid)}">${esc(fidDisp)}${chgDotHtml(it.fid)}</div>${depChgLine}${memoHtml}${noteHtml}
    ${dockHtml}
    ${teamHtml}
    ${acHtml}
  </div>`;
}
/* 2027-01-01: 카드 DOM id 배정 — 같은 열에 같은 편명 카드가 2장(전일·오늘 공존 등)일 때만 날짜를 붙여 충돌을 막는다.
   1장일 때는 기존 id(schedArrCard-KE2194)를 그대로 유지해 다른 코드와 호환. */
function schedAssignCardDomIds(model) {
  if (!model) return;
  const sides = [["A", model.arr || []], ["D", model.dep || []]];
  for (let s = 0; s < sides.length; s++) {
    const isArr = sides[s][0] === "A";
    const list = sides[s][1];
    const base = isArr ? "schedArrCard-" : "schedDepCard-";
    const cnt = Object.create(null);
    for (let i = 0; i < list.length; i++) {
      const fid = list[i] && list[i].fid;
      if (fid) cnt[fid] = (cnt[fid] || 0) + 1;
    }
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (!it) continue;
      const dk = String(it.dateKey || String(it.dateMmdd || "").replace("/", ""));
      it._domId = (cnt[it.fid] > 1) ? (base + it.fid + "-" + dk) : (base + it.fid);
    }
  }
}
function schedCardHtml(it, isArr, dayMmdd) {
  if (it && it.manual) return schedManualCardHtml(it, isArr);
  if (it && it.upcoming) return schedUpcomingCardHtml(it, isArr);
  const fidDisp = fmtFid4(it.fid);
  const cls = ["sched-card", isArr ? "sched-card-arr" : "sched-card-dep"];
  if (it.pairKey) cls.push("has-pair");
  if (it.tight) cls.push("is-tight");
  if (it.pairKey && it.pairKey === schedSelPair) cls.push("is-sel");
  /* 2027-01-01 지시: 출발 완료 출발편(및 그와 연결된 도착편)은 카드 전체 흑백(is-departed) · 연결쌍은 is-departed-pair */
  if (it.departed) cls.push("is-departed");
  if (it.departed && it.departedPair) cls.push("is-departed-pair");
  const idAttr = it._domId || ((isArr ? "schedArrCard-" : "schedDepCard-") + it.fid);
  const rec = it.rec || {};
  /* 2026-12-31 지시: 스케쥴 도착편 카드에도 착륙/도착 배지 + 같은 자동 빤짝임(착륙=무한 / 도착=3분)
     — 배지는 도착 탭 .live-dir 과 똑같은 색·스타일(live-dir-arr 빨강 / live-dir-land 노랑)을 그대로 쓴다. */
  const arrStKind = isArr ? arrStatusKind(rec.r) : "";
  const arrStHtml = arrStKind === "arr"
    ? `<span class="sched-arr-status live-dir live-dir-arr" title="도착">도착</span>`
    : (arrStKind === "land" ? `<span class="sched-arr-status live-dir live-dir-land" title="착륙">착륙</span>` : "");
  /* 2027-01-01 지시: 연결된 출발편이 이미 출발 완료면 도착편의 착륙/도착 깜빡임은 억제하고 차분한 흑백으로만 보인다 */
  const arrBlk = (isArr && !it.departed) ? arrBlinkStateFor({ f: it.fid, r: rec.r, e: rec.e, actual: rec.actual, actualTime: rec.actualTime }, it.dateKey) : null;
  /* 2027-01-01 지시: 출발편이 출발 완료면 .sched-top 에 '출발' 배지 — 흑백 카드에서도 또렷한 짙은 차콜 + 흰 글씨 */
  const depStatusHtml = (!isArr && it.departed) ? `<span class="sched-dep-status" title="출발">출발</span>` : "";
  if (arrBlk) cls.push(arrBlk.cls);
  const styleParts = [];
  if (it.pairColor) styleParts.push("--sc:" + esc(it.pairColor));
  if (arrBlk && arrBlk.kind === "arr") styleParts.push("--arr-blink-n:" + arrBlk.iter);
  const styleAttr = styleParts.length ? ` style="${styleParts.join(";")}"` : "";
  const tRaw = (rec.e && /^\d{4}$/.test(String(rec.e))) ? String(rec.e) : String(rec.s || "");
  const timeTxt = fmtTime(tRaw);
  const schedRow = it.changed ? `<div class="sched-sched-row">예정 ${esc(fmtTime(rec.s))}</div>` : "";
  const delayTitle = "지연" + (it.delayMin > 0 ? " +" + it.delayMin + "분" : "");
  const delayHtml = it.delayed ? `<span class="sched-delay" title="${esc(delayTitle)}">지연</span>` : "";
  const dateHtml = isArr ? `<span class="sched-date-chip${it.dateMmdd !== dayMmdd ? " is-prev" : ""}">${esc(it.dateMmdd)}</span>` : "";
  /* 2026-12-30 지시: 스케쥴 카드에서만 '체류 X시간 Y분' 제거 —
     · 출발편: 연결된 도착편 시각 '도착 HH:MM'(날짜 다르면 '도착 MM/DD HH:MM') + 120분 미만이면 '타이트' 배지
     · 도착편: 상단에 이미 도착 시각이 있으니 중복 없이 '타이트' 배지만 유지 */
  let stayHtml = "";
  if (it.pairKey) {
    const arrTxt = isArr ? "" : schedArrTimeLabel(it.pairArr, dayMmdd);
    const tightHtml = it.tight ? `<span class="sched-tight">타이트</span>` : "";
    if (arrTxt || tightHtml) {
      stayHtml = `<div class="sched-stay">${arrTxt ? `<span class="sched-stay-txt">${esc(arrTxt)}</span>` : ""}${arrTxt && tightHtml ? " " : ""}${tightHtml}</div>`;
    }
  }
  /* 2026-12-31 지시: 하기 장소는 왼쪽 도착 연결편 카드에만 — 오른쪽 출발편 카드엔 넣지 않는다 */
  const hagi = isArr ? schedHagiHtml(it.fid, it.ap) : "";
  /* 2026-12-31 지시: 도크 번호는 출발편(D) 카드에만 빨강 배지 '도크1R' — 도착편(A)엔 달지 않는다 */
  const dockVal = isArr ? "" : schedDockOf(it.fid);
  const dockHtml = dockVal ? `\n    <div class="sched-dock-line"><span class="sched-dock-badge" title="도크 ${esc(dockVal)}">도크${esc(dockVal)}</span></div>` : "";
  /* 2027-01-01 지시: 공동작업 조 배지 — 도착편·출발편 카드 모두, sched-ac-line 바로 위에 작게 */
  const teamInfo = schedTeamInfo(schedTeamOf(it.fid), schedTeamMembers, schedTeamCars);
  const teamInner = schedTeamBadgeInnerHtml(teamInfo);
  const teamHtml = teamInfo ? `\n    <div class="sched-team-line"><span class="sched-team-badge${teamInfo.rows && teamInfo.rows.length > 1 ? " is-multi" : ""}" title="${esc(teamInfo.aria)}" aria-label="${esc(teamInfo.aria)}">${teamInner}</span></div>` : "";
  const gate = it.gate || "-";
  const city = it.nm || it.ap || "-";
  const dur = schedFlightDurText(it);
  /* AC 넘버(reg) · 기종(sub) — 편명 기준이라 live_icn이 갱신되면 자동으로 따라온다. 바뀌면 배지 + 툴팁(이전→현재) */
  const regDisp = String(it.reg || "").toUpperCase();
  const subDisp = String(it.sub || "").toUpperCase();
  const regChg = it.regChg || null;
  const subChg = it.subChg || null;
  let acChgHtml = "";
  if (regChg) acChgHtml += `<span class="sched-chg-badge chg-ac" title="AC변경 ${esc(regChg.from)} → ${esc(regChg.to)}" aria-label="AC변경 ${esc(regChg.from)} → ${esc(regChg.to)}">AC변경</span>`;
  if (subChg) acChgHtml += `<span class="sched-chg-badge chg-type" title="기종변경 ${esc(subChg.from)} → ${esc(subChg.to)}" aria-label="기종변경 ${esc(subChg.from)} → ${esc(subChg.to)}">기종변경</span>`;
  const acHtml = `<div class="sched-ac-line"><span class="sched-ac-reg">${esc(regDisp || "-")}</span>${czPanBadgeHtml(it.reg, it.fid)}<span class="sched-ac-dot">·</span><span class="sched-ac-sub">${acIconSvg(subDisp)}${esc(subDisp || "-")}</span>${schedCheckBadgeHtml(it, isArr)}${acChgHtml}${galleyJumpBtnHtml({ fid: it.fid, reg: it.reg || "", sub: it.sub || "", cls: "sched-galley-jump" })}</div>`;
  const aria = fidDisp + " " + (isArr ? "도착" : "출발") + " " + timeTxt + (dockVal ? " 도크 " + dockVal : "") + (teamInfo ? " " + teamInfo.aria : "") + schedNoteAriaText(it.fid);
  const noteHtml = schedNoteBadgeHtml(it.fid);
  /* 2027-01-02 지시: 출발편(오른쪽) 카드에 전날 밤 21:00~당일 AC·기종 변경 빨강 배지 — 출발 완료 흑백이어도 배지는 빨갛게 */
  const depChgBadge = isArr ? "" : depChgBadgeHtml(it.fid, depChgSchedDayKey(it));
  if (depChgBadge) cls.push("has-dep-chg");
  const depChgLine = depChgBadge ? `\n    <div class="sched-depchg-line">${depChgBadge}</div>` : "";
  const jumpLabel = (isArr ? "도착" : "출발") + " 탭에서 보기";
  /* 2026-12-30 지시: 편명 버튼 대신 카드 전체(× 제외) 클릭 → 해당 탭 카드로 점프 — data-sched-jump·date를 카드 루트에 */
  return `<div class="${cls.join(" ")}" id="${idAttr}" data-sched-card="1" data-sched-side="${isArr ? "A" : "D"}" data-sched-fid="${esc(it.fid)}" data-sched-jump="${esc(it.fid)}" data-sched-date="${esc(it.dateMmdd)}" data-sched-pair="${esc(it.pairKey)}"${arrBlk ? ` data-arr-blink="${arrBlk.kind}" data-arr-blink-until="${arrBlk.until}"` : ""}${styleAttr} role="button" tabindex="0" aria-label="${esc(aria + " · " + jumpLabel)}" title="${esc(jumpLabel)}">
    <button type="button" class="sched-del" data-sched-del="${esc(it.fid)}" aria-label="${esc(fidDisp)} 삭제">×</button>
    <div class="sched-top">${dateHtml}<span class="sched-time">${esc(timeTxt)}</span>${delayHtml}${arrStHtml}${depStatusHtml}</div>
    ${schedCdHtml(it, isArr)}${schedRow}
    <div class="sched-fid${chgFidHas(it.fid) ? " has-chg" : ""}" data-fid-chg="${esc(it.fid)}">${esc(fidDisp)}${chgDotHtml(it.fid)}</div>${depChgLine}${noteHtml}
    ${dockHtml}
    ${stayHtml}
    ${teamHtml}
    ${acHtml}
    <div class="sched-meta">${hagi}${hagi ? " " : ""}<span class="sched-gate">탑승구 ${esc(gate)}</span></div>
    <div class="sched-city">${esc(city)}</div>
    ${dur ? `<div class="sched-dur">비행 ${esc(dur)}</div>` : ""}${schedPrevArrLineHtml(it, isArr)}${schedNextDepLineHtml(it, isArr)}
    ${schedWorkRowHtml(it, isArr)}
  </div>`;
}

/* ───── AC 넘버(reg)·기종(sub) 자동 따라오기 + 변경 강조 (2026-12-30 · 2026-12-31 자정 오탐 수정)
   · 저장 기준은 편명(ke_sched_fids) 그대로 — 표시되는 AC·기종은 매 렌더링마다 live_icn 최신 값이다.
   · 2026-12-31 수정: 스냅샷 v2 — 키는 그 비행기 항목의 운항 날짜 기준 `편명@YYYYMMDD`(dateKey 포함).
     같은 비행 날짜(dateKey)가 일치하는 이전 스냅샷과 비교할 때만 AC변경/기종변경으로 친다.
     자정 날짜 전환(dayKey 변경)·live_icn이 아직 전날 데이터인 과도기에는 절대 비교하지 않고
     기존 chg 플래그를 즉시 초기화한다. 구버전(v1 평면 맵)은 자동 폐기하고 새 baseline부터 시작. */
const SCHED_AC_SNAP_KEY = "ke_sched_ac_snap";
const SCHED_AC_SNAP_V = 2;
/* 비행 날짜(MM/DD)를 오늘 dayKey(YYYYMMDD) 기준 연도 포함 YYYYMMDD로 변환(연말·연초 경계 안전) */
function schedDateKeyFromMmdd(mmdd, baseDayKey) {
  const m = String(mmdd || "").trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  const b = String(baseDayKey || "").match(/^(\d{4})(\d{2})(\d{2})$/);
  if (!m || !b) return "";
  const by = Number(b[1]);
  const baseT = Date.UTC(by, Number(b[2]) - 1, Number(b[3]));
  const mo = Number(m[1]), dd = Number(m[2]);
  let y = by;
  const diff = Math.round((Date.UTC(y, mo - 1, dd) - baseT) / 86400000);
  if (diff > 180) y -= 1; else if (diff < -180) y += 1;
  return String(y) + ("0" + mo).slice(-2) + ("0" + dd).slice(-2);
}
function schedItemDateKey(it, model) {
  if (it && it.dateKey) return String(it.dateKey);
  return schedDateKeyFromMmdd(it && it.dateMmdd, model && model.dayKey);
}
function schedEmptyAcSnap() { return { v: SCHED_AC_SNAP_V, day: "", items: {} }; }
function schedLoadAcSnap() {
  try {
    const raw = localStorage.getItem(SCHED_AC_SNAP_KEY);
    if (!raw) return schedEmptyAcSnap();
    const o = JSON.parse(raw);
    /* 구버전(v1: fid@MM/DD 평면 맵 · dateKey 없음 · 자정 오탐 chg 포함)은 자동 폐기 → 새 baseline부터 */
    if (!o || typeof o !== "object" || o.snap_v !== SCHED_AC_SNAP_V || !o.items || typeof o.items !== "object") return schedEmptyAcSnap();
    return { v: SCHED_AC_SNAP_V, day: String(o.day || ""), items: o.items };
  } catch (e) { return schedEmptyAcSnap(); }
}
function schedSaveAcSnap(snap) {
  try {
    const items = (snap && snap.items && typeof snap.items === "object") ? snap.items : {};
    localStorage.setItem(SCHED_AC_SNAP_KEY, JSON.stringify({ snap_v: SCHED_AC_SNAP_V, day: String((snap && snap.day) || ""), items: items }));
  } catch (e) {}
}
/* 순수 비교 함수(저장소 접근 없음 — 모델과 스냅샷 v2 컨테이너만 다룬다):
   바뀐 편의 it.regChg / it.subChg 를 채우고 스냅샷을 새 값으로 갱신.
   opts.staleLive=true(자정 직후 live_icn이 아직 어제 데이터)일 때 오늘(dateKey===dayKey) 편은 비교·기준저장 모두 건너뛴다. */
function schedApplyAcChanges(model, snap, changes, opts) {
  const out = { regChanged: [], subChanged: [] };
  if (!model || !snap || !snap.items) return out;
  const items = snap.items;
  const dayKey = String(model.dayKey || "");
  const staleLive = !!(opts && opts.staleLive);
  const list = (model.arr || []).concat(model.dep || []);
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    /* 2027-01-01 지시: 표 기준(manual) 카드는 실시간 데이터가 아니라서 AC·기종 변경 판정에서 제외(기준 스냅샷도 안 남김) */
    if (it.manual) { it.regChg = null; it.subChg = null; continue; }
    const dateKey = schedItemDateKey(it, model);
    const curReg = String(it.reg || "").toUpperCase();
    const curSub = String(it.sub || "").toUpperCase();
    it.regChg = null; it.subChg = null;
    if (!dateKey) continue;
    /* 자정 과도기: 오늘 날짜인데 live_icn이 아직 전날 데이터 → 배지 0 · 비교/기준저장 안 함 */
    if (staleLive && dateKey === dayKey) continue;
    const key = it.fid + "@" + dateKey;
    const prev = items[key] || null;
    /* dateKey가 다른 이전 스냅샷(다른 날의 비행기)은 비교 대상이 아니다 — 새 baseline으로만 저장 */
    const sameFlightDay = !!(prev && prev.dateKey === dateKey);
    let regChg = (sameFlightDay && prev.regChg) ? prev.regChg : null;
    let subChg = (sameFlightDay && prev.subChg) ? prev.subChg : null;
    if (sameFlightDay) {
      if (prev.reg && curReg && prev.reg !== curReg) {
        regChg = { from: prev.reg, to: curReg };
        if (out.regChanged.indexOf(it.fid) < 0) out.regChanged.push(it.fid);
      }
      if (prev.sub && curSub && prev.sub !== curSub) {
        subChg = { from: prev.sub, to: curSub };
        if (out.subChanged.indexOf(it.fid) < 0) out.subChanged.push(it.fid);
      }
    }
    it.regChg = regChg;
    it.subChg = subChg;
    if (curReg || curSub) {
      items[key] = {
        dateKey: dateKey,
        reg: curReg || (sameFlightDay && prev.reg) || "",
        sub: curSub || (sameFlightDay && prev.sub) || "",
        regChg: regChg, subChg: subChg
      };
    }
  }
  /* live_icn.changes[] 에 reg/sub 변경이 찍혀 오면(향후 API 확장 대비) 오늘 실시간 편에만 같은 배지를 단다 */
  if (!staleLive && Array.isArray(changes)) {
    for (let ci = 0; ci < changes.length; ci++) {
      const c = changes[ci];
      if (!c || typeof c !== "object") continue;
      const k = String(c.k || "").toLowerCase();
      if (k !== "reg" && k !== "sub") continue;
      const nf = normFid(c.f || "");
      const from = String(c.old || "").toUpperCase();
      const to = String(c.new || "").toUpperCase();
      if (!nf || !from || !to || from === to) continue;
      for (let j = 0; j < list.length; j++) {
        const it = list[j];
        if (it.fid !== nf) continue;
        const dateKey = schedItemDateKey(it, model);
        if (dateKey !== dayKey) continue;
        const key = it.fid + "@" + dateKey;
        const prev = items[key] || null;
        const sameDay = !!(prev && prev.dateKey === dateKey);
        if (k === "reg" && !it.regChg) {
          it.regChg = { from: from, to: to };
          it.reg = to;
          if (out.regChanged.indexOf(it.fid) < 0) out.regChanged.push(it.fid);
          items[key] = { dateKey: dateKey, reg: to, sub: (sameDay && prev.sub) || it.sub || "", regChg: it.regChg, subChg: it.subChg || (sameDay && prev.subChg) || null };
        } else if (k === "sub" && !it.subChg) {
          it.subChg = { from: from, to: to };
          it.sub = to;
          if (out.subChanged.indexOf(it.fid) < 0) out.subChanged.push(it.fid);
          items[key] = { dateKey: dateKey, reg: (sameDay && prev.reg) || it.reg || "", sub: to, regChg: it.regChg || (sameDay && prev.regChg) || null, subChg: it.subChg };
        }
      }
    }
  }
  return out;
}

function schedSyncDayUI() {
  /* 오늘/내일 토글 제거 — '오늘 MM/DD' 표시만 갱신(자정이 지나면 새 날짜로 자동 변경) */
  const lbl = document.getElementById("schedDayLabelTxt") || document.getElementById("schedDayLabel");
  if (lbl) lbl.textContent = "오늘 " + schedTodayMmdd();
}

/* ───── 스케쥴 변동 실시간 알림 (2026-12-30 지시)
   · 스케쥴에 등록된 편명·연결편의 ① AC 넘버(reg) 변경 ② 기종(sub) 변경 ③ 출발 기준 연결 도착편 변경을
     live_icn/live_past 갱신 때마다 감지해 기존 🔔 실시간 알림과 같은 알림음(playAlertChime) + 배너(showAlertBanner)로 울린다.
   · 같은 변경 키(날짜:편명:종류:이전>새 값)는 localStorage["ke_sched_alerted"]에 기록해서 1회만 울린다. */
const SCHED_ALERTED_KEY = "ke_sched_alerted";
function schedLoadAlerted() {
  try {
    const raw = localStorage.getItem(SCHED_ALERTED_KEY);
    if (!raw) return {};
    const o = JSON.parse(raw);
    return (o && typeof o === "object" && !Array.isArray(o)) ? o : {};
  } catch (e) { return {}; }
}
function schedSaveAlerted(o) {
  try { localStorage.setItem(SCHED_ALERTED_KEY, JSON.stringify(o)); } catch (e) {}
}
/* 순수 함수: 모델의 regChg/subChg + 연결 도착편 변경을 알림 항목으로 뽑고, alerted에 이미 있는 키는 건너뛴다.
   같은 alerted 객체로 다시 부르면 중복 항목은 0건. */
function schedCollectAlertHits(model, alerted, dayTag, connChanged) {
  const hits = [];
  if (!model || !alerted) return hits;
  const items = (model.arr || []).concat(model.dep || []);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.regChg) {
      const k = dayTag + ":" + it.fid + ":reg:" + it.regChg.from + ">" + it.regChg.to;
      if (!alerted[k]) { alerted[k] = 1; hits.push({ fid: it.fid, label: "AC변경", detail: "AC 넘버 " + it.regChg.from + " → " + it.regChg.to }); }
    }
    if (it.subChg) {
      const k = dayTag + ":" + it.fid + ":sub:" + it.subChg.from + ">" + it.subChg.to;
      if (!alerted[k]) { alerted[k] = 1; hits.push({ fid: it.fid, label: "기종변경", detail: "기종 " + it.subChg.from + " → " + it.subChg.to }); }
    }
  }
  const cc = Array.isArray(connChanged) ? connChanged : [];
  for (let ci = 0; ci < cc.length; ci++) {
    const c = cc[ci];
    const k = dayTag + ":" + c.fid + ":conn:" + c.from + ">" + c.to;
    if (!alerted[k]) { alerted[k] = 1; hits.push({ fid: c.fid, label: "연결 도착편 변경", detail: "연결 " + c.from + " → " + c.to }); }
  }
  return hits;
}
/* 알림음·배너 — 기존 관심편 알림(checkWatchedFlights)의 showAlertBanner + playAlertChime 재사용 */
function schedFireAlert(hits) {
  if (!hits || !hits.length) return false;
  const first = hits[0];
  const msg = hits.length === 1
    ? `스케쥴 ${first.fid} ${first.label}!`
    : `스케쥴 ${hits.length}건 변동 (${hits.map(h => h.fid + " " + h.label).join(", ")})`;
  const sub = first.detail || "스케쥴 변동을 확인하세요";
  showAlertBanner(msg, sub);
  playAlertChime();
  return true;
}
/* live_icn이 아직 전날 데이터인 자정 직후 과도기인지 — updated_at("MM/DD HH:MM") 날짜가 오늘과 다르면 true.
   (live_preview/live_past는 날짜 키로 구분되므로 이 판정은 live_icn 오늘 항목에만 적용된다.) */
function schedLiveDataStale(model) {
  try {
    if (!liveData || !model) return false;
    const ud = schedNormDay(liveData.updated_at || "");
    /* B1 수정(2026-12-31): model.dayMmdd 는 "01/01"(0패딩)라 ud("1/1")와 직접 비교하면 1~9월 내내 어긋난다 → 양쪽 다 schedNormDay 로 통일 */
    return !!(ud && model.dayMmdd && ud !== schedNormDay(model.dayMmdd));
  } catch (e) { return false; }
}
/* 모델을 기준으로 AC·기종 스냅샷과 출발별 연결 도착편 스냅샷을 갱신하고, 새 변동만 알림으로 울린다.
   renderSchedTab(자기 model 인자)과 2분 폴링(applyIcn/applyPast)에서 모두 호출된다. */
function schedProcessLiveChanges(modelArg) {
  const model = modelArg || buildSchedModel(schedFids);
  const snap = schedLoadAcSnap();
  const dayKey = String(model.dayKey || pvDateKey(0));
  /* 자정 날짜 전환: 저장 스냅샷의 날짜와 오늘 dayKey가 다르면 이전 날짜의 chg 플래그를 전부 즉시 초기화 */
  if (snap.day && snap.day !== dayKey) {
    const ks0 = Object.keys(snap.items);
    for (let ki0 = 0; ki0 < ks0.length; ki0++) {
      const e0 = snap.items[ks0[ki0]];
      if (e0 && typeof e0 === "object") { e0.regChg = null; e0.subChg = null; }
    }
  }
  snap.day = dayKey;
  /* 어제 이전 날짜의 오래된 항목 정리 — 어제 도착편·오늘·내일 예정 항목만 유지 */
  const keepFromKey = pvDateKey(-1);
  const ks1 = Object.keys(snap.items);
  for (let ki1 = 0; ki1 < ks1.length; ki1++) {
    const k1 = ks1[ki1];
    const e1 = snap.items[k1];
    const dk1 = (e1 && e1.dateKey) || (k1.lastIndexOf("@") >= 0 ? k1.slice(k1.lastIndexOf("@") + 1) : "");
    if (dk1 && dk1 < keepFromKey) delete snap.items[k1];
  }
  const staleLive = schedLiveDataStale(model);
  schedApplyAcChanges(model, snap, (liveData && Array.isArray(liveData.changes)) ? liveData.changes : null, { staleLive: staleLive });
  /* 출발 기준 연결 도착편 스냅샷 — 출발편 fid@YYYYMMDD → 어느 도착편과 이어졌는지 */
  const connChanged = [];
  if (!staleLive) {
    for (let i = 0; i < model.dep.length; i++) {
      const dep = model.dep[i];
      if (dep.manual) continue;
      const dateKey = schedItemDateKey(dep, model);
      if (!dateKey) continue;
      const key = "conn:" + dep.fid + "@" + dateKey;
      const prev = snap.items[key] || null;
      const arrFid = dep.pairKey ? (dep.pairKey.split("|")[0] || "") : "";
      const sameDay = !!(prev && prev.dateKey === dateKey);
      if (sameDay && prev.arrFid && arrFid && prev.arrFid !== arrFid) {
        connChanged.push({ fid: dep.fid, from: prev.arrFid, to: arrFid });
      }
      if (arrFid) snap.items[key] = { dateKey: dateKey, arrFid: arrFid, depReg: dep.reg || "" };
      else if (sameDay && prev.arrFid) snap.items[key] = { dateKey: dateKey, arrFid: prev.arrFid, depReg: dep.reg || "" };
    }
  }
  schedSaveAcSnap(snap);
  const dayTag = model.dayKey || pvDateKey(0);
  const alerted = schedLoadAlerted();
  const hits = schedCollectAlertHits(model, alerted, dayTag, connChanged);
  /* 오늘 날짜 키가 아닌 예전 알림 기록은 정리(자정을 넘기면 새 날짜부터 다시 울림) */
  let pruned = false;
  const keys = Object.keys(alerted);
  for (let ki = 0; ki < keys.length; ki++) {
    if (keys[ki].indexOf(dayTag + ":") !== 0) { delete alerted[keys[ki]]; pruned = true; }
  }
  if (hits.length || pruned) schedSaveAlerted(alerted);
  if (hits.length) schedFireAlert(hits);
  return { model: model, hits: hits, connChanged: connChanged, staleLive: staleLive };
}

function renderSchedTab() {
  const sumEl = document.getElementById("schedSummary");
  const boardEl = document.getElementById("schedBoard");
  if (!sumEl || !boardEl) return;
  /* 2027-01-01 지시: 카드 옆 ⏱ 날짜별·편명별 작업시간 기록 모음도 매 렌더링마다 최신 localStorage 기준으로 갱신 */
  try { renderSchedWorkLog(); } catch (eWL) {}
  schedSyncDayUI();
  schedDocks = loadSchedDocks(); /* 2026-12-31: 자정 날짜 전환 시 전날 도크 자동 초기화 반영 */
  schedTeams = loadSchedTeams(); /* 2027-01-01: 자정 날짜 전환 시 전날 공동작업 조 자동 초기화 반영 */
  schedTeamMembers = loadSchedTeamMembers(); /* 2027-01-01 지시 2: 자정 날짜 전환 시 전날 멤버 이름 자동 초기화 반영 */
  schedTeamCars = loadSchedTeamCars(); /* 2027-01-01 지시: 자정 날짜 전환 시 전날 배차 차량 번호 자동 초기화 반영 */
  schedManual = loadSchedManual(); /* 2027-01-01 지시: 자정 날짜 전환 시 전날 표 기준 편 자동 초기화 반영 */
  schedNotes = loadSchedNotes(); /* 2027-01-01 지시: 자정 날짜 전환 시 전날 확인바람 문구 자동 초기화 반영 */
  const dayName = "오늘";
  const model = buildSchedModel(schedFids);
  schedLastModel = model;
  /* 2027-01-01: 같은 편명 카드가 같은 열에 2장(전일·오늘 공존)일 때만 DOM id에 날짜를 붙여 충돌 방지 */
  try { schedAssignCardDomIds(model); } catch (eDomId) {}
  try { schedAcAutoNotes = schedBuildAcMismatchMap(model); } catch (eAcN) { schedAcAutoNotes = Object.create(null); } /* 2027-01-01 지시: 출도착 AC 넘버 불일치 자동 확인바람 배지 */
  schedShownDayKey = model.dayKey;
  /* AC·기종 변경 감지 + 출발 기준 연결 도착편 변경 감지 → 카드 배지·알림음·배너 (매 렌더링·2분 폴링마다) */
  try { schedProcessLiveChanges(model); } catch (eAc) {}
  if (!schedFids.length) {
    sumEl.innerHTML = `<span>스케쥴 · ${esc(dayName)} (${esc(model.dayMmdd)}) <strong>0</strong>편</span>`;
    boardEl.classList.remove("has-sel");
    boardEl.innerHTML = `<div class="empty"><strong>아직 스케쥴 편명이 없어요</strong>위 칸에 편명을 넣어 보세요. (예: <b>KE885, KE602, RS297</b>)</div>`;
    requestSchedLinesDraw();
    return;
  }
  if (schedSelPair && !model.pairs.some(p => p.key === schedSelPair)) schedSelPair = "";
  const tightCnt = model.pairs.reduce((n, p) => n + (p.tight ? 1 : 0), 0);
  let sumHtml = `스케쥴 · ${esc(dayName)} (${esc(model.dayMmdd)}) <strong>${schedFids.length}</strong>편 · 연결 <strong>${model.pairs.length}</strong>쌍`;
  if (tightCnt) sumHtml += ` · <span class="sched-sum-tight">타이트 <strong>${tightCnt}</strong></span>`;
  if (model.missing.length) sumHtml += ` · 미운항 ${model.missing.length} (${esc(model.missing.map(f => fmtFid4(f)).join("·"))})`;
  sumEl.innerHTML = `<span>${sumHtml}</span>`;

  if (!model.arr.length && !model.dep.length) {
    boardEl.classList.remove("has-sel");
    boardEl.innerHTML = `<div class="empty"><strong>${esc(dayName)} (${esc(model.dayMmdd)}) 운항 자료가 없어요</strong>편명을 확인하거나 다른 날짜를 골라 보세요.</div>`;
    requestSchedLinesDraw();
    return;
  }
  /* 2026-12-31 지시: 아웃바운드(출발) 빠른 시간순으로 행 정렬 — 연결 도착편은 같은 행 왼쪽에 나란히.
     · 연결된 출발편이 없는 단독 도착편은 맨 아래에 빠른 도착순으로 이어 붙인다.
     · 연결 도착편이 없는 출발편은 왼쪽 칸을 빈 슬롯으로 둔다. */
  const schedRows = [];
  /* 2027-01-01 수정: 출발편의 도착 카드는 fid가 아니라 pairKey로 정확히 찾는다.
     (32조 12/31 KE2194↔KE851 + 23조 01/01 KE2194↔KE891 처럼 같은 편명 도착 카드가 공존해도
      각자 자기 짝 도착 카드를 쓰고, 남은 도착 카드는 맨 아래 단독 행으로 표시) */
  const usedArrSet = typeof Set === "function" ? new Set() : null;
  const usedArrFlags = [];
  const markArrUsed = function (a) {
    if (usedArrSet) { usedArrSet.add(a); return; }
    const k = model.arr.indexOf(a);
    if (k >= 0) usedArrFlags[k] = true;
  };
  const isArrUsed = function (a) {
    if (usedArrSet) return usedArrSet.has(a);
    const k = model.arr.indexOf(a);
    return k >= 0 && !!usedArrFlags[k];
  };
  for (let i = 0; i < model.dep.length; i++) {
    const dep = model.dep[i];
    let arr = null;
    if (dep.pairKey) {
      for (let j = 0; j < model.arr.length; j++) {
        const cand = model.arr[j];
        if (cand && cand.pairKey === dep.pairKey) { arr = cand; break; }
      }
      if (arr) markArrUsed(arr);
    }
    schedRows.push({ arr: arr, dep: dep });
  }
  for (let i = 0; i < model.arr.length; i++) {
    const a = model.arr[i];
    if (isArrUsed(a)) continue;
    schedRows.push({ arr: a, dep: null });
  }
  const rowsHtml = schedRows.map(function (r) {
    const aHtml = r.arr ? schedCardHtml(r.arr, true, model.dayMmdd) : "";
    const dHtml = r.dep ? schedCardHtml(r.dep, false, model.dayMmdd) : "";
    return `<div class="sched-row">
        <div class="sched-cell sched-cell-arr">${aHtml}</div>
        <div class="sched-cell-gap" aria-hidden="true"></div>
        <div class="sched-cell sched-cell-dep">${dHtml}</div>
      </div>`;
  }).join("\n      ");
  boardEl.classList.toggle("has-sel", !!schedSelPair);
  boardEl.innerHTML = `<div class="sched-rows">
      <div class="sched-row sched-row-head">
        <div class="sched-col-head sched-head-arr"><span>🛬 도착</span><span class="sched-cnt">${model.arr.length}</span></div>
        <div aria-hidden="true"></div>
        <div class="sched-col-head sched-head-dep"><span>🛫 출발</span><span class="sched-cnt">${model.dep.length}</span></div>
      </div>
      ${rowsHtml}
      ${model.dep.length ? "" : `<div class="sched-col-empty">출발편 없음</div>`}
      ${model.arr.length ? "" : `<div class="sched-col-empty">도착편 없음</div>`}
    </div>
    <svg class="sched-lines" id="schedLines" aria-hidden="true" focusable="false"></svg>`;
  requestSchedLinesDraw();
}

/* ───── ⏱ 2027-01-01 지시: 스케쥴 편별 작업시간 기록 + 날짜별·편명별 기록 모음
   · 저장: localStorage["ke_sched_work_log_v1"] = { "YYYY-MM-DD": { "KE661": { fid, side, date, start:"HH:MM", end:"HH:MM"|"", startMs, endMs, note } } }
     - 날짜 키는 그 편 카드의 운항 날짜(it.dateKey YYYYMMDD → YYYY-MM-DD). 자정이 지나도 절대 지워지지 않고 날짜별로 영구 보관.
     - 같은 날 같은 편명은 최신 1건(fid 키) — 완료 배지를 누르면 [수정·다시 시작·삭제] 작은 팝업.
   · 카드 버튼(2027-01-01 지시로 개편): 출발편 카드에만 .sched-work-row > [작업 시작]·[작업 종료] 2버튼 나란히 + 완료 시 .sched-work-sum 1줄 요약
     — 보드 클릭 핸들러에서 최우선으로 가로채 점프(SCHED_CARD_TEXT_SEL)·20초 빤짝임·삭제와 절대 충돌하지 않는다.
     - 작업 시작: start 없으면 즉시 지금 시각 저장 · 이미 찍혀 있으면 수정 팝업(실수 덮어쓰기 방지)
     - 작업 종료: start 전에는 disabled(잠김·클릭 차단) · start 있고 end 없으면 즉시 저장 · 이미 찍혀 있으면 수정 팝업
   · 연결 유무와 무관하게 출발편 실시간 카드(연결쌍·단독·출발완료 흑백)에만 붙는다(도착편 카드·내일 예정 카드 없음).
     단, 저장된 과거 도착편 기록(side A)은 기록 모음에서 그대로 표시·삭제된다. */
const SCHED_WORK_LS_KEY = "ke_sched_work_log_v1";
const SCHED_WORK_DOW = ["일", "월", "화", "수", "목", "금", "토"];
function schedWorkPad2(n) { return (n < 10 ? "0" : "") + n; }
function schedWorkLoad() {
  try {
    const raw = localStorage.getItem(SCHED_WORK_LS_KEY);
    if (!raw) return {};
    const o = JSON.parse(raw);
    if (!o || typeof o !== "object" || Array.isArray(o)) return {};
    return o;
  } catch (e) { return {}; }
}
function schedWorkSave(log) {
  try { localStorage.setItem(SCHED_WORK_LS_KEY, JSON.stringify(log || {})); return true; } catch (e) { return false; }
}
function schedWorkDateKeyFromYmd(ymd) {
  const s = String(ymd || "");
  if (!/^\d{8}$/.test(s)) return "";
  return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8);
}
function schedWorkNow() {
  const ms = Date.now();
  const t = new Date(ms + 9 * 3600 * 1000);
  return { ms: ms, hm: schedWorkPad2(t.getUTCHours()) + ":" + schedWorkPad2(t.getUTCMinutes()), date: t.toISOString().slice(0, 10) };
}
function schedWorkHmMin(hm) {
  const m = String(hm || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}
function schedWorkNormHm(hm) {
  const m = String(hm || "").trim().match(/^(\d{1,2}):(\d{2})/);
  if (!m) return "";
  const h = Number(m[1]), mi = Number(m[2]);
  if (h > 23 || mi > 59) return "";
  return schedWorkPad2(h) + ":" + schedWorkPad2(mi);
}
function schedWorkMsFromDateHm(dateKey, hm) {
  const dm = String(dateKey || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const tm = String(hm || "").match(/^(\d{1,2}):(\d{2})$/);
  if (!dm || !tm) return 0;
  return Date.UTC(Number(dm[1]), Number(dm[2]) - 1, Number(dm[3]), Number(tm[1]), Number(tm[2]), 0) - 9 * 3600 * 1000;
}
function schedWorkDurMin(rec) {
  if (!rec || !rec.end) return 0;
  const sm = Number(rec.startMs) || 0, em = Number(rec.endMs) || 0;
  if (sm > 0 && em > 0) {
    const d = Math.round((em - sm) / 60000);
    return d > 0 ? d : 0;
  }
  const a = schedWorkHmMin(rec.start), b = schedWorkHmMin(rec.end);
  if (a == null || b == null) return 0;
  return (b - a + 1440) % 1440;
}
function schedWorkDurText(min) {
  min = Math.max(0, Math.round(Number(min) || 0));
  if (min < 60) return min + "분";
  const h = Math.floor(min / 60), m = min % 60;
  return m ? (h + "시간 " + m + "분") : (h + "시간");
}
function schedWorkFmt(fid) { try { return fmtFid4(fid); } catch (e) { return String(fid || ""); } }
function schedWorkDayLabel(dateKey) {
  const m = String(dateKey || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(dateKey || "");
  const dow = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))).getUTCDay();
  return dateKey + "(" + SCHED_WORK_DOW[dow] + ")";
}
function schedWorkSortedFids(day) {
  const fids = Object.keys(day || {});
  fids.sort(function (a, b) {
    const sa = String((day[a] || {}).start || ""), sb = String((day[b] || {}).start || "");
    if (sa !== sb) return sa < sb ? -1 : 1;
    return a < b ? -1 : (a > b ? 1 : 0);
  });
  return fids;
}
function schedWorkSortedDates(log) {
  return Object.keys(log || {}).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k); }).sort().reverse();
}
function schedWorkRangeText(rec) {
  if (!rec) return "";
  const s = String(rec.start || "");
  /* 과거 데이터 호환: 시작 없이 종료만 있는 기록 */
  if (!s) return rec.end ? ("종료 " + rec.end) : "";
  if (!rec.end) return s + " ~ 진행중";
  const d = schedWorkDurMin(rec);
  return s + " ~ " + rec.end + (d > 0 ? " (" + schedWorkDurText(d) + ")" : "");
}
function schedWorkElAttr(el, camel, attrName) {
  if (!el) return "";
  const ds = el.dataset || {};
  if (ds[camel] !== undefined && ds[camel] !== null) return String(ds[camel]);
  return el.getAttribute ? String(el.getAttribute(attrName) || "") : "";
}
function schedWorkSplitKey(key) {
  const s = String(key || "");
  const i = s.indexOf("|");
  if (i <= 0) return null;
  return { date: s.slice(0, i), fid: s.slice(i + 1) };
}
/* 카드 안 작업시간 컨트롤 — 출발편 카드에만 [작업 시작]·[작업 종료] 2버튼 나란히(2열)
   · 작업 시작: start 없으면 지금 시각 저장 · 이미 찍혔으면 수정 팝업
   · 작업 종료: start 전엔 disabled(잠김) · start 있고 end 없으면 지금 시각 저장 · 이미 찍혔으면 수정 팝업
   · 시작·종료 모두 찍히면 버튼 아래 1줄 요약 '12:15 ~ 12:42 (27분)'(눌러서 수정 팝업) */
function schedWorkRowHtml(it, isArr) {
  if (isArr || !it || it.upcoming) return "";
  const dateKey = schedWorkDateKeyFromYmd(it.dateKey) || todayKST();
  const fid = String(it.fid || "");
  if (!fid) return "";
  const log = schedWorkLoad();
  const rec = (log[dateKey] && log[dateKey][fid]) || null;
  const fidDisp = schedWorkFmt(fid);
  const attrs = `data-sw-date="${esc(dateKey)}" data-sw-fid="${esc(fid)}" data-sw-side="D"`;
  const hasStart = !!(rec && rec.start);
  const hasEnd = !!(rec && rec.end);
  const sHm = hasStart ? String(rec.start || "") : "";
  const eHm = hasEnd ? String(rec.end || "") : "";
  const startTxt = hasStart ? ("시작 " + esc(sHm)) : "작업 시작";
  const startCls = "sched-work-btn is-start" + (hasStart ? " is-set" : "");
  const startAria = fidDisp + (hasStart ? (" 작업 시작 " + sHm + " · 눌러서 수정") : " 작업 시작");
  const startBtn = `<button type="button" class="${startCls}" data-sched-work="start" ${attrs} aria-label="${esc(startAria)}">${startTxt}</button>`;
  let endCls = "sched-work-btn is-end", endTxt = "작업 종료", endAria = fidDisp + " 작업 종료 (작업 시작 먼저)", endDis = " disabled";
  if (hasStart && !hasEnd) {
    endCls += " is-armed";
    endAria = fidDisp + " 작업 종료 (" + sHm + " 시작)";
    endDis = "";
  } else if (hasEnd) {
    endCls += " is-set";
    endTxt = "종료 " + esc(eHm);
    endAria = fidDisp + " 작업 종료 " + eHm + (hasStart ? " · 눌러서 수정" : " (작업 시작 먼저)");
    endDis = hasStart ? "" : " disabled";
  }
  const endBtn = `<button type="button" class="${endCls}" data-sched-work="end" ${attrs} aria-label="${esc(endAria)}"${endDis}>${endTxt}</button>`;
  let sumHtml = "";
  if (hasStart && hasEnd) {
    const d = schedWorkDurMin(rec);
    const sumTxt = esc(sHm) + " ~ " + esc(eHm) + (d > 0 ? " (" + esc(schedWorkDurText(d)) + ")" : "");
    const sumAria = fidDisp + " 작업시간 " + sHm + " ~ " + eHm + (d > 0 ? " " + schedWorkDurText(d) : "") + " · 눌러서 수정";
    sumHtml = `\n    <button type="button" class="sched-work-sum" data-sched-work="edit" ${attrs} aria-label="${esc(sumAria)}">${sumTxt}</button>`;
  }
  return `<div class="sched-work-row">${startBtn}${endBtn}</div>${sumHtml}`;
}
function schedWorkStart(dateKey, fid, side) {
  if (!dateKey || !fid) return false;
  const log = schedWorkLoad();
  if (!log[dateKey] || typeof log[dateKey] !== "object") log[dateKey] = {};
  const prev = log[dateKey][fid] || null;
  const now = schedWorkNow();
  /* 새 시작 — 이전 값(특히 시작 전에 남아 있던 종료 시각)은 새 시작 기준으로 정리한다 */
  log[dateKey][fid] = { fid: fid, side: side || (prev && prev.side) || "D", date: dateKey, start: now.hm, end: "", startMs: now.ms, endMs: 0, note: (prev && prev.note) ? prev.note : "" };
  schedWorkSave(log);
  try { renderSchedTab(); } catch (e) {}
  try { showToast(schedWorkFmt(fid) + " 작업 시작 " + now.hm); } catch (e2) {}
  return true;
}
function schedWorkEnd(dateKey, fid) {
  const log = schedWorkLoad();
  const rec = log[dateKey] && log[dateKey][fid];
  /* 2027-01-01 추가 지시: '작업 시작' 기록 전에는 종료 불가(disabled) — 방어적으로도 end 저장 차단 */
  if (!rec || !rec.start || rec.end) return false;
  const now = schedWorkNow();
  rec.end = now.hm;
  rec.endMs = now.ms;
  if ((Number(rec.startMs) || 0) > 0 && rec.endMs < Number(rec.startMs)) rec.endMs = Number(rec.startMs);
  schedWorkSave(log);
  try { renderSchedTab(); } catch (e) {}
  const d = schedWorkDurMin(rec);
  try { showToast(schedWorkFmt(fid) + " 작업 종료 " + now.hm + (d > 0 ? " (" + schedWorkDurText(d) + ")" : "")); } catch (e2) {}
  return true;
}
function schedWorkDelete(dateKey, fid) {
  const log = schedWorkLoad();
  if (log[dateKey] && log[dateKey][fid]) {
    delete log[dateKey][fid];
    if (!Object.keys(log[dateKey]).length) delete log[dateKey];
    schedWorkSave(log);
  }
  try { renderSchedTab(); } catch (e) {}
  try { showToast(schedWorkFmt(fid) + " 작업 기록 삭제"); } catch (e2) {}
}
function schedWorkRestart(dateKey, fid, side) {
  const log = schedWorkLoad();
  const rec = log[dateKey] && log[dateKey][fid];
  const now = schedWorkNow();
  if (!log[dateKey] || typeof log[dateKey] !== "object") log[dateKey] = {};
  log[dateKey][fid] = { fid: fid, side: side || (rec && rec.side) || "D", date: dateKey, start: now.hm, end: "", startMs: now.ms, endMs: 0, note: (rec && rec.note) ? rec.note : "" };
  schedWorkSave(log);
  try { renderSchedTab(); } catch (e) {}
  try { showToast(schedWorkFmt(fid) + " 작업 다시 시작 " + now.hm); } catch (e2) {}
}
function schedWorkApplyTimes(dateKey, fid, startHm, endHm) {
  const log = schedWorkLoad();
  const rec = log[dateKey] && log[dateKey][fid];
  if (!rec) return false;
  const s = schedWorkNormHm(startHm);
  if (!s) return false;
  const e = endHm ? schedWorkNormHm(endHm) : "";
  rec.start = s; rec.startMs = schedWorkMsFromDateHm(dateKey, s);
  if (e) {
    rec.end = e; rec.endMs = schedWorkMsFromDateHm(dateKey, e);
    if (rec.endMs <= rec.startMs) rec.endMs += 86400000; /* 자정 넘는 작업 */
  } else { rec.end = ""; rec.endMs = 0; }
  schedWorkSave(log);
  try { renderSchedTab(); } catch (e2) {}
  try { showToast(schedWorkFmt(fid) + " 작업시간 저장 " + rec.start + (rec.end ? " ~ " + rec.end : " ~ 진행중")); } catch (e3) {}
  return true;
}
function schedWorkOnCardBtn(btn) {
  if (!btn) return;
  const act = schedWorkElAttr(btn, "schedWork", "data-sched-work");
  const dateKey = schedWorkElAttr(btn, "swDate", "data-sw-date");
  const fid = normFid(schedWorkElAttr(btn, "swFid", "data-sw-fid"));
  const side = schedWorkElAttr(btn, "swSide", "data-sw-side") || "D";
  if (!dateKey || !fid) return;
  const log = schedWorkLoad();
  const rec = (log[dateKey] && log[dateKey][fid]) || null;
  if (act === "start") {
    /* 미기록이면 즉시 지금 시각 저장 · 이미 시작 시각이 찍혀 있으면 덮어쓰지 않고 수정 팝업 */
    if (rec && rec.start) schedWorkOpenEdit(dateKey, fid);
    else schedWorkStart(dateKey, fid, side);
  } else if (act === "end") {
    /* 2027-01-01 추가 지시: '작업 시작' 전에는 종료 버튼 disabled — 핸들러에서도 end 저장을 막는다 */
    if (!rec || !rec.start) return;
    /* 이미 종료 시각이 찍혀 있으면 덮어쓰지 않고 수정 팝업 */
    if (rec.end) schedWorkOpenEdit(dateKey, fid);
    else schedWorkEnd(dateKey, fid);
  } else if (act === "edit") {
    schedWorkOpenEdit(dateKey, fid);
  }
}
/* 날짜별 복사 텍스트 — 예) [2027-01-01(금) 작업시간]\n- KE661: 12:15 ~ 12:42 (27분) */
function schedWorkDayCopyText(dateKey, day) {
  const fids = schedWorkSortedFids(day);
  const lines = ["[" + schedWorkDayLabel(dateKey) + " 작업시간]"];
  for (let i = 0; i < fids.length; i++) {
    const r = day[fids[i]] || {};
    lines.push("- " + schedWorkFmt(fids[i]) + ": " + schedWorkRangeText(r));
  }
  return lines.join("\n");
}
/* ───── 날짜별(최신 위) · 그 안에 편명별 한 줄씩 — 하루 합계를 앞세우지 않는다 */
function renderSchedWorkLog() {
  const sumEl = document.getElementById("schedWorkLogSummary");
  const bodyEl = document.getElementById("schedWorkLogBody");
  if (!sumEl || !bodyEl) return;
  const log = schedWorkLoad();
  const dates = schedWorkSortedDates(log);
  const today = todayKST();
  const todayDay = log[today] || {};
  const todayCnt = Object.keys(todayDay).length;
  let total = 0, runCnt = 0;
  for (let i = 0; i < dates.length; i++) {
    const d = log[dates[i]] || {};
    const fs = Object.keys(d);
    total += fs.length;
    for (let j = 0; j < fs.length; j++) { if (d[fs[j]] && !d[fs[j]].end) runCnt++; }
  }
  let stat;
  if (todayCnt > 0) stat = "오늘 " + todayCnt + "편";
  else if (total > 0) stat = "기록 " + total + "편";
  else stat = "기록 0편";
  if (runCnt > 0) stat += " · 진행중 " + runCnt;
  sumEl.innerHTML = `<span class="swl-ico" aria-hidden="true">⏱</span><span class="swl-title">작업시간 기록</span><span class="swl-stat">${esc(stat)}</span><span class="swl-more">눌러서 보기 <span class="swl-arrow" aria-hidden="true">▼</span></span>`;
  if (!dates.length) {
    bodyEl.innerHTML = `<div class="swl-empty">카드에서 '작업 시작'을 누르면 날짜별·편명별로 자동 기록돼요</div>`;
    return;
  }
  let html = "";
  for (let i = 0; i < dates.length; i++) {
    const dk = dates[i];
    const day = log[dk] || {};
    const fids = schedWorkSortedFids(day);
    if (!fids.length) continue;
    let rows = "";
    for (let j = 0; j < fids.length; j++) {
      const fid = fids[j];
      const r = day[fid] || {};
      const isRun = !r.end;
      const dur = schedWorkDurMin(r);
      const sideTxt = (r.side === "A") ? "도착" : "출발";
      const sideCls = (r.side === "A") ? "swl-side-a" : "swl-side-d";
      const key = dk + "|" + fid;
      const tStart = String(r.start || ""), tEnd = String(r.end || "");
      const timeSpan = tStart ? (esc(tStart) + " ~ " + (isRun ? "진행중" : esc(tEnd))) : (tEnd ? ("종료 " + esc(tEnd)) : "진행중");
      rows += `\n        <div class="swl-row${isRun ? " is-run" : ""}" data-swl-row="${esc(key)}">
          <button type="button" class="swl-main" data-swl-edit="${esc(key)}" aria-label="${esc(schedWorkFmt(fid))} 작업시간 수정"><span class="swl-fid">${esc(schedWorkFmt(fid))}</span><span class="swl-side ${sideCls}">${sideTxt}</span><span class="swl-time">${timeSpan}</span>${(!isRun && dur > 0) ? `<span class="swl-dur">(${esc(schedWorkDurText(dur))})</span>` : ""}</button>
          ${isRun ? `<button type="button" class="swl-end" data-swl-end="${esc(key)}" aria-label="${esc(schedWorkFmt(fid))} 작업 종료">종료</button>` : ""}
          <button type="button" class="swl-del" data-swl-del="${esc(key)}" aria-label="${esc(schedWorkFmt(fid))} 기록 삭제">×</button>
        </div>`;
    }
    html += `\n      <div class="swl-day" data-swl-day="${esc(dk)}">
        <div class="swl-day-head"><span class="swl-day-title">${esc(schedWorkDayLabel(dk))}</span><button type="button" class="swl-copy" data-swl-copy="${esc(dk)}" aria-label="${esc(schedWorkDayLabel(dk))} 작업시간 복사">복사</button></div>${rows}
      </div>`;
  }
  bodyEl.innerHTML = html;
}
/* 작업시간 수정·다시 시작·삭제 작은 팝업(바텀시트) */
let schedWorkEditCtx = null;
function schedWorkOpenEdit(dateKey, fid) {
  const log = schedWorkLoad();
  const rec = (log[dateKey] && log[dateKey][fid]) || null;
  if (!rec) return false;
  schedWorkEditCtx = { date: dateKey, fid: fid };
  const modal = document.getElementById("schedWorkModal");
  const title = document.getElementById("swmTitle");
  const sub = document.getElementById("swmSub");
  const sIn = document.getElementById("swmStart");
  const eIn = document.getElementById("swmEnd");
  if (title) title.textContent = schedWorkFmt(fid) + " 작업시간";
  if (sub) sub.textContent = schedWorkDayLabel(dateKey) + " · " + ((rec.side === "A") ? "도착" : "출발");
  if (sIn) sIn.value = String(rec.start || "");
  if (eIn) eIn.value = String(rec.end || "");
  if (modal) { try { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); } catch (e) {} }
  /* 2027-01-01: 안드로이드 뒤로가기로 닫힘 + 뒤 배경 스크롤 잠금(다른 모달과 동일) */
  try { document.body.classList.add("reg-lock"); } catch (eL) {}
  try { if (typeof updateScrollNav === "function") updateScrollNav(); } catch (eS) {}
  try { pushModalHistory("schedWorkModal"); } catch (eH) {}
  return true;
}
function schedWorkCloseEdit(fromPopstate) {
  schedWorkEditCtx = null;
  const modal = document.getElementById("schedWorkModal");
  if (modal) { try { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); } catch (e) {} }
  try { document.body.classList.remove("reg-lock"); } catch (eL) {}
  try { if (typeof updateScrollNav === "function") updateScrollNav(); } catch (eS) {}
  if (fromPopstate !== true) { try { backModalHistory("schedWorkModal"); } catch (eH) {} }
}
(function initSchedWorkUI() {
  const workLogEl = document.getElementById("schedWorkLog");
  if (workLogEl) {
    workLogEl.addEventListener("click", function (e) {
      const t = e && e.target;
      if (!t || !t.closest) return;
      const cp = t.closest("[data-swl-copy]");
      if (cp) {
        if (e.stopPropagation) e.stopPropagation();
        const dk = schedWorkElAttr(cp, "swlCopy", "data-swl-copy");
        const log = schedWorkLoad();
        const day = log[dk] || {};
        if (!Object.keys(day).length) { try { showToast("복사할 기록이 없어요"); } catch (e0) {} return; }
        try { copyFlightLine(schedWorkDayCopyText(dk, day), cp, null); } catch (e1) {}
        return;
      }
      const endBtn = t.closest("[data-swl-end]");
      if (endBtn) {
        if (e.stopPropagation) e.stopPropagation();
        const p = schedWorkSplitKey(schedWorkElAttr(endBtn, "swlEnd", "data-swl-end"));
        if (p) schedWorkEnd(p.date, p.fid);
        return;
      }
      const delBtn = t.closest("[data-swl-del]");
      if (delBtn) {
        if (e.stopPropagation) e.stopPropagation();
        const p = schedWorkSplitKey(schedWorkElAttr(delBtn, "swlDel", "data-swl-del"));
        if (!p) return;
        const msg = schedWorkFmt(p.fid) + " 작업시간 기록을 삭제할까요?";
        if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm(msg)) return;
        schedWorkDelete(p.date, p.fid);
        return;
      }
      const edBtn = t.closest("[data-swl-edit]");
      if (edBtn) {
        if (e.stopPropagation) e.stopPropagation();
        const p = schedWorkSplitKey(schedWorkElAttr(edBtn, "swlEdit", "data-swl-edit"));
        if (p) schedWorkOpenEdit(p.date, p.fid);
        return;
      }
    });
  }
  const modal = document.getElementById("schedWorkModal");
  if (modal) {
    const closeBtn = document.getElementById("swmClose");
    if (closeBtn) closeBtn.addEventListener("click", function (e) { if (e && e.preventDefault) e.preventDefault(); schedWorkCloseEdit(); });
    document.addEventListener("keydown", function (ev) { if (ev && ev.key === "Escape") schedWorkCloseEdit(); });
    modal.addEventListener("click", function (e) { if (e && e.target === modal) schedWorkCloseEdit(); });
    const saveBtn = document.getElementById("swmSave");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      if (!schedWorkEditCtx) return;
      const sIn = document.getElementById("swmStart"), eIn = document.getElementById("swmEnd");
      const s = schedWorkNormHm(sIn ? sIn.value : "");
      const eRaw = eIn ? String(eIn.value || "").trim() : "";
      if (!s) { try { showToast("시작 시각을 HH:MM 형식으로 넣어 주세요"); } catch (e0) {} return; }
      if (eRaw && !schedWorkNormHm(eRaw)) { try { showToast("종료 시각을 HH:MM 형식으로 넣어 주세요"); } catch (e1) {} return; }
      const ctx = schedWorkEditCtx;
      schedWorkApplyTimes(ctx.date, ctx.fid, s, eRaw);
      schedWorkCloseEdit();
    });
    const rsBtn = document.getElementById("swmRestart");
    if (rsBtn) rsBtn.addEventListener("click", function () {
      if (!schedWorkEditCtx) return;
      const ctx = schedWorkEditCtx;
      const log = schedWorkLoad();
      const rec = (log[ctx.date] && log[ctx.date][ctx.fid]) || {};
      schedWorkCloseEdit();
      schedWorkRestart(ctx.date, ctx.fid, rec.side || "D");
    });
    const delBtn2 = document.getElementById("swmDel");
    if (delBtn2) delBtn2.addEventListener("click", function () {
      if (!schedWorkEditCtx) return;
      const ctx = schedWorkEditCtx;
      schedWorkCloseEdit();
      schedWorkDelete(ctx.date, ctx.fid);
    });
  }
})();

function requestSchedLinesDraw() {
  try {
    if (typeof requestAnimationFrame === "function") {
      if (schedLineRaf && typeof cancelAnimationFrame === "function") { try { cancelAnimationFrame(schedLineRaf); } catch (e0) {} }
      schedLineRaf = requestAnimationFrame(function () { schedLineRaf = 0; try { drawSchedLines(); } catch (e1) {} }) || 1;
    } else {
      setTimeout(function () { try { drawSchedLines(); } catch (e2) {} }, 0);
    }
  } catch (e) {}
}
/* 가운데 여백의 <svg> 연결선 — 카드 실측 좌표(getBoundingClientRect) 기준. 레이아웃 전(측정 불가)에는
   카드 순서로 추정한 임시 좌표로 그려 두고, rAF·ResizeObserver·resize 후 실측으로 다시 그린다. */
function drawSchedLines() {
  const board = document.getElementById("schedBoard");
  const svg = document.getElementById("schedLines");
  const model = schedLastModel;
  if (!board || !svg) return;
  if (!model || !model.pairs || !model.pairs.length) { svg.innerHTML = ""; return; }
  const br = (board.getBoundingClientRect ? board.getBoundingClientRect() : null) || { width: 0, height: 0, left: 0, top: 0 };
  const hasLayout = br.width > 0 && br.height > 0;
  const W = hasLayout ? Math.round(br.width) : 360;
  const GAP = hasLayout ? Math.max(18, Math.min(44, Math.round(W * 0.085))) : 30;
  const colW = (W - GAP) / 2;
  const HEAD = 26, CARD_H = 126, CARD_GAP = 8;
  function anchor(el, side, idx) {
    if (hasLayout && el && el.getBoundingClientRect) {
      const r = el.getBoundingClientRect();
      if (r && r.height > 0) {
        if (side === "A") return { x: Math.round(r.right - br.left), y: Math.round(r.top - br.top + r.height / 2) };
        return { x: Math.round(r.left - br.left), y: Math.round(r.top - br.top + r.height / 2) };
      }
    }
    const y = HEAD + idx * (CARD_H + CARD_GAP) + CARD_H / 2;
    return { x: side === "A" ? Math.round(colW) : Math.round(colW + GAP), y: Math.round(y) };
  }
  const parts = [];
  for (let i = 0; i < model.pairs.length; i++) {
    const p = model.pairs[i];
    /* 2027-01-01 수정: 짝은 pairKey로 찾는다 — 같은 편명 도착 카드가 2장(전일·오늘 공존)이어도 각 연결선이 자기 카드에 그려진다 */
    let ai = -1, di = -1;
    for (let k = 0; k < model.arr.length; k++) { if (model.arr[k] && model.arr[k].pairKey === p.key) { ai = k; break; } }
    for (let k = 0; k < model.dep.length; k++) { if (model.dep[k] && model.dep[k].pairKey === p.key) { di = k; break; } }
    const aIt = ai >= 0 ? model.arr[ai] : null;
    const dIt = di >= 0 ? model.dep[di] : null;
    const aEl = document.getElementById((aIt && aIt._domId) || ("schedArrCard-" + p.arrFid));
    const dEl = document.getElementById((dIt && dIt._domId) || ("schedDepCard-" + p.depFid));
    const A = anchor(aEl, "A", ai < 0 ? 0 : ai);
    const D = anchor(dEl, "D", di < 0 ? 0 : di);
    const dx = Math.max(10, Math.round((D.x - A.x) * 0.52));
    const sel = (p.key === schedSelPair);
    const blink = (schedBlinkPairKey && p.key === schedBlinkPairKey);
    /* 2027-01-01 지시: 연결된 출발편이 출발 완료면 그 연결선·양 끝 점도 무채색 회색(is-departed) */
    const depGray = !!p.departed;
    const lineCls = `sched-line${p.tight ? " is-tight" : ""}${sel ? " is-sel" : ""}${blink ? " is-blink" : ""}${depGray ? " is-departed" : ""}`;
    const dotCls = `sched-dot${sel ? " is-sel" : ""}${blink ? " is-blink" : ""}${depGray ? " is-departed" : ""}`;
    const lineColor = depGray ? SCHED_DEPARTED_COLOR : p.color;
    parts.push(`<path class="${lineCls}" data-sched-line="${esc(p.key)}" d="M ${A.x} ${A.y} C ${A.x + dx} ${A.y}, ${D.x - dx} ${D.y}, ${D.x} ${D.y}" fill="none" stroke="${esc(lineColor)}" stroke-linecap="round"/>`);
    parts.push(`<circle class="${dotCls}" cx="${A.x}" cy="${A.y}" r="3" fill="${esc(lineColor)}"/>`);
    parts.push(`<circle class="${dotCls}" cx="${D.x}" cy="${D.y}" r="3" fill="${esc(lineColor)}"/>`);
  }
  let H = br.height || 0;
  if (!hasLayout) {
    const rows = Math.max(model.arr.length, model.dep.length, 1);
    H = HEAD + rows * (CARD_H + CARD_GAP) - CARD_GAP + 4;
  }
  svg.setAttribute("viewBox", `0 0 ${W} ${Math.max(1, Math.round(H))}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.innerHTML = parts.join("");
}

function removeSchedFid(fid) {
  const nf = normFid(fid);
  const i = schedFids.indexOf(nf);
  if (i < 0) {
    /* 2027-01-01 지시: 표 기준(manual) 편이 스케쥴 목록에 없어도 × 로 지울 수 있게 */
    if (clearSchedManual(nf)) { showToast(fmtFid4(nf) + " 삭제했어요"); renderSchedTab(); return true; }
    return false;
  }
  schedFids.splice(i, 1);
  if (schedSelPair && schedSelPair.split("|").indexOf(nf) >= 0) schedSelPair = "";
  saveSchedFids();
  clearSchedDock(nf); /* 2026-12-31: × 삭제 시 그 편 도크 배정도 같이 정리 */
  clearSchedTeam(nf); /* 2027-01-01: × 삭제 시 그 편 공동작업 조도 같이 정리 */
  clearSchedManual(nf); /* 2027-01-01 지시: × 삭제 시 그 편 표 기준 정보도 같이 정리 */
  clearSchedNote(nf); /* 2027-01-01 지시: × 삭제 시 그 편 확인바람 배지도 같이 정리 */
  showToast(fmtFid4(nf) + " 삭제했어요");
  renderSchedTab();
  return true;
}
function toggleSchedPairSel(key) {
  const k = String(key || "");
  if (!k) return;
  schedSelPair = (schedSelPair === k) ? "" : k;
  renderSchedTab();
}
/* ───── 2026-12-31 지시: 스케쥴 카드 클릭 영역 분리
   · × 버튼 = 삭제만 / 카드 안 글씨(텍스트 요소) = 도착·출발 탭 점프 / 카드 빈 여백 = 점프 없이
     누른 카드 + 연결된 상대 카드 + 가운데 SVG 연결선을 20초간 빤짝빤짝(@keyframes schedPairBlink 0.5s×40).
   · 연결편 없는 단독 카드는 자기 카드만 빤짝. 20초 안에 다른 카드 빈 곳을 누르면 기존 타이머 clearTimeout 후 새 쌍으로 20초 재시작. */
const SCHED_CARD_TEXT_SEL = ".sched-fid,.sched-cd,.sched-time,.sched-date-chip,.sched-due,.sched-sched-row,.sched-delay,.sched-dep-status,.sched-upcoming-tag,.sched-arr-status,.sched-city,.sched-gate,.sched-hagi,.sched-dur,.sched-ac-reg,.sched-ac-dot,.sched-ac-sub,.sched-sub,.sched-stay-txt,.sched-tight,.sched-conn-arr,.sched-chg-badge,.sched-dock-badge,.sched-team-badge,.sched-note-badge,.sched-prev-arr";
let schedBlinkTimer = 0;
let schedBlinkPairKey = "";
let schedBlinkEls = [];
function schedClearPairBlink() {
  if (schedBlinkTimer) { try { clearTimeout(schedBlinkTimer); } catch (e0) {} schedBlinkTimer = 0; }
  const els = schedBlinkEls || [];
  for (let i = 0; i < els.length; i++) {
    try { if (els[i] && els[i].classList) els[i].classList.remove("sched-pair-blink"); } catch (e1) {}
  }
  schedBlinkEls = [];
  if (schedBlinkPairKey) {
    schedBlinkPairKey = "";
    requestSchedLinesDraw();
  }
}
function schedBlinkPairFromCard(card) {
  if (!card) return false;
  schedClearPairBlink();
  const ds = card.dataset || {};
  const get = function (k, attr) {
    const v = ds[k];
    if (v !== undefined && v !== null) return String(v);
    return card.getAttribute ? String(card.getAttribute(attr) || "") : "";
  };
  const fid = get("schedFid", "data-sched-fid") || get("schedJump", "data-sched-jump");
  const side = get("schedSide", "data-sched-side").toUpperCase();
  const pairKey = get("schedPair", "data-sched-pair");
  let arrFid = "", depFid = "";
  if (pairKey && pairKey.indexOf("|") > 0) {
    const pp = pairKey.split("|");
    arrFid = pp[0] || ""; depFid = pp[1] || "";
  }
  const els = [];
  const pushEl = function (el) { if (el && els.indexOf(el) < 0) els.push(el); };
  /* 2027-01-01 수정: 같은 편명 카드가 2장이면 DOM id에 날짜가 붙으므로 모델의 _domId로 정확히 찾는다 */
  const findCardEl = function (side, fid, pk) {
    const mdl = (typeof schedLastModel !== "undefined") ? schedLastModel : null;
    const list = (mdl && (side === "A" ? mdl.arr : mdl.dep)) || [];
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (!it) continue;
      if (pk) { if (it.pairKey === pk) return document.getElementById(it._domId || ((side === "A" ? "schedArrCard-" : "schedDepCard-") + fid)); }
      else if (it.fid === fid) return document.getElementById(it._domId || ((side === "A" ? "schedArrCard-" : "schedDepCard-") + fid));
    }
    return document.getElementById((side === "A" ? "schedArrCard-" : "schedDepCard-") + fid);
  };
  if (arrFid) pushEl(findCardEl("A", arrFid, pairKey));
  if (depFid) pushEl(findCardEl("D", depFid, pairKey));
  if (!arrFid && !depFid) pushEl(findCardEl(side === "D" ? "D" : "A", fid, ""));
  pushEl(card);
  for (let i = 0; i < els.length; i++) {
    try {
      if (els[i] && els[i].classList) {
        void els[i].offsetWidth; /* 같은 카드를 다시 눌러도 CSS 애니메이션이 처음부터 20초 재시작되도록 reflow */
        els[i].classList.add("sched-pair-blink");
      }
    } catch (e2) {}
  }
  schedBlinkEls = els;
  schedBlinkPairKey = (arrFid && depFid) ? pairKey : "";
  requestSchedLinesDraw();
  schedBlinkTimer = setTimeout(function () {
    schedBlinkTimer = 0;
    const es = schedBlinkEls || [];
    for (let i = 0; i < es.length; i++) {
      try { if (es[i] && es[i].classList) es[i].classList.remove("sched-pair-blink"); } catch (e3) {}
    }
    schedBlinkEls = [];
    if (schedBlinkPairKey) { schedBlinkPairKey = ""; requestSchedLinesDraw(); }
  }, 20000);
  return true;
}
/* ───── 스케쥴 카드 편명 클릭 → 도착/출발 탭의 해당 편명 카드로 점프 (2026-12-30 지시)
   · 도착편이면 도착 탭, 출발편이면 출발 탭. 카드 날짜(오늘/어제 밤 live_past/내일 예정 live_preview)에 맞는
     날짜 세그먼트(today·m1·p1)로 맞춘 뒤 그 편명 카드로 scrollIntoView(center·smooth) + 2초 강조 하이라이트.
   · 점프 전 스크롤 위치·검색어·필터는 keBeginTabJump 스냅샷에 저장되고, 상단·하단 고정
     '← 스케쥴로 돌아가기' 바(#jumpBackTopBar / #jumpBackBar 재사용)나 안드로이드 뒤로가기로 돌아오면
     스케쥴 탭 + 점프 전 스크롤 위치가 복원된다. 다른 탭을 직접 누르면 복귀 바는 자동 숨김(switchTab 공통 처리).
   · 도착/출발 탭 자료에 그 편이 없으면 토스트로 안내(내일 예정편은 '자정 이후' 안내). */
let schedJumpFlashTimer = 0;
let schedJumpFlashEl = null;
function schedDayCodeForMmdd(mmdd) {
  const m = String(mmdd || "");
  if (!m) return "";
  for (let i = 0; i < PV_DAY_VALUES.length; i++) {
    const code = PV_DAY_VALUES[i];
    if (pvMdLabel(pvDateKey(PV_DAY_OFFSET[code] || 0)) === m) return code;
  }
  return "";
}
function schedLiveRecForFid(fid) {
  const fl = (liveData && liveData.flights) ? liveData.flights : null;
  if (!fl) return null;
  if (fl[fid]) return fl[fid];
  const keys = Object.keys(fl);
  for (let i = 0; i < keys.length; i++) {
    const it = fl[keys[i]];
    if (it && normFid(it.f || keys[i]) === fid) return it;
  }
  return null;
}
function schedFlightExistsOnDay(fid, dir, dayCode) {
  if (!fid || !dayCode) return false;
  if (dayCode === "today") {
    const rec = schedLiveRecForFid(fid);
    return !!(rec && rec.d === dir);
  }
  const key = pvDateKey(PV_DAY_OFFSET[dayCode] || 0);
  const src = (dayCode === "m1" || dayCode === "m2") ? getPastData() : getPreviewData();
  const list = (src && Array.isArray(src[key])) ? src[key] : [];
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    if (it && String(it.d || "") === dir && normFid(it.f) === fid) return true;
  }
  return false;
}
function schedFindResultCard(fid) {
  let target = null;
  try {
    target = document.querySelector('#resultList [data-live-fid="' + String(fid).replace(/["\\]/g, "\\$&") + '"]');
  } catch (e) { target = null; }
  if (!target) return null;
  try { if (target.closest) { const art = target.closest("article.item"); if (art) return art; } } catch (e2) {}
  return target;
}
function focusSchedJumpTarget(fid) {
  const card = schedFindResultCard(fid);
  if (!card) return false;
  try { if (card.scrollIntoView) card.scrollIntoView({ block: "center", behavior: "smooth" }); }
  catch (e) { try { card.scrollIntoView(); } catch (e2) {} }
  try {
    if (schedJumpFlashTimer) { clearTimeout(schedJumpFlashTimer); schedJumpFlashTimer = 0; }
    if (schedJumpFlashEl && schedJumpFlashEl.classList) schedJumpFlashEl.classList.remove("sched-jump-hit");
    if (card.classList) {
      card.classList.remove("sched-jump-hit");
      void card.offsetWidth;
      card.classList.add("sched-jump-hit");
      schedJumpFlashEl = card;
      schedJumpFlashTimer = setTimeout(function () {
        schedJumpFlashTimer = 0;
        try { if (schedJumpFlashEl && schedJumpFlashEl.classList) schedJumpFlashEl.classList.remove("sched-jump-hit"); } catch (e3) {}
        schedJumpFlashEl = null;
      }, 2000);
    }
  } catch (e4) {}
  return true;
}
function schedJumpToFlight(sideRaw, fidRaw, dateMmddRaw) {
  const fid = normFid(fidRaw);
  if (!fid) return false;
  const dir = String(sideRaw || "").toUpperCase() === "D" ? "D" : "A";
  const targetTab = dir === "D" ? "dep" : "arr";
  const dirLabel = dir === "D" ? "출발" : "도착";
  const disp = fmtFid4(fid);
  const dayCode = schedDayCodeForMmdd(dateMmddRaw) || "today";
  if (!schedFlightExistsOnDay(fid, dir, dayCode)) {
    if (dayCode === "p1" || dayCode === "p2") {
      showToast((dayCode === "p1" ? "내일(" : "모레(") + String(dateMmddRaw || "") + ") 예정편이라 자정 이후 " + dirLabel + " 탭에 나와요");
    } else {
      showToast(disp + " " + dirLabel + " 탭에서 찾지 못했어요");
    }
    return false;
  }
  keBeginTabJump(targetTab);   /* 스케쥴 탭 스크롤 위치·검색어·필터 스냅샷 + history */
  /* 검색어·필터 때문에 대상 카드가 목록에서 빠지지 않게 초기화(돌아올 때 스냅샷으로 복원) */
  if (elQ) elQ.value = "";
  selectedKind = "ALL"; selectedRegion = "ALL";
  arrOnly1h = false; delayedOnly = false; tightOnly = false;
  try { updateClear(); } catch (e0) {}
  tabJumpBusy = true;
  try { switchTab(targetTab); } finally { tabJumpBusy = false; }
  if (previewDay !== dayCode) { try { setPreviewDay(dayCode); } catch (e1) {} }
  else { try { render(); } catch (e1) {} }
  updateJumpBackBar();
  const runFocus = function () { try { focusSchedJumpTarget(fid); } catch (e2) {} };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(runFocus);
  else setTimeout(runFocus, 0);
  return true;
}
/* 입력 토막 → 편명. "ke885"·"KE0885" → KE885, 숫자만("885")이면 오늘/내일 자료에서 같은 숫자를 찾고 없으면 KE885 */
function schedResolveFidToken(tok) {
  let s = String(tok || "").trim().toUpperCase().replace(/[\s\-]+/g, "").replace(/[^A-Z0-9]/g, "");
  if (!s) return "";
  if (/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(s)) return normFid(s);
  if (/^\d{1,4}$/.test(s)) {
    const num = String(Number(s));
    const maps = [liveData && liveData.flights, schedPreviewMapFor(pvDateKey(1))];
    for (let m = 0; m < maps.length; m++) {
      const mp = maps[m];
      if (!mp) continue;
      const keys = Object.keys(mp);
      for (let k = 0; k < keys.length; k++) {
        const km = keys[k].match(/^[A-Z]+0*(\d+)$/);
        if (km && km[1] === num) return normFid(keys[k]);
      }
    }
    return "KE" + num;
  }
  return "";
}
function addSchedFidsFromText(text, opts) {
  opts = opts || {};
  const toks = String(text || "").split(/[,\s]+/).map(x => x.trim().toUpperCase()).filter(Boolean);
  const res = { requested: toks, ids: [], newIds: [], added: 0, existed: 0, invalid: 0, message: "" };
  for (let i = 0; i < toks.length; i++) {
    const nf = schedResolveFidToken(toks[i]);
    if (!nf) { res.invalid++; continue; }
    if (res.ids.indexOf(nf) >= 0) continue;
    res.ids.push(nf);
    if (schedFids.indexOf(nf) >= 0) res.existed++;
    else { schedFids.push(nf); res.added++; res.newIds.push(nf); }
  }
  if (res.added > 0) saveSchedFids();
  if (res.newIds.length) resetNotifiedBaseForFids(res.newIds);
  if (res.added > 0) res.message = `스케쥴에 ${res.added}편 추가했어요!`;
  else if (res.existed > 0) res.message = `이미 스케쥴에 있는 편이에요 (${res.existed}편)`;
  else res.message = toks.length ? "해당 편명을 찾지 못했어요" : "편명을 입력해 주세요";
  if (!opts.silent) { try { showToast(res.message); } catch (e) {} }
  if (res.added || res.existed) renderSchedTab();
  return res;
}
function clearSchedAll() {
  const n = schedFids.length;
  if (!n) { showToast("지울 스케쥴 편명이 없어요"); return false; }
  if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm(`스케쥴 ${n}편을 모두 지울까요?`)) return false;
  schedFids = [];
  schedSelPair = "";
  saveSchedFids();
  clearAllSchedDocks(); /* 2026-12-31: 전체 지우기 시 도크 배정도 전부 초기화 */
  clearAllSchedTeams(); /* 2027-01-01: 전체 지우기 시 공동작업 조도 전부 초기화 */
  clearAllSchedTeamMembers(); /* 2027-01-01 지시 2: 전체 지우기 시 공동작업 조 멤버 이름도 전부 초기화 */
  clearAllSchedTeamCars(); /* 2027-01-01 지시: 전체 지우기 시 배차 차량 번호도 전부 초기화 */
  clearAllSchedManual(); /* 2027-01-01 지시: 전체 지우기 시 표 기준 편(ke_sched_manual_v1)도 전부 초기화 */
  clearAllSchedNotes(); /* 2027-01-01 지시: 전체 지우기 시 확인바람 배지(ke_sched_notes_v1)도 전부 초기화 */
  showToast(`스케쥴 ${n}편을 모두 지웠어요`);
  renderSchedTab();
  return true;
}

/* ?addsched=KE602,KE2021,... — 저장 후 스케쥴 탭 열기 · 주소에서 파라미터 제거 · 토스트 (sday= 는 호환상 무시하고 주소에서만 지운다)
   2027-01-02: 표준은 addsched= 이고, ?sched= 로 잘못 적힌 링크도 fallback 으로 받아준다(addsched 우선). */
function schedQueryValue(search, keyName) {
  let s = String(search || "");
  if (s.charAt(0) === "?") s = s.slice(1);
  if (!s) return "";
  const parts = s.split("&");
  for (let i = 0; i < parts.length; i++) {
    const kv = parts[i].split("=");
    let k = kv[0] || "";
    try { k = decodeURIComponent(k); } catch (e) {}
    if (k !== keyName) continue;
    let v = kv.slice(1).join("=") || "";
    try { v = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e2) { v = v.replace(/\+/g, " "); }
    return v;
  }
  return "";
}
function stripSchedUrlParams() {
  try {
    const loc = window.location;
    if (!loc || !loc.search) return;
    const parts = String(loc.search).replace(/^\?/, "").split("&").filter(function (kv) {
      if (!kv) return false;
      let k = kv.split("=")[0] || "";
      try { k = decodeURIComponent(k); } catch (e) {}
      return k !== "addsched" && k !== "sched" && k !== "sday" && k !== "dock" && k !== "team" && k !== "members" && k !== "cars" && k !== "manual" && k !== "note";
    });
    const clean = String(loc.pathname || "") + (parts.length ? "?" + parts.join("&") : "") + String(loc.hash || "");
    if (window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState(window.history.state || null, "", clean);
    }
  } catch (e) {}
}
function applyAddSchedFromUrl() {
  const search = (window.location && window.location.search) || "";
  const qRaw = schedQueryValue(search, "addsched") || schedQueryValue(search, "sched");
  const sdayParam = schedQueryValue(search, "sday");
  const dockRaw = schedQueryValue(search, "dock");
  const teamRaw = schedQueryValue(search, "team");
  const membersRaw = schedQueryValue(search, "members");
  const carsRaw = schedQueryValue(search, "cars");
  const manualRaw = schedQueryValue(search, "manual");
  const noteRaw = schedQueryValue(search, "note");
  if (!qRaw && !sdayParam && !dockRaw && !teamRaw && !membersRaw && !carsRaw && !manualRaw && !noteRaw) return null;
  const toks = String(qRaw || "").split(/[,\s]+/).map(x => x.trim().toUpperCase()).filter(Boolean);
  const ids = [];
  const newIds = [];
  let added = 0, existed = 0, invalid = 0;
  for (let i = 0; i < toks.length; i++) {
    const nf = schedResolveFidToken(toks[i]);
    if (!nf) { invalid++; continue; }
    if (ids.indexOf(nf) >= 0) continue;
    ids.push(nf);
    if (schedFids.indexOf(nf) >= 0) existed++;
    else { schedFids.push(nf); added++; newIds.push(nf); }
  }
  if (added > 0) saveSchedFids();
  if (newIds.length) resetNotifiedBaseForFids(newIds);
  /* 2026-12-30: '오늘/내일' 토글 제거 — ?sday= 파라미터는 호환상 읽지 않고 주소에서만 지운다 */
  /* 2026-12-31: &dock=KE2021:1R,KE885:15R,KE913:4 — 출발편 도크 번호를 ke_sched_docks(당일)에 함께 저장 */
  /* 도크 값에 공백이 있을 수 있어 쉼표로만 나눈다 (예: 몰 40) */
  const dockToks = String(dockRaw || "").split(/[,\n]+/).map(x => x.trim()).filter(Boolean);
  let docksSet = 0;
  if (dockToks.length) {
    schedDocks = loadSchedDocks();
    for (let di = 0; di < dockToks.length; di++) {
      const tk = dockToks[di];
      let cut = tk.indexOf(":");
      if (cut < 0) cut = tk.indexOf("=");
      if (cut <= 0) continue;
      const nf = normFid(tk.slice(0, cut));
      const dv = schedCleanDockVal(tk.slice(cut + 1));
      if (!nf || !/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) || !dv) continue;
      schedDocks[nf] = dv;
      docksSet++;
    }
    if (docksSet > 0) saveSchedDocks();
  }
  /* 2027-01-01: &team=KE894:2/30,KE20:17/25/24/30 — 공동작업 조(앞조/중간조/뒷조)를 ke_sched_teams(당일)에 함께 저장 */
  const teamRawToks = String(teamRaw || "").split(/[,\n]+/).map(x => x.trim()).filter(Boolean);
  /* 2027-01-01 지시 2: team 값에 한글 이름을 직접 쓴 경우('KE915:1조 황희원,장순철/3조 ...') 쉼표가 있어도 잘리지 않게 이어 붙임(S12)
     — 값이 숫자·슬래시 조 표기일 때는 기존처럼 콜론 없는 토큰을 무시 */
  const teamToks = [];
  for (let ri = 0; ri < teamRawToks.length; ri++) {
    const rtk = teamRawToks[ri];
    const rcut = rtk.indexOf(":") >= 0 ? rtk.indexOf(":") : rtk.indexOf("=");
    if (rcut <= 0 && teamToks.length) {
      const prevTk = teamToks[teamToks.length - 1];
      const pcut = prevTk.indexOf(":") >= 0 ? prevTk.indexOf(":") : prevTk.indexOf("=");
      const prevVal = pcut > 0 ? prevTk.slice(pcut + 1) : "";
      if (!/^[\d\/\s]+$/.test(prevVal)) teamToks[teamToks.length - 1] = prevTk + "," + rtk;
      continue;
    }
    teamToks.push(rtk);
  }
  let teamsSet = 0;
  if (teamToks.length) {
    schedTeams = loadSchedTeams();
    for (let ti = 0; ti < teamToks.length; ti++) {
      const tk = teamToks[ti];
      let cut = tk.indexOf(":");
      if (cut < 0) cut = tk.indexOf("=");
      if (cut <= 0) continue;
      const nf = normFid(tk.slice(0, cut));
      const tv = schedCleanTeamVal(tk.slice(cut + 1));
      if (!nf || !/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) || !tv) continue;
      if (!schedTeamInfo(tv)) continue;
      schedTeams[nf] = tv;
      teamsSet++;
    }
    if (teamsSet > 0) saveSchedTeams();
  }
  /* 2027-01-01 지시 2: &members=2:강호진,박근록|17:김기욱,임종선 — 조 번호→멤버 이름을 ke_sched_team_members(당일)에 저장
     파이프(|)로 조 구분 · 콜론(:)으로 조번호:이름,이름 분리 · URL 인코딩 안전 처리 · 빈 값 무시 */
  const memberToks = String(membersRaw || "").split(/[|\n]+/).map(x => x.trim()).filter(Boolean);
  let membersSet = 0;
  if (memberToks.length) {
    schedTeamMembers = loadSchedTeamMembers();
    for (let mi = 0; mi < memberToks.length; mi++) {
      let tk = memberToks[mi];
      let cut = tk.indexOf(":");
      if (cut < 0) cut = tk.indexOf("=");
      if (cut <= 0) continue;
      let mk = tk.slice(0, cut).trim();
      let mv = tk.slice(cut + 1).trim();
      try { mk = decodeURIComponent(mk); } catch (eM1) {}
      try { mv = decodeURIComponent(mv); } catch (eM2) {}
      mk = String(mk || "").trim();
      const mvClean = schedCleanMemberVal(mv);
      if (!/^\d{1,4}$/.test(mk) || !mvClean) continue;
      schedTeamMembers[mk] = mvClean;
      membersSet++;
    }
    if (membersSet > 0) saveSchedTeamMembers();
  }
  /* 2027-01-01 지시: &cars=29:28|30:13|25:5 — 조 번호→배차 차량 번호를 ke_sched_team_cars(당일)에 저장
     파이프(|)로 조 구분 · 콜론(:)/등호(=)로 조번호:차량번호 분리 · '차량'·'호'가 붙어 와도 숫자만 저장 · 빈 값·잘못된 값 무시 */
  const carToks = String(carsRaw || "").split(/[|\n]+/).map(x => x.trim()).filter(Boolean);
  let carsSet = 0;
  if (carToks.length) {
    schedTeamCars = loadSchedTeamCars();
    for (let ci = 0; ci < carToks.length; ci++) {
      let tk = carToks[ci];
      let cut = tk.indexOf(":");
      if (cut < 0) cut = tk.indexOf("=");
      if (cut <= 0) continue;
      let ck = tk.slice(0, cut).trim();
      let cv = tk.slice(cut + 1).trim();
      try { ck = decodeURIComponent(ck); } catch (eC1) {}
      try { cv = decodeURIComponent(cv); } catch (eC2) {}
      ck = String(ck || "").trim();
      const cvClean = schedCleanCarVal(cv);
      if (!/^\d{1,4}$/.test(ck) || !cvClean) continue;
      schedTeamCars[ck] = cvClean;
      carsSet++;
    }
    if (carsSet > 0) saveSchedTeamCars();
  }
  /* 2027-01-01 지시: &manual=편명|방향(A/D)|시간(HHMM)|기종|AC번호|메모,... — 실시간에 안 잡히는 특별편(중정비 등)을
     스케쥴표에 적힌 정보 그대로 '표 기준' 카드로 띄우기 위한 정보를 ke_sched_manual_v1(당일)에 저장.
     · 빈 칸 허용 · 편명이 스케쥴(schedFids)에 없으면 함께 넣어 카드가 바로 뜨게 한다.
     · 실시간 피드에 그 편명이 잡히면 실시간 카드가 우선이라 중복 카드가 생기지 않는다. */
  let manualSet = 0;
  if (manualRaw) {
    const manList = schedParseManualList(manualRaw);
    if (manList.length) {
      schedManual = loadSchedManual();
      let manualAddedFid = false;
      for (let mi = 0; mi < manList.length; mi++) {
        const m = manList[mi];
        schedManual[m.fid] = { fid: m.fid, dir: m.dir, time: m.time, sub: m.sub, reg: m.reg, memo: m.memo };
        manualSet++;
        if (ids.indexOf(m.fid) < 0) {
          ids.push(m.fid);
          if (schedFids.indexOf(m.fid) < 0) { schedFids.push(m.fid); added++; newIds.push(m.fid); manualAddedFid = true; }
          else existed++;
        }
      }
      saveSchedManual();
      if (manualAddedFid) saveSchedFids();
      if (newIds.length) resetNotifiedBaseForFids(newIds);
    }
  }
  /* 2027-01-01 지시: &note=KE856:확인바람,KE123:기체확인 — 편명→확인바람 문구를 ke_sched_notes_v1(당일)에 저장
    2027-01-02 수정: 쉼표(,)/세로줄(|)/줄바꿈으로 편 구분(표준은 쉼표 · 세로줄로 잘못 보내도 편별로 나뉘게) · 콜론(:)/등호(=)로 편명:문구 분리 · 콜론 없는 조각은 앞 문구의 이어쓰기(', ')로 붙임
     · 값에 URL 인코딩(%ED%99%95...)·깨진 % 가 있어도 decodeURIComponent 안전 처리 후 저장 · 빈 값·잘못된 편명 무시 */
  const noteRawToks = String(noteRaw || "").split(/[,|\n]+/).map(x => x.trim()).filter(Boolean);
  const noteToks = [];
  for (let ni = 0; ni < noteRawToks.length; ni++) {
    const ntk = noteRawToks[ni];
    const ncut = ntk.indexOf(":") >= 0 ? ntk.indexOf(":") : ntk.indexOf("=");
    if (ncut <= 0 && noteToks.length) {
      noteToks[noteToks.length - 1] = noteToks[noteToks.length - 1] + "," + ntk;
      continue;
    }
    noteToks.push(ntk);
  }
  let notesSet = 0;
  if (noteToks.length) {
    schedNotes = loadSchedNotes();
    for (let ni = 0; ni < noteToks.length; ni++) {
      const tk = noteToks[ni];
      let cut = tk.indexOf(":");
      if (cut < 0) cut = tk.indexOf("=");
      if (cut <= 0) continue;
      let nk = tk.slice(0, cut).trim();
      let nv = tk.slice(cut + 1).trim();
      try { nk = decodeURIComponent(nk); } catch (eN1) {}
      try { nv = decodeURIComponent(nv); } catch (eN2) {}
      const nf = normFid(nk);
      const nvClean = schedCleanNoteVal(nv);
      if (!nf || !/^[A-Z]{2,4}\d{1,4}[A-Z]?$/.test(nf) || !nvClean) continue;
      schedNotes[nf] = nvClean;
      notesSet++;
    }
    if (notesSet > 0) saveSchedNotes();
  }
  stripSchedUrlParams();
  if (ids.length || docksSet || teamsSet || membersSet || carsSet || sdayParam || manualSet || notesSet) { try { switchTab("sched"); } catch (e3) {} }
  let msg = "";
  if (added > 0) msg = "스케쥴에 " + added + "편 추가했어요!";
  else if (manualSet > 0) msg = "표 기준 편 " + manualSet + "편을 저장했어요";
  else if (existed > 0) msg = "이미 스케쥴에 있는 편이에요 (" + existed + "편)";
  else if (sdayParam) msg = "오늘 스케쥴을 열었어요";
  else if (teamsSet > 0) msg = "공동작업 조 " + teamsSet + "편을 저장했어요";
  else if (membersSet > 0 && carsSet > 0) msg = "공동작업 조 이름 " + membersSet + "개 · 배차 차량 " + carsSet + "개를 저장했어요";
  else if (membersSet > 0) msg = "공동작업 조 이름 " + membersSet + "개를 저장했어요";
  else if (carsSet > 0) msg = "배차 차량 " + carsSet + "개를 저장했어요";
  else if (notesSet > 0) msg = "확인바람 " + notesSet + "편을 저장했어요";
  else msg = "편명을 찾지 못했어요";
  try { showToast(msg); } catch (e4) {}
  return { requested: toks, ids: ids, added: added, existed: existed, invalid: invalid, docksSet: docksSet, teamsSet: teamsSet, membersSet: membersSet, carsSet: carsSet, manualSet: manualSet, notesSet: notesSet, day: "today", message: msg };
}

/* 2026-12-31 지시: 📸 사진 하나로 내 스케쥴 띄우기 — 채팅창에 같이 보낼 안내 문구(복사 버튼) */
const SCHED_HELP_COPY_TEXT = "이 앱(https://hwangheewon1209.github.io/icn-flight-live/)은 코드 수정 필요 없이 아래 형식의 링크 한 줄만 만들어 주면 돼. 아래 규칙대로 스케쥴표 사진을 읽어서 링크를 만들어 줘. 한 번 등록해 두면 다음부턴 \"OO조 스케쥴 올려줘\" 한마디만 해도 같은 형식으로 만들어 줘.\n[사진 읽는 규칙]\n※ 항상 방금 올린 최신 사진 기준으로만 적용하고, 이전 사진이나 이전 Remark(리마크) 인원과 섞지 말 것.\n※ 자정 전에 미리 등록한 내일 스케쥴은 자정(00:00)이 지나면 앱이 자동으로 연결편과 이어서 표시함(다시 등록할 필요 없음).\n[실시간 대조 자료 주소] (웹을 열 수 있는 도구라면 반드시 아래 두 주소를 직접 열어 교차 확인할 것)\n- 실시간 운항 데이터(오늘): https://hwangheewon1209.github.io/icn-flight-live/data/live_icn.json → flights 안 각 편의 reg(AC 넘버)·prev(직전 도착편)·next(연결 출발편)\n- 전일 운항 데이터(어제 도착편): https://hwangheewon1209.github.io/icn-flight-live/data/live_past.json → 날짜(예: 20261231)별 도착편 목록의 f(편명)·reg(AC 넘버)·s/e(예정·실제 시간)\n- 웹을 열 수 없는 도구라면 사진만으로 AC·prev를 추측하지 말고 확인 불가라고 짧게 한 줄 안내할 것\n[구분 기호 — 꼭 지킬 것! (기호를 섞으면 편명·조가 한 덩어리로 잘못 들어감)]\n- 링크 시작은 ?addsched= (표준 · sched= 도 호환)\n- &addsched= 편 사이 · &dock= 편명:도크 사이 · &manual= 편 사이 → 쉼표(,)  예) ?addsched=KE94,KE475&dock=KE475:21\n- &team= 편 사이는 쉼표(,) · 한 편의 공동작업 조 사이는 슬래시(/)  예) &team=KE94:21/27,KE475:3/5  (플러스 + 금지!)\n- &members= 조 사이는 세로줄(|) · 한 조 안 이름 사이만 쉼표(,)  예) &members=21:홍길동,김철수|27:이영희\n- &cars= 조 사이는 세로줄(|)  예) &cars=29:28|30:13\n- &note= 편 사이는 쉼표(,)  예) &note=KE475:GGK 조업,RS382:확인바람,RS95:확인바람\n- &manual= 한 편 안 필드(편명|방향|시간|기종|AC번호|메모) 사이는 세로줄(|)\n- 앞자리 0이 붙은 편명은 정규화 표기 (KE094 → KE94, KE020 → KE20)\n1. [OO조] 도착편·출발편 편명과 연결편(C FLT) 읽기 (연결 없는 단독 도착편·단독 출발편도 그대로 포함)\n   - 표에 STA(도착시간)가 빈칸인 도착편은 오늘 내린 비행기가 아님(전일 등 이전 도착) → 표에 적힌 편명 그대로 믿지 말고 출발편의 실시간 기체(prev / live_past)로 실제 전일 도착편을 찾아 링크(&addsched=)에 같이 넣어 짝지어 주기 (앱이 짝 없는 오늘 오후 중복 도착 카드는 자동 숨김)\n   - 전일 도착편은 언제 들어온 비행기인지(예: 12/31 19:23 도착 · HL8248) 링크와 함께 표기해 주기\n   - 연결은 무조건 출발편의 실시간 AC 넘버(기체번호) 기준으로 맞는 도착편(prev / live_past)을 찾아 연결하기\n   - 종이표에 적힌 연결편이 실제 기체와 달라서 틀린 경우에도 무조건 빼지 말고 카드는 만들되, '확인바람' 문구를 꼭 넣고(&note=편명:확인바람 배지 또는 &manual=편명|방향|시간|기종|AC번호|확인바람, 링크와 함께 사유 안내) 여러 번 교차 검토해서 올리기\n   - ★바뀐 연결 규칙: 출발편의 AC(기체번호)가 종이표와 다르거나 연결이 바뀐 경우에는, 출발편 기준 실제 직전 도착편(prev / live_past)을 무조건 &addsched= 링크에 함께 넣어 카드 연결선을 이어서 표시할 것 (그 도착편이 표에서 다른 조 담당이면 그 조의 &team=·&cars=도 함께 넣기)\n   - 종이표 연결과 달라진 출발편·도착편에는 &note=편명:확인바람도 함께 달 것\n2. 도크(DOCK) 번호가 표에 있으면 출발편만 &dock=출발편:도크번호,... (없으면 &dock= 생략)\n3. 공동작업 조는 &team=편명:조,... — 편 사이는 쉼표(,), 한 편의 조 사이는 슬래시(/), 플러스(+) 금지! (예: &team=KE94:21/27 · 2/30, 17/25/24/30, 단독 30 · 슬래시 앞=앞조, 뒤=뒷조, 3조 이상=앞조/중간조/뒷조)\n   - 공동작업 조가 2개 이상이면 스케쥴 카드에서 한 조에 한 줄씩 표시됨 (차량 번호가 있으면 그 조 이름과 같은 줄에 '· 차량 ○호')\n4. 이름 앞 빨간 숫자 = 고정 조 번호(변하지 않음) · 이 고정 조 명단 63개(1~64조, 28조 제외)는 앱에 기본값으로 내장돼 있음 → 스케쥴표 사진 1장만 올려도 고정 조 이름이 자동으로 뜸 (&members= 생략 가능)\n   - 방금 올린 사진에 Remark(리마크) 이동 표가 있을 때만 이동 인원을 반영해 &members=조번호:이름,이름|조번호:이름,이름 로 덮어쓰기 (조 사이는 세로줄 | 필수 · 한 조 안 이름 사이만 쉼표 , · 이전 사진의 리마크와 절대 섞지 말 것!)\n   - Remark(리마크)에 적힌 이름+숫자는 매일 바뀜 → 원래 조에서 빼고 Remark 숫자의 조로 옮겨서 표기\n   - 근무코드 뒤에 O가 붙으면 연장 근무자(예: A=오전 근무자 / AO=오전+오후 연장 · 다른 근무코드 AAO·CO·DO 등도 뒤에 O가 붙으면 연장)\n   - 어떤 조에 Remark(리마크)로 다른 사람이 들어오면, 그 조에서 해당 시간대 비근무자(예: 오후표의 A 단독 등)는 빼고 Remark 인원으로 교체해 표기 (예: 23조 고정 송욱호(AO),현준용(A) + Remark 임종선 23 → 23조 송욱호,임종선)\n   - ★배정표 같은 줄(행)은 기본적으로 한 조로 봄. 옆 칸에 다른 빨간 조 번호가 적혀 있어도(예: 7 김윤태 · 16 홍성원), 근무코드가 같고(빈칸이면 왼쪽과 동일) 그 빨간 조가 스케쥴·Remark에 없으면 같은 조로 합쳐 표기할 것 (예: 7조 김윤태,홍성원) → 고정 조 명단(7조 김윤태 · 16조 홍성원,김주훈)은 그대로 두고, 16조가 따로 움직이는 날도 있으니 이 판단은 그날 &members=에만 반영\n5. 표 하단 배차표가 보이면 조별 차량 번호를 &cars=조번호:차량번호|조번호:차량번호 로 넣어 줘 (조 사이는 세로줄 | 필수 · 숫자만 · 예: &cars=29:28|30:13|25:5 → 작업조 이름 옆에 '· 차량 28호'가 자동으로 함께 표시됨)\n   - 380 등 특별차량이나 근무코드(AO·AA 등)는 링크와 함께 '차량 ○호 · 근무코드 ○○'(예: 380 있으면 특별차량 380 추가) 한 줄로 같이 알려 주기\n   - 새 배차표 양식 '[특수차량] | 근무코드 (차량번호) | 조번호'(예: A4 (38) | 53 → 53조 · 차량 38호 · 근무코드 A4 · AAO/AA (20) | 62 → 62조 · 차량 20호 · 근무코드 AAO/AA)도 예전 양식(조 | 차량 | 근무코드)과 똑같이 읽어서, 괄호 안 숫자를 차량번호로 &cars=조번호:차량번호 에 넣고 근무코드·특수차량은 함께 알려 주기\n   - 근무코드에 슬래시가 있으면(AAO/AA, CO/C, DO/D 등) 같은 조이지만 한 명은 O가 붙은 연장 근무, 한 명은 기본 근무만 하고 퇴근한다는 뜻(오후·연장 시간대에 조원이 바뀜) → 한 조로 &cars=에 넣고 근무코드도 그대로 알려 주기\n6. KE020·KE094처럼 앞 0이 붙은 편명은 실제 운항 조회용 KE20·KE94 형식으로 정리해 표기\n7. 도크나 배정표 사진이 없으면 해당 파라미터(&dock=, &members=, &cars=)는 빼고 만들 것 (&members= 는 Remark 이동 표가 있는 사진일 때만)\n8. 인천 출도착 국내선·내항기(예: KE1404 부산→인천 등)도 실시간 데이터에 포함되므로 똑같이 링크에 넣기\n9. 실시간 데이터에 안 잡히는 특별편(중정비·장착물하기·전량하기·AM090 등)도 누락되지 않도록 &manual=편명|방향(A/D)|시간(HHMM)|기종|AC번호|메모 형식(예: &manual=KE9999|A|0905|739|7726|중정비)으로 표에 적힌 정보 그대로 함께 넣기 (실시간 데이터가 잡히면 자동으로 실시간 카드 우선)\n10. 출도착·스케쥴 카드에서 편명을 누르면 최근 2일(어제~오늘) 기종·AC 변경 기록을 바로 볼 수 있음(변경 기록 있는 편명 옆 작은 주황 점 표시)\n11. 카드에 확인바람 경고 배지(⚠️ 확인바람)를 띄우려면 &note=편명:확인바람,... 를 넣어 줘 (예: &note=KE475:GGK 조업,RS382:확인바람,RS95:확인바람 → 실시간 카드에도 바로 배지가 뜬다! 예정 카드·표 기준 카드 모두 편명 아래 / 팀 배지 위에 표시 · 여러 편이면 쉼표(,)로 구분 · 짧은 문구 1줄 · 당일만 유지되고 자정에 자동 초기화)\n   - 출도착 AC 넘버가 서로 안 맞으면 앱이 자동으로 '확인바람' 배지를 띄우며(연결된 도착·출발편 양쪽 AC 넘버가 다를 때 · 한쪽이라도 미배정이면 안 뜸), 종이표 불일치 등은 &note=편명:확인바람으로도 직접 표시\n12. 연결편이 지연으로 잠시 역전돼 보여도 중복으로 끌어오지 말 것\n   - 도착편 지연만 먼저 반영돼 추정 시각이 출발편보다 늦어 보여도(예: RS382 20:05→21:25 지연 vs RS95 20:55) 이미 다른 출발편(RS381)과 짝지어진 이전 도착편(RS248)을 중복으로 끌어오지 말 것!\n   - 같은 주기장(287)·계획 시각 기준 원래 짝편(RS382 ↔ RS95)으로 그대로 두고, 지연 역전된 편명에는 &note=편명:확인바람을 붙일 것 (예: &note=RS382:확인바람,RS95:확인바람)\n   - 어제 도착편(예: 01/01 RS382)은 오늘 같은 편명의 도착편이 이미 있으면 끌어오지 말 것 (출발편의 prev가 그 어제 편을 day로 명시한 경우만)\n[완성 링크 형식 (한 줄)]\nhttps://hwangheewon1209.github.io/icn-flight-live/?addsched=도착편,출발편,...&dock=출발편:도크번호,...&team=편명:조(예:21/27),...&members=조번호:이름,이름|조번호:이름,이름&cars=조번호:차량번호|조번호:차량번호&note=편명:확인바람,...(&manual=편명|방향(A/D)|시간(HHMM)|기종|AC번호|메모,... 선택)\n예) ?addsched=KE100,KE101&team=KE100:1/2,KE101:1/2&members=1:홍길동,김철수|2:이영희,박민수&cars=1:5|2:13&note=KE101:확인바람,KE100:GGK 조업";
(function initSchedHelp() {
  const pre = document.getElementById("schedHelpCopyText");
  if (pre) pre.textContent = SCHED_HELP_COPY_TEXT;
  const btn = document.getElementById("schedHelpCopyBtn");
  if (!btn) return;
  btn.addEventListener("click", function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const orig = btn.getAttribute("data-label") || btn.textContent || "📋 안내 문구 복사";
    copyFlightLine(SCHED_HELP_COPY_TEXT, null, function () {
      btn.textContent = "복사됨! ✓";
      if (btn.classList) btn.classList.add("copied");
      if (btn._copiedTimer) clearTimeout(btn._copiedTimer);
      btn._copiedTimer = setTimeout(function () {
        if (btn.classList) btn.classList.remove("copied");
        btn.textContent = orig;
      }, 1600);
    });
  });
})();
(function initSchedTab() {
  const tabBtn = document.getElementById("tabSched");
  if (tabBtn) tabBtn.addEventListener("click", () => {
    const wasSched = activeTab === "sched";
    switchTab("sched");
    /* 2026-12-31: 이미 스케쥴 탭을 보고 있을 때 한 번 더 누르면 깜빡임을 깔끔하게 해제(그 외엔 60초 자동 종료) */
    if (wasSched) { try { schedTabGlowStop(); } catch (eGlowTap) {} }
  });
  const addBtn = document.getElementById("schedAddBtn");
  const addInput = document.getElementById("schedAddInput");
  function doSchedAdd() {
    const res = addSchedFidsFromText(addInput ? addInput.value : "");
    if (addInput && res.added > 0) addInput.value = "";
    return res;
  }
  if (addBtn) addBtn.addEventListener("click", doSchedAdd);
  if (addInput) {
    addInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        e.preventDefault();
        doSchedAdd();
        try { addInput.blur(); } catch (err) {}
      }
    });
  }
  const clrBtn = document.getElementById("schedClearBtn");
  if (clrBtn) clrBtn.addEventListener("click", clearSchedAll);

  const board = document.getElementById("schedBoard");
  if (board) {
    board.addEventListener("click", function (e) {
      const t = e && e.target;
      /* 2027-01-01 지시: 스케쥴 카드 편명 클릭 → 최근 2일 기종·AC 변경 기록 모달 (카드 점프·빤짝임보다 최우선) */
      const fidChgHit = (t && t.closest) ? t.closest("[data-fid-chg]") : null;
      if (fidChgHit) {
        if (e.stopPropagation) e.stopPropagation();
        if (e.preventDefault) e.preventDefault();
        openFidChgModal((fidChgHit.dataset && fidChgHit.dataset.fidChg) || fidChgHit.getAttribute("data-fid-chg") || "");
        return;
      }
      /* 2027-01-01 지시: 카드 안 ⏱ 작업시간 버튼(작업 시작·종료·수정) — 점프·20초 빤짝임·삭제와 충돌하지 않게 최우선으로 가로챈다 */
      const workBtn = (t && t.closest) ? t.closest("[data-sched-work]") : null;
      if (workBtn) {
        if (e.stopPropagation) e.stopPropagation();
        if (e.preventDefault) e.preventDefault();
        schedWorkOnCardBtn(workBtn);
        return;
      }
      /* 2026-12-31 지시: 스케쥴 출발편 카드의 📋 체크 배지 → 카드 점프·쌍 빤짝 대신 체크 탭의 매칭 체크리스트로 점프 */
      const schedCheckBtn = (t && t.closest) ? t.closest("[data-sched-cl]") : null;
      if (schedCheckBtn) {
        if (e.stopPropagation) e.stopPropagation();
        if (e.preventDefault) e.preventDefault();
        schedCheckJumpFromEl(schedCheckBtn);
        return;
      }
      /* 2026-12-31: 스케쥴 카드의 📐 도면 버튼 → 카드 점프·쌍 빤짝 대신 바로 갤리 도면 모달 */
      const galJumpBtn = (t && t.closest) ? t.closest("[data-jump-ac]") : null;
      if (galJumpBtn) {
        if (e.stopPropagation) e.stopPropagation();
        if (!openGalleyJumpBtn(galJumpBtn)) {
          jumpToAcBySpec((galJumpBtn.dataset && galJumpBtn.dataset.jumpAcReg) || galJumpBtn.getAttribute("data-jump-ac-reg") || "", (galJumpBtn.dataset && galJumpBtn.dataset.jumpAcSub) || galJumpBtn.getAttribute("data-jump-ac-sub") || "");
        }
        return;
      }
      const delBtn = (t && t.closest) ? t.closest("[data-sched-del]") : null;
      if (delBtn) {
        if (e.stopPropagation) e.stopPropagation();
        removeSchedFid((delBtn.dataset && delBtn.dataset.schedDel) || (delBtn.getAttribute ? delBtn.getAttribute("data-sched-del") : ""));
        return;
      }
      /* 2026-12-31 지시: 카드 클릭 영역 분리 — 글씨(텍스트) 클릭 → 도착/출발 탭 점프 · 빈 여백 클릭 → 쌍 빤짝빤짝 */
      const card = (t && t.closest) ? t.closest("[data-sched-card]") : null;
      if (card) {
        if (e.stopPropagation) e.stopPropagation();
        const textEl = (t && t.closest) ? t.closest(SCHED_CARD_TEXT_SEL) : null;
        const inCard = !!(textEl && (!card.contains || card.contains(textEl) || textEl === card));
        /* 2027-01-01 지시: 표 기준(manual) 카드는 실시간 탭에 없는 편이라 글씨를 눌러도 점프하지 않고 빤짝임만 */
        const isManualCard = !!((card.dataset && card.dataset.schedManual === "1") || (card.getAttribute && card.getAttribute("data-sched-manual") === "1"));
        if (textEl && inCard && textEl !== card && !isManualCard) {
          const jfid = (card.dataset && (card.dataset.schedJump || card.dataset.schedFid)) || (card.getAttribute ? (card.getAttribute("data-sched-jump") || card.getAttribute("data-sched-fid")) : "") || "";
          const jside = (card.dataset && card.dataset.schedSide) || (card.getAttribute ? card.getAttribute("data-sched-side") : "") || "";
          const jdate = (card.dataset && card.dataset.schedDate) || (card.getAttribute ? card.getAttribute("data-sched-date") : "") || "";
          schedJumpToFlight(jside, jfid, jdate);
        } else {
          schedBlinkPairFromCard(card);
        }
      }
    });
  }
  if (typeof window.addEventListener === "function") {
    window.addEventListener("resize", function () { if (activeTab === "sched") requestSchedLinesDraw(); });
    window.addEventListener("scroll", function () { if (activeTab === "sched") requestSchedLinesDraw(); }, { passive: true });
  }
  if (typeof ResizeObserver !== "undefined" && board) {
    try {
      schedResizeObs = new ResizeObserver(function () { if (activeTab === "sched") requestSchedLinesDraw(); });
      schedResizeObs.observe(board);
    } catch (e0) {}
  }
})();
(function initAddSchedFromUrl() {
  try {
    const res = applyAddSchedFromUrl();
    if (res && res.day && res.added === 0 && res.existed === 0 && res.manualSet === 0) { try { renderSchedTab(); } catch (e) {} }
  } catch (e) {}
})();
/* 시작 시 스케쥴 AC·기종·연결 스냅샷 기준값 기록(초기 관측은 변동 알림 없음) */
try { schedProcessLiveChanges(); } catch (eSchedInit) {}
/* ==== SCHED-TAB-BLOCK-END ==== */

/* ==== SAVED-TAB-RESTORE-START ====
   보던 탭(ke_active_tab)과 스크롤 위치(ke_scroll_y) 복원 — 스크립트 맨 끝, 모든 선언이 준비된 뒤 한 번에 실행.
   다른 탭일 때 첫 페인트 전에 switchTab으로 그려서 도착 화면이 깜빡이지 않는다. */
(function restoreSavedTabAndScroll() {
  if (activeTab !== "arr") {
    keRestoringTab = true;
    try { switchTab(activeTab); } finally { keRestoringTab = false; }
  }
  /* 저장된 스크롤 위치는 첫 렌더 직후 한 번만 복원 — 그 뒤엔 정상 스크롤 */
  let savedY = 0;
  try { savedY = Number(keSessionGet(KE_SCROLL_STORE_KEY) || "0"); } catch (e) { savedY = 0; }
  if (isFinite(savedY) && savedY > 0) {
    const applyScroll = () => { try { window.scrollTo(0, savedY); } catch (e) {} };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(applyScroll);
    else setTimeout(applyScroll, 0);
  }
})();
/* 모든 선언이 끝난 뒤 한 번 더 배지·알림 등록 문구를 새로 고침(부팅 초기 호출은 일부 TDZ로 건너뛴 항목 보정) */
try { updateCounts(); } catch (eCntBoot) {}
window.addEventListener("scroll", keScheduleScrollSave, { passive: true });
window.addEventListener("pagehide", keSaveScrollNow);
window.addEventListener("beforeunload", keSaveScrollNow);
/* ==== SAVED-TAB-RESTORE-END ==== */

/* ==== ADDFAV-URL-BLOCK-START ====
   ?addfav=KE914,KE913,... — 예전 1탭 즐겨찾기 링크 호환.
   · 2026-12-30 통합 지시로 ⭐ 즐겨찾기(#favSection)가 없어졌으니, 예전 ?addfav= 링크로 들어오면
     같은 편명들을 스케쥴(localStorage["ke_sched_fids"])에 넣고 스케쥴 탭을 연다.
   · 새 링크는 ?addsched=... (applyAddSchedFromUrl) 를 쓴다. */
function addFavQueryFids(search) {
  var s = String(search || "");
  if (s.charAt(0) === "?") s = s.slice(1);
  if (!s) return [];
  var parts = s.split("&");
  for (var i = 0; i < parts.length; i++) {
    var kv = parts[i].split("=");
    var k = kv[0] || "";
    try { k = decodeURIComponent(k); } catch (e) {}
    if (k !== "addfav") continue;
    var v = kv.slice(1).join("=") || "";
    try { v = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e2) {}
    return String(v).split(/[,\s]+/).map(function (x) { return x.trim().toUpperCase(); }).filter(Boolean);
  }
  return [];
}
/* 노선 1개가 가리키는 편명들(정규화) — id("인천-KIX-KE729/730-OZ" · "ICN-RS96")의 편명 토막 + flight(짝편) + flights 배열 */
function addFavRouteFids(r) {
  var out = [];
  function add(f) { var n = normFid(f); if (n && out.indexOf(n) < 0) out.push(n); }
  if (!r) return out;
  if (Array.isArray(r.flights)) { for (var i = 0; i < r.flights.length; i++) add(r.flights[i]); }
  if (r.flight) {
    var legs = splitFlightPair(r.flight);
    if (legs.length) { for (var j = 0; j < legs.length; j++) add(legs[j]); }
    else add(r.flight);
  }
  if (r.id) {
    var toks = String(r.id).split("-");
    for (var k = 0; k < toks.length; k++) {
      var ls = splitFlightPair(toks[k]);
      for (var m = 0; m < ls.length; m++) add(ls[m]);
    }
  }
  return out;
}
function stripAddFavFromUrl() {
  try {
    var loc = window.location;
    if (!loc || !loc.search) return;
    var parts = String(loc.search).replace(/^\?/, "").split("&").filter(function (kv) {
      if (!kv) return false;
      var k = kv.split("=")[0] || "";
      try { k = decodeURIComponent(k); } catch (e) {}
      return k !== "addfav";
    });
    var clean = String(loc.pathname || "") + (parts.length ? "?" + parts.join("&") : "") + String(loc.hash || "");
    if (window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState(window.history.state || null, "", clean);
    }
  } catch (e) {}
}
function applyAddFavFromUrl() {
  var q = addFavQueryFids((window.location && window.location.search) || "");
  if (!q.length) return null;
  var ids = [];
  var added = 0, existed = 0;
  for (var k = 0; k < q.length; k++) {
    var nf = schedResolveFidToken(q[k]);
    if (!nf) continue;
    if (ids.indexOf(nf) >= 0) continue;     /* 같은 편명 중복은 1건 */
    ids.push(nf);
    if (schedFids.indexOf(nf) >= 0) existed++;
    else { schedFids.push(nf); added++; }
  }
  if (added > 0) saveSchedFids();
  stripAddFavFromUrl();
  if (ids.length) { try { switchTab("sched"); } catch (e3) {} }
  var msg = "";
  if (added > 0) msg = "스케쥴에 " + added + "편 추가했어요!";
  else if (existed > 0) msg = "이미 스케쥴에 있는 편이에요 (" + existed + "편)";
  else msg = "해당 편명을 찾지 못했어요";
  try { showToast(msg); } catch (e4) {}
  return { requested: q, ids: ids, added: added, existed: existed, message: msg };
}
(function initAddFavFromUrl() {
  try { applyAddFavFromUrl(); } catch (e) {}
})();
/* ==== ADDFAV-URL-BLOCK-END ==== */


/* ==== STANDALONE-LIVE-START (GitHub Pages: 2분마다 data/*.json 자동 재적용) ====
   Actions가 5분마다 data/*.json을 갱신·커밋한다. 페이지를 열어 두면 120초마다 조용히 재-fetch해서
   내용이 바뀐 파일만 메모리(liveData·preview/past 캐시·yjWxData)와 localStorage에 반영하고
   보던 탭·스크롤 위치를 유지한 채 다시 그린다. 개인 설정(즐겨찾기·별·메모·테마·알림음)은 건드리지 않는다. */
(function keStandaloneRefresh() {
  if (!window.__KE_STANDALONE) return;
  const S_URLS = {
    live_icn: "data/live_icn.json",
    live_preview: "data/live_preview.json",
    live_past: "data/live_past.json",
    live_yj_wx: "data/live_yj_wx.json",
    live_changes: "data/live_changes.json",
    cafe: "data/cafe.json"
  };
  const S_POLL_MS = 120000;
  const boot = (window.__KE_BOOT_TEXTS && typeof window.__KE_BOOT_TEXTS === "object") ? window.__KE_BOOT_TEXTS : {};
  const lastText = {
    live_icn: (typeof boot.live_icn === "string") ? boot.live_icn : null,
    live_preview: (typeof boot.live_preview === "string") ? boot.live_preview : null,
    live_past: (typeof boot.live_past === "string") ? boot.live_past : null,
    live_yj_wx: (typeof boot.live_yj_wx === "string") ? boot.live_yj_wx : null,
    live_changes: (typeof boot.live_changes === "string") ? boot.live_changes : null,
    cafe: (typeof boot.cafe === "string") ? boot.cafe : null
  };
  let busy = false;

  function fetchText(url) {
    return fetch(url + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : null; })
      .catch(function () { return null; });
  }
  function rerenderOpenTab() {
    try { updateLiveBar(); } catch (e) {}
    try { updateCounts(); } catch (e) {}
    if (editingNoteId) return;
    try {
      if (activeTab === "arr" || activeTab === "dep" || activeTab === "memo") render();
      else if (activeTab === "hagi") renderHagiTab();
      else if (activeTab === "move") renderMoveTab();
      else if (activeTab === "route") renderRouteTab();
      else if (activeTab === "ac") renderAc();
      else if (activeTab === "checklist") renderChecklistTab();
      else if (activeTab === "sched") { renderSchedTab(); renderWatchTab(); }
    } catch (e) {}
  }
  function applyIcn(text) {
    let obj = null;
    try { obj = JSON.parse(text); } catch (e) { return false; }
    if (!obj || !obj.flights) return false;
    liveData = obj;
    try { localStorage.setItem("live_icn", text); } catch (e) {}
    /* 실시간 갱신 → 스케쥴 변동(AC·기종·연결) 알림 + 관심편 알림 검사 */
    try { schedProcessLiveChanges(); } catch (eSched) {}
    try { checkWatchedFlights(); } catch (eWatch) {}
    rerenderOpenTab();
    return true;
  }
  function applyPreview(text) {
    try { JSON.parse(text); } catch (e) { return false; }
    previewRawCache = null; previewObjCache = null;
    try { localStorage.setItem("live_preview", text); } catch (e) {}
    if ((activeTab === "arr" || activeTab === "dep") && (previewDay === "p1" || previewDay === "p2")) { try { render(); } catch (e) {} }
    if (activeTab === "sched") { try { renderSchedTab(); } catch (e) {} }
    return true;
  }
  function applyPast(text) {
    try { JSON.parse(text); } catch (e) { return false; }
    pastRawCache = null; pastObjCache = null;
    try { localStorage.setItem("live_past", text); } catch (e) {}
    if ((activeTab === "arr" || activeTab === "dep") && (previewDay === "m1" || previewDay === "m2")) { try { render(); } catch (e) {} }
    if (activeTab === "sched") { try { renderSchedTab(); } catch (e) {} }
    try { schedProcessLiveChanges(); } catch (eSched2) {}
    return true;
  }
  function applyYjWx(text) {
    let obj = null;
    try { obj = JSON.parse(text); } catch (e) { return false; }
    if (!obj) return false;
    yjWxData = obj;
    try { localStorage.setItem("live_yj_wx", text); } catch (e) {}
    try { renderYjWx(); } catch (e) {}
    try { updateWeatherBar(); } catch (e) {}
    return true;
  }
  function applyCafe(text) {
    try {
      if (typeof window.__cafeApplyPayloadText !== "function") return false;
      return !!window.__cafeApplyPayloadText(text, false);
    } catch (e) { return false; }
  }

  async function refresh(manual) {
    if (busy) {
      // 2026-12-30: 갱신 중 클릭은 조용히 무시하지 않고 정확한 안내를 띄운다
      if (manual && typeof showToast === "function") showToast("이미 갱신 중이에요");
      return 0;
    }
    busy = true;
    let changed = 0;
    let icnOk = false;
    try {
      const icnText = await fetchText(S_URLS.live_icn);
      let icnChanged = false;
      if (icnText && icnText !== lastText.live_icn) {
        if (applyIcn(icnText)) { lastText.live_icn = icnText; icnChanged = true; changed++; icnOk = true; }
      } else if (icnText) {
        icnOk = true;
      }
      if (icnChanged || manual || !icnText) {
        const rest = await Promise.all([fetchText(S_URLS.live_preview), fetchText(S_URLS.live_past), fetchText(S_URLS.live_yj_wx), fetchText(S_URLS.cafe), fetchText(S_URLS.live_changes)]);
        if (rest[0] && rest[0] !== lastText.live_preview) { if (applyPreview(rest[0])) { lastText.live_preview = rest[0]; changed++; } }
        if (rest[1] && rest[1] !== lastText.live_past) { if (applyPast(rest[1])) { lastText.live_past = rest[1]; changed++; } }
        if (rest[2] && rest[2] !== lastText.live_yj_wx) { if (applyYjWx(rest[2])) { lastText.live_yj_wx = rest[2]; changed++; } }
        if (rest[3] && rest[3] !== lastText.cafe) { if (applyCafe(rest[3])) { lastText.cafe = rest[3]; changed++; } }
        if (rest[4] && rest[4] !== lastText.live_changes) {
          try {
            if (applyLiveChangesText(rest[4])) {
              lastText.live_changes = rest[4]; changed++;
              if (modalIsOpen("fidChgModal")) { try { renderFidChgModal(); } catch (eM) {} }
              rerenderOpenTab();
            }
          } catch (eC) {}
        }
      }
    } finally { busy = false; }
    if (manual && typeof showToast === "function") {
      // 2026-12-30: 네트워크 오류·모든 fetch null이면 '이미 최신' 대신 실패를 정확히 알린다
      if (!icnOk) showToast("불러오지 못했어요 · 연결 확인");
      else showToast(changed ? "최신 데이터를 불러왔어요" : "이미 최신 데이터예요");
    }
    return changed;
  }

  window.__keStandaloneRefresh = refresh;
  const lr = document.getElementById("liveRefreshLink");
  if (lr) lr.addEventListener("click", function (ev) { ev.preventDefault(); refresh(true); });
  setInterval(function () {
    if (document.visibilityState && document.visibilityState !== "visible") return;
    refresh(false);
  }, S_POLL_MS);
  // 갱신 지연 경고는 데이터 변화 없이도 시간이 지나면 떠야 하므로 60초마다 상단 라이브 바를 다시 계산한다
  setInterval(function () { try { updateLiveBar(); } catch (e) {} try { schedCheckDayRollover(); } catch (e) {} }, 60000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") refresh(false);
  });
})();
/* ==== STANDALONE-LIVE-END ==== */

/* ==== NEWYEAR-DDAY-BLOCK-START ====
   ⑤ 2027 정미년 D-DAY 카운트 — hero-ny 배너 안(#nyDday)을 KST 현재 시각 기준으로 갱신.
   · 2026-12-30 → "2027까지 D-2 · 1일 04:05:12" / 2026-12-31 → "2027까지 D-1 · HH:MM:SS"
   · 2027-01-01 당일 → 🎉 2027 정미년 새해 첫날! 새해 복 많이 받으세요 (금빛 강조)
   · 2027-01-02 이후 → 깔끔한 "2027 정미년 · 붉은 양의 해 🐏" (D-DAY 알약 숨김)
   · 1초 타이머로 자정 경계(12/31 23:59:59 → 1/1 00:00:00) 자동 전환. */
const NY_TARGET_YEAR = 2027;
function nyKstParts(ms) {
  const d = new Date(ms + 9 * 3600000);
  return { y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, d: d.getUTCDate(), hh: d.getUTCHours(), mi: d.getUTCMinutes(), ss: d.getUTCSeconds() };
}
function nyPad2(n) { return (n < 10 ? "0" : "") + n; }
function newYearDdayModel(nowMs) {
  const t = (typeof nowMs === "number" && isFinite(nowMs)) ? nowMs : Date.now();
  const p = nyKstParts(t);
  const todayUtcDay = Date.UTC(p.y, p.mo - 1, p.d) / 86400000;
  const targetUtcDay = Date.UTC(NY_TARGET_YEAR, 0, 1) / 86400000;
  const daysLeft = Math.round(targetUtcDay - todayUtcDay);
  if (daysLeft > 0) {
    const targetMs = Date.UTC(NY_TARGET_YEAR - 1, 11, 31, 15, 0, 0); // 2027-01-01 00:00 KST
    let rem = Math.max(0, Math.floor((targetMs - t) / 1000));
    const dd = Math.floor(rem / 86400); rem -= dd * 86400;
    const hh = Math.floor(rem / 3600); rem -= hh * 3600;
    const mi = Math.floor(rem / 60); const ss = rem - mi * 60;
    const cd = (dd > 0 ? dd + "일 " : "") + nyPad2(hh) + ":" + nyPad2(mi) + ":" + nyPad2(ss);
    return {
      phase: "before", daysLeft: daysLeft, dday: "D-" + daysLeft, countdown: cd, pre: NY_TARGET_YEAR + "까지",
      yearText: "2027 정미년 · 붉은 양의 해 🐏", msgText: "새해 복 많이 받으세요 · 오늘도 안전운항하세요!",
      badge: "D-" + daysLeft, aria: "2027까지 D-" + daysLeft + " · " + cd + " 남음"
    };
  }
  if (daysLeft === 0) {
    return {
      phase: "newyear", daysLeft: 0, dday: "D-DAY", countdown: "", pre: "",
      yearText: "🎉 2027 정미년 새해 첫날!", msgText: "새해 복 많이 받으세요 🐏",
      badge: "D-DAY 🎉", aria: "🎉 2027 정미년 새해 첫날! 새해 복 많이 받으세요"
    };
  }
  return {
    phase: "after", daysLeft: daysLeft, dday: "", countdown: "", pre: "",
    yearText: "2027 정미년 · 붉은 양의 해 🐏", msgText: "새해 복 많이 받으세요 · 오늘도 안전운항하세요!",
    badge: "", aria: "2027 정미년 새해 인사"
  };
}
function newYearDdayHtml(m) {
  if (!m || m.phase === "after") return "";
  if (m.phase === "newyear") return `<span class="ny-dd-pre">${NY_TARGET_YEAR}</span><b class="ny-dd-badge">${m.badge}</b>`;
  return `<span class="ny-dd-pre">${m.pre}</span><b class="ny-dd-badge">${m.dday}</b><span class="ny-dd-cd">${m.countdown}</span>`;
}
function renderNewYearDday(nowMs) {
  const ny = document.getElementById("heroNy");
  const yearEl = document.getElementById("heroNyYear");
  const msgEl = document.getElementById("heroNyMsg");
  const ddEl = document.getElementById("nyDday");
  if (!ny || !yearEl || !msgEl || !ddEl) return null;
  const m = newYearDdayModel(nowMs);
  if (yearEl.textContent !== m.yearText) yearEl.textContent = m.yearText;
  if (msgEl.textContent !== m.msgText) msgEl.textContent = m.msgText;
  ny.classList.toggle("is-newyear", m.phase === "newyear");
  ny.setAttribute("aria-label", m.aria);
  const html = newYearDdayHtml(m);
  if (ddEl.getAttribute("data-html") !== html) {
    ddEl.innerHTML = html;
    ddEl.setAttribute("data-html", html);
  }
  ddEl.hidden = !html;
  return m;
}
(function initNewYearDday() {
  try { renderNewYearDday(Date.now()); } catch (e) {}
  setInterval(function () { try { renderNewYearDday(Date.now()); } catch (e) {} }, 1000);
  document.addEventListener("visibilitychange", function () {
    if (!document.visibilityState || document.visibilityState === "visible") {
      try { renderNewYearDday(Date.now()); } catch (e) {}
    }
  });
})();
/* ==== NEWYEAR-DDAY-BLOCK-END ==== */

/* ==== NIGHT-DIM-BLOCK-START ====
   ⑤ 야간 근무 초다크(눈부심 방지) 모드 — 헤더 🌙 버튼(#nightDimBtn).
   · body/html 에 night-dim 클래스 토글 + localStorage["ke_night_dim"]("1"/"0") 유지
   · 실제 색 변화는 index.html CSS(body.night-dim ...)에서 처리. */
const NIGHT_DIM_KEY = "ke_night_dim";
function applyNightDim(on) {
  const flag = !!on;
  try { document.body.classList.toggle("night-dim", flag); } catch (e) {}
  try { document.documentElement.classList.toggle("night-dim", flag); } catch (e) {}
  const btn = document.getElementById("nightDimBtn");
  if (btn) {
    btn.classList.toggle("is-on", flag);
    btn.setAttribute("aria-pressed", flag ? "true" : "false");
    btn.setAttribute("aria-label", flag ? "야간 근무 초다크 모드 끄기" : "야간 근무 초다크 모드 켜기");
  }
  try {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", flag ? "#010308" : (function () { try { return skinThemeColor(); } catch (e) { return "#071A38"; } })());
  } catch (e) {}
  return flag;
}
function readNightDim() {
  try { return localStorage.getItem(NIGHT_DIM_KEY) === "1"; } catch (e) { return false; }
}
function writeNightDim(on) {
  try { localStorage.setItem(NIGHT_DIM_KEY, on ? "1" : "0"); } catch (e) {}
}
(function initNightDim() {
  applyNightDim(readNightDim());
  const btn = document.getElementById("nightDimBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      const cur = document.body.classList.contains("night-dim");
      const next = !cur;
      applyNightDim(next);
      writeNightDim(next);
    });
  }
})();
/* ==== NIGHT-DIM-BLOCK-END ==== */

/* ==== THEME-SKIN-BLOCK-START ====
   🎨 테마 스킨 — 2027-01-01 희원님 지시 "색동만남기고 다숨겨" → 색동(oz_saekdong) 단독 고정.
   · 헤더의 🎨 스킨 전환 버튼(#skinBtn)은 완전히 숨긴다(index.html CSS display:none !important + hidden/aria-hidden).
     헤더 .hero-pills 에는 🔔 변경 · ⚠️ 이상 · 🌙 야간 3개 버튼만 보인다.
   · localStorage["ke_app_skin"] 에 oz_dawn/oz_sunset/oz_aurora/oz_stratosphere 또는 구버전 스킨(ke_sky 등)이
     저장돼 있어도 무조건 무시하고 oz_saekdong 으로 강제 적용한다.
     (document.documentElement.dataset.skin = "oz_saekdong")
   · 실제 색 변화는 index.html CSS(html[data-skin="oz_saekdong"] ...)에서 처리.
     (다른 스킨 CSS 블록은 복구 요청에 대비해 index.html 에 그대로 남겨 두었고, 저장값·버튼으로는 도달하지 않는다.) */
const SKIN_KEY = "ke_app_skin";
const SKIN_DEFAULT = "oz_saekdong";
const SKIN_LOCKED = "oz_saekdong";
const SKIN_LIST = [
  { id: "oz_saekdong",     label: "🎨 색동",   name: "아시아나 색동", toast: "아시아나 색동 스킨 적용",   theme: "#141118" },
  { id: "oz_dawn",         label: "🌅 새벽",   name: "새벽 골든아워", toast: "새벽 골든아워 스킨 적용",   theme: "#16100C" },
  { id: "oz_sunset",       label: "🌇 선셋",   name: "인디고 선셋",   toast: "선셋 스킨 적용",            theme: "#110E1B" },
  { id: "oz_aurora",       label: "🌌 오로라", name: "아틱 오로라",   toast: "오로라 스킨 적용",          theme: "#061014" },
  { id: "oz_stratosphere", label: "🌠 성층권", name: "성층권",        toast: "성층권 스킨 적용",          theme: "#060A16" }
];
function skinById(id) {
  /* 색동 단독 고정: 어떤 id 가 들어와도 항상 색동(SKIN_LIST[0])만 돌려준다 */
  return SKIN_LIST[0];
}
function currentSkin() {
  /* 저장값을 읽지 않는다 — localStorage 값이 무엇이든 항상 색동 */
  return SKIN_LIST[0];
}
function skinThemeColor() {
  return SKIN_LIST[0].theme || SKIN_DEFAULT;
}
function applySkin(id) {
  const sk = SKIN_LIST[0]; /* 색동 고정 */
  try {
    document.documentElement.setAttribute("data-skin", SKIN_LOCKED);
    document.documentElement.dataset.skin = SKIN_LOCKED;
  } catch (e) {}
  const btn = document.getElementById("skinBtn");
  if (btn) {
    btn.textContent = sk.label;
    btn.setAttribute("aria-label", "테마 스킨 바꾸기 (현재: " + sk.name + ")");
    btn.hidden = true;
    btn.setAttribute("hidden", "");
    btn.setAttribute("aria-hidden", "true");
  }
  try {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", document.body.classList.contains("night-dim") ? "#010308" : sk.theme);
  } catch (e) {}
  return sk;
}
function writeSkin(id) {
  /* 색동 단독 고정: 무엇을 넘겨도 저장값은 항상 oz_saekdong */
  try { localStorage.setItem(SKIN_KEY, SKIN_LOCKED); } catch (e) {}
}
(function initSkin() {
  applySkin(SKIN_LOCKED);
  /* 저장값이 옛 스킨(ke_sky 등)·다른 스킨(oz_aurora 등)·미지정이어도 oz_saekdong 으로 정리해 둔다 */
  try {
    if (localStorage.getItem(SKIN_KEY) !== SKIN_LOCKED) localStorage.setItem(SKIN_KEY, SKIN_LOCKED);
  } catch (e) {}
  const btn = document.getElementById("skinBtn");
  if (btn) {
    btn.hidden = true;
    btn.setAttribute("aria-hidden", "true");
    btn.addEventListener("click", function () {
      /* 버튼은 숨겨져 있다. 눌리더라도 스킨은 색동 그대로 고정 */
      applySkin(SKIN_LOCKED);
      writeSkin(SKIN_LOCKED);
    });
  }
})();
/* ==== THEME-SKIN-BLOCK-END ==== */

/* ==== ACFT-ICON-BLOCK-START ====
   ✈️ 2026-12-31 추가 요청(12번): 기종(sub)별 비행기 실루엣 미니 SVG 아이콘 (top view · 24x24 · currentColor)
   · 4발 점보(388 더블덱 / 748·744 앞 혹) · 대형 쌍발(77W·359·789·351…) · 중대형 쌍발(333·332…)
     · 협동체(321·738·7M8·32Q…) · 소형(223·221) · 미확인 코드는 기본 소형 제트기 실루엣으로 폴백
   · sub 자체가 없으면 "" (아이콘 생략). 크기·색은 CSS(.ac-ico) — currentColor 상속이라 4종 스킨·야간 모드 자동 적응. */
var __AC_ICO_MAP = null;
function acIconMap() {
  if (__AC_ICO_MAP) return __AC_ICO_MAP;
  const map = {};
  const groups = {
    jumbo_double: ["388", "38S", "38I", "380", "383"],
    jumbo_hump: ["748", "74H", "74N", "744", "74I", "747"],
    wide_large: ["77W", "77I", "77P", "77Q", "772", "72R", "72Q", "72T", "77K", "7LP", "773", "77F", "77L", "777", "359", "35K", "351", "350", "35J", "789", "78X", "78J", "781", "788", "787"],
    wide_medium: ["333", "33Q", "33R", "33E", "33T", "33U", "332", "338", "339", "330", "331"],
    narrow: ["321", "32Q", "32N", "3QP", "3QQ", "3QR", "320", "21N", "32A", "32B", "32C", "319", "738", "739", "73H", "73T", "73J", "7JQ", "7M8", "7MR", "7MB", "737", "736"],
    small: ["223", "22Q", "221", "220"]
  };
  for (const k in groups) { for (let i = 0; i < groups[k].length; i++) map[groups[k][i]] = k; }
  __AC_ICO_MAP = map;
  return map;
}
var __AC_ICO_GEOM = null;
function acIconGeom() {
  if (__AC_ICO_GEOM) return __AC_ICO_GEOM;
  __AC_ICO_GEOM = {
    jumbo_double: { span: 10.6, fw: 3.0, engW: 1.5, engH: 3.1, engs: [0.42, 0.78], hump: "full" },
    jumbo_hump:   { span: 10.3, fw: 2.7, engW: 1.45, engH: 2.9, engs: [0.42, 0.78], hump: "front" },
    wide_large:   { span: 9.9, fw: 2.5, engW: 1.5, engH: 3.2, engs: [0.50], hump: "" },
    wide_medium:  { span: 9.1, fw: 2.4, engW: 1.3, engH: 2.8, engs: [0.50], hump: "" },
    narrow:       { span: 8.3, fw: 2.1, engW: 1.15, engH: 2.3, engs: [0.52], hump: "" },
    small:        { span: 7.4, fw: 1.95, engW: 1.0, engH: 2.0, engs: [0.52], hump: "" },
    fallback:     { span: 8.1, fw: 2.0, engW: 1.1, engH: 2.15, engs: [0.52], hump: "" }
  };
  return __AC_ICO_GEOM;
}
function acIconKindOf(subRaw) {
  const s = String(subRaw == null ? "" : subRaw).trim().toUpperCase();
  if (!s) return "";
  return acIconMap()[s] || "fallback";
}
function acIconSvg(subRaw) {
  const kind = acIconKindOf(subRaw);
  if (!kind) return "";
  const geoms = acIconGeom();
  const g = geoms[kind] || geoms.fallback;
  const cx = 12, half = g.fw / 2, rx = 0.45 * g.fw;
  const rootLead = 8.6, rootTrail = 13.2, tipLead = 13.6, tipTrail = 14.8;
  const tailSpan = Math.max(2.6, g.span * 0.40), tailRoot = half * 0.72;
  const parts = [];
  parts.push(`<path d="M ${cx - rx} ${rootLead} L ${cx - g.span} ${tipLead} L ${cx - g.span} ${tipTrail} L ${cx - rx} ${rootTrail} Z"/>`);
  parts.push(`<path d="M ${cx + rx} ${rootLead} L ${cx + g.span} ${tipLead} L ${cx + g.span} ${tipTrail} L ${cx + rx} ${rootTrail} Z"/>`);
  parts.push(`<path d="M ${cx - tailRoot} 18.5 L ${cx - tailSpan} 20.4 L ${cx - tailSpan} 21.1 L ${cx - tailRoot} 20.3 Z"/>`);
  parts.push(`<path d="M ${cx + tailRoot} 18.5 L ${cx + tailSpan} 20.4 L ${cx + tailSpan} 21.1 L ${cx + tailRoot} 20.3 Z"/>`);
  parts.push(`<rect x="${(cx - half).toFixed(2)}" y="1.3" width="${g.fw}" height="21.4" rx="${half}"/>`);
  if (g.hump === "full") parts.push(`<rect x="${(cx - half - 0.35).toFixed(2)}" y="3.0" width="${(g.fw + 0.7).toFixed(2)}" height="13.2" rx="0.9"/>`);
  else if (g.hump === "front") parts.push(`<rect x="${(cx - half - 0.38).toFixed(2)}" y="3.6" width="${(g.fw + 0.76).toFixed(2)}" height="4.6" rx="1.2"/>`);
  for (let i = 0; i < g.engs.length; i++) {
    const f = g.engs[i], sc = i === 0 ? 1 : 0.9;
    const ew = g.engW * sc, eh = g.engH * sc, off = g.span * f;
    const leY = rootLead + (tipLead - rootLead) * f, ey = leY - eh * 0.78;
    parts.push(`<rect x="${(cx - off - ew / 2).toFixed(2)}" y="${ey.toFixed(2)}" width="${ew.toFixed(2)}" height="${eh.toFixed(2)}" rx="${(ew / 2).toFixed(2)}"/>`);
    parts.push(`<rect x="${(cx + off - ew / 2).toFixed(2)}" y="${ey.toFixed(2)}" width="${ew.toFixed(2)}" height="${eh.toFixed(2)}" rx="${(ew / 2).toFixed(2)}"/>`);
  }
  return `<svg class="ac-ico ac-ico-${kind}" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor">${parts.join("")}</svg>`;
}
/* ==== ACFT-ICON-BLOCK-END ==== */

/* ==== SCHED-COUNTDOWN-BLOCK-START ====
   ⏱ 2026-12-31 추가 요청(5번): 스케쥴 탭 도착편 카드 30분 전 카운트다운 배지
   · 대상: 스케쥴 도착편 카드(등록 편 + 연결 도착편, 오늘/익일 예정) 중 아직 도착·결항·회항이 아닌 편
   · 예상 시각(e, 없으면 s)까지 30분 이내 → "⏱ 18분 후 착륙", 10분 이내 강조(is-hot),
     0분 이하 미착륙 → "⏱ 곧 착륙"(is-soon). 이미 착륙(도착 전)이면 "N분 후 도착".
   · 30초마다 DOM 텍스트만 갱신(schedCdTick) — 전체 리렌더 없이 시간이 줄어든다. */
/* ⚠ 부팅 초기 렌더(restoreSavedTabAndScroll)가 이 블록보다 먼저 실행될 수 있어 상수는 함수 안 리터럴로 둔다(TDZ 방지). */
function schedCdTargetMsFor(rec, dateKey) {
  if (!rec) return null;
  const raw = (rec.e && /^\d{4}$/.test(String(rec.e))) ? String(rec.e) : String(rec.s || "");
  if (!/^\d{4}$/.test(raw)) return null;
  return arrParseKstActualMs(raw, dateKey);
}
function schedCdStateFor(targetMs, landed, nowMs) {
  if (!(targetMs > 0)) return null;
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  const remain = targetMs - now;
  if (remain > 30 * 60000) return null;   /* 30분 창 */
  if (remain <= 0) {
    if (landed) return null;                 /* 이미 착륙 — 착륙 배지와 중복 방지 */
    return { kind: "soon", mins: 0, text: "⏱ 곧 착륙", cls: "is-soon" };
  }
  const mins = Math.ceil(remain / 60000);
  return { kind: "min", mins: mins, text: "⏱ " + mins + "분 후 " + (landed ? "도착" : "착륙"), cls: mins <= 10 ? "is-hot" : "" };
}
function schedCdPrepare(it) {
  if (!it || !it.rec) return null;
  const dk = String(it.dateKey || "");
  const today = pvDateKey(0), next = pvDateKey(1);
  if (dk !== today && dk !== next) return null;   /* 오늘·익일 예정 도착편만 */
  const rec = it.rec;
  const remark = String(rec.r || "");
  if (/도착/.test(remark)) return null;            /* 이미 도착한 편은 카운트다운 없음 */
  if (/결항|회항/.test(remark)) return null;
  const target = schedCdTargetMsFor(rec, dk);
  if (!(target > 0)) return null;
  const landed = /착륙/.test(remark);
  const st = schedCdStateFor(target, landed, Date.now());
  return { target: Math.round(target), landed: landed, text: st ? st.text : "", cls: st ? st.cls : "" };
}
function schedCdHtml(it, isArr) {
  if (!isArr) return "";
  const cd = schedCdPrepare(it);
  if (!cd) return "";
  return `<span class="sched-cd${cd.cls ? " " + cd.cls : ""}" data-sched-cd="1" data-sched-cd-target="${cd.target}" data-sched-cd-landed="${cd.landed ? "1" : "0"}"${cd.text ? "" : " hidden"}>${esc(cd.text)}</span>`;
}
function schedCdTick(nowMs) {
  if (typeof document === "undefined" || !document.querySelectorAll) return 0;
  let nodes;
  try { nodes = document.querySelectorAll("[data-sched-cd]") || []; } catch (e) { return 0; }
  const now = (nowMs != null && isFinite(nowMs)) ? Number(nowMs) : Date.now();
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    const target = Number(el.getAttribute("data-sched-cd-target") || "0");
    const landed = el.getAttribute("data-sched-cd-landed") === "1";
    const st = schedCdStateFor(target, landed, now);
    if (!st) {
      if (!el.hidden) el.hidden = true;
      if (el.textContent) el.textContent = "";
      el.classList.remove("is-hot", "is-soon");
      continue;
    }
    if (el.hidden) el.hidden = false;
    if (el.textContent !== st.text) el.textContent = st.text;
    el.classList.toggle("is-hot", st.cls === "is-hot");
    el.classList.toggle("is-soon", st.cls === "is-soon");
  }
  return nodes.length;
}
setInterval(function () { try { schedCdTick(); } catch (e) {} }, 30000);
/* 2027-01-02: 출도착 카드형↔리스트형 보기 스위치 이벤트 연결 + 현재 보기 상태 반영 */
try { bindArrDepViewModeSwitch(); } catch (eBindLv) {}
try { arrdepSyncViewSwitchUI(); } catch (eBindLv2) {}
/* 2027-01-02: 출도착 도착 배지(arr-flash) 5분 만료 — 15초마다 화면에 떠 있는 배지만 확인 */
setInterval(function () { try { arrFlashTick(); } catch (e) {} }, ARR_BADGE_FLASH_TICK_MS);
/* ==== SCHED-COUNTDOWN-BLOCK-END ==== */





/* ==== MONTHLY-ROSTER-START (2027-01-02) ====
   📅 1월 월간 근무표(2027-01 · 1~4파트 105명 · 사번 완전 제외 · 이름·근무코드만)
   · 데이터: data/monthly_roster_202701.json (캐시버스터 ?v=20270102y)
   · 선택(파트·조·이름)은 localStorage["ke_monthly_roster_fav_v1"]에 저장 → 다음 방문에 내 근무표 바로 표시
   · 열림 상태는 localStorage["ke_monthly_roster_open_v1"] · 오늘 날짜·요약은 KST(UTC+9) 기준 자동 계산
   · 달력 칸을 누르면 아래 상세 박스에 그날 같은 조 전원 + 모든 파트 같은 근무자(AA/AAO 2줄 그룹) 표시
   · 2027-01-02 재지시 색상 4분류: 빨강 X·연·주(휴무·연차) / 노랑 끝 O 연장 / 초록 12시 이전 오전 / 파랑 12:30 이후 오후
   · 2027-01-02 v: 모든 파트 같은 근무자 칩은 조 번호 없이 이름만 표시(같은 조 동료 근무 박스는 그대로) · AA는 AA끼리 / AAO는 AAO끼리 구분 유지
   · 2027-01-02 x: 오후·야간(F·G·H·I·J·K, 연장 없음) 선택 시 연장(FO·GO·HO·IO·JO·KO) 블록을 아예 표시하지 않음 — 오전(A~E)은 기존처럼 기본 위 · 연장(O) 아래 2블록 유지
   · 2027-01-02 y: 연·주·X 선택 시 3근 1휴 정기 주휴(주)는 빼고 연·X만 한 섹션에 나란히 묶음(연 블록 → X 블록, 0명 블록은 생략, 둘 다 없으면 해당 없음) */
(function () {
  var MR_URL = "data/monthly_roster_202701.json?v=20270102y";
  var MR_LS_FAV = "ke_monthly_roster_fav_v1";
  var MR_LS_OPEN = "ke_monthly_roster_open_v1";
  var DOW_KR = ["일", "월", "화", "수", "목", "금", "토"];
  /* 원본 하단 REMARKS(1줄: A4~E / 2줄: F0~K·O/T) 기준 — O가 붙으면 연장 근무 */
  var TIMES = { A: "05:30", A3: "03:30", A4: "04:30", AA: "05:00", AA1: "01:00", AA2: "02:00", AA3: "03:00", AA4: "04:00", B: "06:00", C: "06:30", D: "07:00", E: "08:00", F0: "12:30", F: "13:00", G: "14:00", H: "15:00", I: "16:00", J: "17:00", K: "18:00" };
  var OFF_TXT = { "X": "휴무", "주": "주휴", "연": "연차", "공": "공휴일", "유급": "유급" };

  function $mr(id) { return document.getElementById(id); }
  function escMr(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;";
    });
  }
  function kstToday() {
    var t = new Date(Date.now() + 9 * 3600000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), dow: t.getUTCDay() };
  }
  function inRosterMonth(t) { return !!(t && t.y === 2027 && t.m === 1); }

  var elToggle = $mr("mrToggle"), elPanel = $mr("mrPanel"), elMore = $mr("mrToggleMore");
  if (!elToggle || !elPanel) return;
  var elTeam = $mr("mrTeamSel"), elName = $mr("mrNameSel");
  var elSumToday = $mr("mrSumToday"), elSumWork = $mr("mrSumWork"), elSumOff = $mr("mrSumOff");
  var elGrid = $mr("mrGrid"), elDetail = $mr("mrDetail");

  var MR = { doc: null, rows: [], groups: [], loading: null, failed: false, open: false, selDay: 0, today: kstToday(), g: null, row: null, fav: null };

  function loadFav() {
    try {
      var v = JSON.parse(localStorage.getItem(MR_LS_FAV) || "null");
      if (v && typeof v === "object" && v.name) return v;
    } catch (e) {}
    return null;
  }
  function saveFav() {
    if (!MR.g || !MR.row) return;
    MR.fav = { part: MR.row.r.part, team: MR.row.r.team, name: MR.row.r.name };
    try { localStorage.setItem(MR_LS_FAV, JSON.stringify(MR.fav)); } catch (e) {}
  }

  /* 2027-01-02 재지시: 근무코드 색상 4분류
     · mr-off (빨강): X·연·주·공·유급 등 휴무
     · mr-ot  (노랑): 끝이 O 인 연장근무 (AAO·AO·BO·CO·DO·EO …)
     · mr-am  (초록): 12:00 이전 출근 오전근무 (A4·AA·A·C·D·E …)
     · mr-pm  (파랑): 12:30 이후 출근 오후·야간근무 (F0·F·G·H·I·J·K) */
  function isOtCode(code) {
    return typeof code === "string" && /O$/.test(code) && code.length > 1 && Object.prototype.hasOwnProperty.call(TIMES, code.slice(0, -1));
  }
  function minutesOf(hhmm) {
    var p = String(hhmm).split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }
  function kindOf(code) {
    if (Object.prototype.hasOwnProperty.call(OFF_TXT, code)) {
      return { cls: "mr-off", small: OFF_TXT[code], detail: OFF_TXT[code] };
    }
    if (isOtCode(code)) {
      var bt = TIMES[code.slice(0, -1)];
      var lab = /:00$/.test(bt) ? bt.slice(0, 2) + "~연" : bt.replace(":", "") + "연";
      return { cls: "mr-ot", small: lab, detail: bt + " 연장" };
    }
    if (Object.prototype.hasOwnProperty.call(TIMES, code)) {
      var mm = minutesOf(TIMES[code]);
      /* 12:00 이전 출근 = 초록(오전) · 12:30 이후 출근 = 파랑(오후) */
      return { cls: mm <= 12 * 60 ? "mr-am" : "mr-pm", small: TIMES[code], detail: TIMES[code] };
    }
    /* 예비·미등록 코드: 끝 O → 노랑, A~E → 초록(오전), F~K → 파랑(오후), 그 외 → 빨강 */
    if (typeof code === "string" && /O$/.test(code) && code.length > 1) return { cls: "mr-ot", small: code, detail: code };
    var f0 = String(code == null ? "" : code).charAt(0);
    if ("ABCDE".indexOf(f0) >= 0) return { cls: "mr-am", small: String(code), detail: String(code) };
    if ("FGHIJK".indexOf(f0) >= 0) return { cls: "mr-pm", small: String(code), detail: String(code) };
    return { cls: "mr-off", small: String(code == null ? "" : code), detail: String(code == null ? "" : code) };
  }

  function showMsg(text, retry) {
    elGrid.innerHTML = '<div class="mr-msg" style="grid-column:1/-1">' + escMr(text) +
      (retry ? ' <button type="button" class="mr-msg-retry" id="mrRetryBtn">다시 시도</button>' : '') + '</div>';
    var b = $mr("mrRetryBtn");
    if (b) b.addEventListener("click", function () { load(); });
  }

  function setup(doc) {
    MR.doc = doc;
    MR.rows = doc.rows || [];
    MR.rows.forEach(function (r, i) { r.__mrIdx = i; });   /* 같은 조 안 원래 순서 보존용 */
    MR.groups = [];
    var map = {};
    MR.rows.forEach(function (r, idx) {
      var key = r.part + "|" + r.team;
      var g = map[key];
      if (!g) { g = { key: key, part: r.part, team: r.team, rows: [] }; map[key] = g; MR.groups.push(g); }
      g.rows.push({ idx: idx, r: r });
    });
    var html = "", lastPart = -1, opened = false;
    MR.groups.forEach(function (g) {
      if (g.part !== lastPart) {
        if (opened) html += "</optgroup>";
        html += '<optgroup label="' + g.part + '파트">';
        lastPart = g.part; opened = true;
      }
      /* 2027-01-02 지시: 파트는 <optgroup label="N파트"> 맨 위에만 표시하고, 각 옵션은 '조번호 (파트원 이름)'만 표시 */
      var memNames = g.rows.map(function (x) { return x.r.name; }).join(", ");
      html += '<option value="' + escMr(g.key) + '" title="' + escMr(g.part + "파트 " + g.team + " (" + memNames + ")") + '">' + escMr(g.team + " (" + memNames + ")") + "</option>";
    });
    if (opened) html += "</optgroup>";
    elTeam.innerHTML = html;

    MR.fav = loadFav();
    var pick = null;
    if (MR.fav) {
      for (var i = 0; i < MR.groups.length && !pick; i++) {
        if (MR.groups[i].part === MR.fav.part && MR.groups[i].team === MR.fav.team) {
          var g = MR.groups[i], hit = g.rows[0];
          for (var j = 0; j < g.rows.length; j++) if (g.rows[j].r.name === MR.fav.name) hit = g.rows[j];
          pick = { g: g, row: hit };
        }
      }
    }
    if (!pick) {
      for (var a = 0; a < MR.groups.length && !pick; a++) {
        for (var b = 0; b < MR.groups[a].rows.length; b++) {
          if (MR.groups[a].rows[b].r.name === "황희원") { pick = { g: MR.groups[a], row: MR.groups[a].rows[b] }; break; }
        }
      }
    }
    if (!pick) pick = { g: MR.groups[0], row: MR.groups[0].rows[0] };
    MR.g = pick.g; MR.row = pick.row;
    elTeam.value = MR.g.key;   /* 파트·조 드롭다운 표시값을 실제 선택 조로 맞춤 */
    MR.selDay = inRosterMonth(MR.today) ? MR.today.d : 1;
    renderNames();
    render();
  }

  function renderNames() {
    var html = "";
    for (var i = 0; i < MR.g.rows.length; i++) {
      var it = MR.g.rows[i];
      var star = (MR.row && MR.row.r.name === it.r.name) ? " ★" : "";
      html += '<option value="' + i + '">' + escMr(it.r.name + star) + "</option>";
    }
    elName.innerHTML = html;
    var ci = 0;
    for (var k = 0; k < MR.g.rows.length; k++) if (MR.g.rows[k].idx === MR.row.idx) ci = k;
    elName.value = String(ci);
  }

  function render() {
    if (!MR.doc || !MR.g || !MR.row) return;
    var row = MR.row.r, doc = MR.doc, t = MR.today;
    var inM = inRosterMonth(t);

    /* 요약 바 — 오늘 날짜·오늘 근무코드 + 근무/휴무 일수 */
    if (inM) {
      var tc = row.days[t.d - 1];
      var tk = kindOf(tc);
      var desc = Object.prototype.hasOwnProperty.call(OFF_TXT, tc) ? tk.detail : (tc + " (" + tk.small + ")");
      elSumToday.innerHTML = "오늘 <b>" + t.m + "/" + t.d + "(" + DOW_KR[t.dow] + ") · " + escMr(desc) + "</b>";
    } else {
      elSumToday.innerHTML = "오늘 " + t.m + "/" + t.d + "(" + DOW_KR[t.dow] + ") · 1월 근무표 기간이 아니에요";
    }
    elSumWork.textContent = "근무 " + row.work_days + "일";
    elSumOff.textContent = "휴무 " + row.off_days + "일";

    /* 월간 달력 (일~토 7열 · 2027-01-01 금요일 = offset 5) */
    var offset = doc.firstWeekday || 0, n = doc.daysInMonth || 31;
    var total = Math.ceil((offset + n) / 7) * 7;
    var out = "";
    for (var i = 0; i < total; i++) {
      var d = i - offset + 1;
      if (d < 1 || d > n) { out += '<div class="mr-cell mr-blank" aria-hidden="true"></div>'; continue; }
      var dow = i % 7;
      var code = row.days[d - 1], k = kindOf(code);
      var cls = "mr-cell " + k.cls + ((inM && t.d === d) ? " today" : "") + (MR.selDay === d ? " sel" : "");
      var dcls = "mr-day" + (dow === 0 ? " sun" : (dow === 6 ? " sat" : ""));
      out += '<button type="button" class="' + cls + '" data-day="' + d + '" aria-pressed="' + (MR.selDay === d ? "true" : "false") +
        '" aria-label="1월 ' + d + '일 ' + DOW_KR[dow] + '요일 ' + escMr(code) + '">' +
        '<span class="' + dcls + '">' + d + "</span>" +
        '<span class="mr-tag ' + k.cls + (code.length >= 3 ? " long" : "") + '">' + escMr(code) + "</span>" +
        '<span class="mr-time">' + escMr(k.small) + "</span></button>";
    }
    elGrid.innerHTML = out;

    /* 선택한 날짜 상세 — 같은 조 전원의 그날 근무 */
    if (MR.selDay) {
      var sd = MR.selDay;
      var sdow = (offset + sd - 1) % 7;
      var bits = [];
      for (var j = 0; j < MR.g.rows.length; j++) {
        var rr = MR.g.rows[j].r;
        var c = rr.days[sd - 1], kk = kindOf(c);
        bits.push(escMr(rr.name) + ' <b class="' + kk.cls + '">' + escMr(c) + '</b>(' + escMr(kk.detail) + ")");
      }
      elDetail.innerHTML = "<b>" + doc.month.replace(/^2027-0?/, "") + "/" + sd + "(" + DOW_KR[sdow] + ") 선택한 날짜 · " +
        escMr(MR.row.r.part + "파트 " + MR.g.team) + " 같은 날 근무</b>" +
        '<div class="mr-dt-row">' + bits.join(" · ") + "</div>" +
        allPartsHtml(sd);
    }
  }

  /* 선택한 직원의 그날 근무코드에서 끝 O를 뗀 기본 코드(base) 기준으로 모든 파트 같은 근무자 모아보기
     · 내가 AA든 AAO든 위 = AA(기본) 근무자 전원, 아래 = AAO(연장) 근무자 전원 (순서 고정)
     · A/AO · C/CO · D/DO · E/EO 등 오전 근무는 모두 같은 규칙 · 공·유급은 같은 휴무 코드끼리 한 블록
     · 2027-01-02 y 지시: 연·주·X 선택 시 정기 주휴(주)는 제외하고 연 블록 + X 블록만 표시
     · 2027-01-02 x 지시: 오후·야간(F·G·H·I·J·K, 연장 없음)은 연장(O) 블록을 아예 표시하지 않고 기본 1블록만 표시
     · 조 번호(1조~44조) 순 → 파트 내 원래 순서
     · 2027-01-02 v 지시: 같은 근무자 칩에는 조 번호를 쓰지 않고 이름만 표시 */
  function teamNum(team) {
    var n = parseInt(String(team == null ? "" : team).replace(/[^0-9]/g, ""), 10);
    return isNaN(n) ? 999 : n;
  }
  function codeRows(groupCode, sd) {
    var list = [];
    for (var i = 0; i < MR.rows.length; i++) {
      if (MR.rows[i].days[sd - 1] === groupCode) list.push(MR.rows[i]);
    }
    list.sort(function (a, b) {
      var ta = teamNum(a.team), tb = teamNum(b.team);
      if (ta !== tb) return ta - tb;
      if (a.part !== b.part) return a.part - b.part;
      return (a.__mrIdx || 0) - (b.__mrIdx || 0);
    });
    return list;
  }
  function listBlockHtml(list, labelCode) {
    var sel = MR.row.r;
    var k = kindOf(labelCode);
    var head = '<div class="mr-dt-gh"><span class="mr-tag ' + k.cls + '">' + escMr(labelCode) + '</span><span>· ' + list.length + '명</span></div>';
    if (!list.length) return '<div class="mr-dt-grp">' + head + '<div class="mr-dt-empty">해당 근무자 없음</div></div>';
    var names = "";
    for (var j = 0; j < list.length; j++) {
      var r = list[j];
      var me = (r === sel) || (r.name === sel.name && r.team === sel.team && r.part === sel.part);
      names += '<span class="mr-pn' + (me ? " me" : "") + '">' + escMr(r.name) + "</span>";
    }
    return '<div class="mr-dt-grp">' + head + '<div class="mr-dt-names">' + names + "</div></div>";
  }
  function sameCodeBlock(groupCode, labelCode, sd) {
    return listBlockHtml(codeRows(groupCode, sd), labelCode);
  }
  /* 2027-01-02 x: 오후·야간(F·G·H·I·J·K — F0 포함)은 연장(O) 근무가 없는 코드 */
  function isPmNoOtBase(base) {
    var s = String(base == null ? "" : base);
    return s.length > 0 && "FGHIJK".indexOf(s.charAt(0)) >= 0;
  }
  function allPartsHtml(sd) {
    var sel = MR.row.r;
    var sc = sel.days[sd - 1];
    if (sc === undefined || sc === null || sc === "") return "";
    var out = '<div class="mr-dt-sec">모든 파트 같은 근무자</div>';
    if (sc === "연" || sc === "주" || sc === "X") {
      /* 2027-01-02 y 지시: 연·주·X는 같은 휴무로 묶되, 3근 1휴 정기 주휴(주)는 빼고 연·X만 나란히 표시 */
      var yl = codeRows("연", sd), xl = codeRows("X", sd);
      if (yl.length || xl.length) {
        if (yl.length) out += listBlockHtml(yl, "연");
        if (xl.length) out += listBlockHtml(xl, "X");
      } else {
        out += '<div class="mr-dt-grp"><div class="mr-dt-empty">해당 없음</div></div>';
      }
      out += '<div class="mr-dt-note">※ 3근 1휴 정기 주휴(주) 제외</div>';
    } else if (Object.prototype.hasOwnProperty.call(OFF_TXT, sc)) {
      /* 공·유급 등 기타 휴무 코드 → 같은 휴무 코드끼리 그대로 한 블록 */
      out += sameCodeBlock(sc, sc, sd);
    } else {
      var base = isOtCode(sc) ? sc.slice(0, -1) : sc;
      out += sameCodeBlock(base, base, sd);          /* 1번째 블록: 기본(연장 없음) — 예: AA · H · I */
      /* 2027-01-02 x 지시: 오후·야간(F·G·H·I·J·K)은 연장 근무가 없으므로 연장(O) 블록 자체를 렌더하지 않음 */
      if (!isPmNoOtBase(base)) {
        out += sameCodeBlock(base + "O", base + "O", sd); /* 2번째 블록: 연장(O) — 예: AAO (0명이면 0명 표시) */
      }
    }
    return out;
  }

  function load() {
    if (MR.doc) { MR.failed = false; render(); return Promise.resolve(true); }
    if (MR.loading) return MR.loading;
    MR.failed = false;
    showMsg("1월 근무표 불러오는 중…", false);
    MR.loading = fetch(MR_URL, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (doc) {
        MR.loading = null;
        if (!doc || !doc.rows || !doc.rows.length) throw new Error("empty roster");
        MR.today = kstToday();
        setup(doc);
        return true;
      })
      .catch(function () {
        MR.loading = null; MR.failed = true;
        showMsg("1월 근무표를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.", true);
        return false;
      });
    return MR.loading;
  }

  function setOpen(open, persist) {
    MR.open = !!open;
    elPanel.hidden = !MR.open;
    elToggle.setAttribute("aria-expanded", MR.open ? "true" : "false");
    if (elMore) elMore.textContent = open ? "접기 ▲" : "눌러서 보기 ▼";
    if (persist) { try { localStorage.setItem(MR_LS_OPEN, open ? "1" : "0"); } catch (e) {} }
    if (open) load();
  }

  elToggle.addEventListener("click", function () { setOpen(!MR.open, true); });

  elTeam.addEventListener("change", function () {
    var key = elTeam.value, g = null;
    for (var i = 0; i < MR.groups.length; i++) if (MR.groups[i].key === key) g = MR.groups[i];
    if (!g) return;
    MR.g = g;
    var hit = g.rows[0];
    if (MR.fav && MR.fav.team === g.team && MR.fav.part === g.part) {
      for (var j = 0; j < g.rows.length; j++) if (g.rows[j].r.name === MR.fav.name) hit = g.rows[j];
    }
    MR.row = hit;
    saveFav();
    renderNames();
    render();
  });

  elName.addEventListener("change", function () {
    var i = parseInt(elName.value, 10);
    if (!MR.g || !(i >= 0 && i < MR.g.rows.length)) return;
    MR.row = MR.g.rows[i];
    saveFav();
    renderNames();
    render();
  });

  elGrid.addEventListener("click", function (ev) {
    var el = ev.target;
    while (el && el !== elGrid && !(el.getAttribute && el.getAttribute("data-day"))) el = el.parentNode;
    if (!el || el === elGrid) return;
    var d = parseInt(el.getAttribute("data-day"), 10);
    if (!(d >= 1 && d <= 31)) return;
    MR.selDay = d;
    render();
  });

  setOpen(false, false);   /* 기본 접힘 — 아래에서 저장된 열림 상태 복원 */
  try { if (localStorage.getItem(MR_LS_OPEN) === "1") setOpen(true, false); } catch (e) {}
  window.__mrDebug = function () { return { open: MR.open, loaded: !!MR.doc, selDay: MR.selDay, g: MR.g ? MR.g.key : null, name: MR.row ? MR.row.r.name : null, kind: window.__mrKindOf, base: window.__mrBase }; };
  window.__mrKindOf = kindOf;
  window.__mrBase = function (code) { return isOtCode(code) ? code.slice(0, -1) : code; };

  /* 스케쥴 탭으로 들어올 때(자정 지나 날짜가 바뀐 경우 포함) 오늘 강조·요약 갱신 */
  window.__mrOnSchedTab = function () {
    MR.today = kstToday();
    if (MR.open && MR.doc) render();
  };
})();
/* ==== MONTHLY-ROSTER-END ==== */
