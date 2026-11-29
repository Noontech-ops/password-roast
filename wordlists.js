// Common passwords, words, names, and pattern data for detection
// All data stays client-side — zero network requests

const COMMON_PASSWORDS = new Set([
  'password','123456','12345678','qwerty','abc123','monkey','1234567','letmein',
  'trustno1','dragon','baseball','iloveyou','master','sunshine','ashley','bailey',
  'passw0rd','shadow','123123','654321','superman','qazwsx','michael','football',
  'password1','password123','batman','login','welcome','admin','princess','starwars',
  'whatever','qwerty123','hello','charlie','donald','password2','qwerty1','hello123',
  'freedom','jordan23','fuckyou','hunter2','trustno1','ranger','buster','thomas',
  'robert','soccer','hockey','killer','george','andrew','harley','daniel',
  'joshua','matthew','jessica','pepper','zxcvbn','zxcvbnm','121212','696969',
  'mustang','access','love','master','diamond','solo','golfer','cookie',
  'bigdog','summer','tigger','ashley1','corvette','taylor','austin','merlin',
  'ginger','hammer','silver','angel','wizard','samantha','orange','jonathan',
  'jackson','phoenix','aaaaaa','11111','112233','121212','131313','232323',
  'internet','service','canada','hello1','scooter','lovely','purple','samson',
  'guitar','butter','united','peanut','cheese','thunder','junior','chicken',
  'sparky','snoopy','asshole','maggie','abcdef','abcdefg','yankees','dallas',
  'austin','rangers','falcon','andrea','steelers','jasmine','andrea','cowboys',
  'eagles','patriots','yankees','raiders','warrior','987654','232323','random',
  'nothing','soccer1','test','testing','password3','pa55word','p@ssword','passw0rd',
  'iloveu','changeme','secret','computer','michelle','yankee1','corvette1','ferrari',
  'porsche','mercedes','toyota','friends','flower','playboy','penguin','amateur',
  'dolphins','midnight','mustang1','elephant','creative','hotdog','samantha1',
  'anthony','william','richard','jennifer','stanley','johnson','security','garden',
  'spring','winter','autumn','fall2019','summer2020','winter2021','spring2022',
  'letmein1','welcome1','admin123','root','toor','pass','1234','12345','123456789',
  '1234567890','0987654321','password!','test123','guest','info','mysql','oracle',
  'ftp','backup','manager','owner','user','demo','temp','sample','public',
  'qweasd','1qaz2wsx','q1w2e3r4','zaq12wsx','1q2w3e4r','q1w2e3','zxcv1234'
]);

const COMMON_WORDS = new Set([
  'the','be','to','of','and','in','that','have','it','for','not','on','with','he',
  'as','you','do','at','this','but','his','by','from','they','we','say','her','she',
  'or','an','will','my','one','all','would','there','their','what','so','up','out',
  'if','about','who','get','which','go','me','when','make','can','like','time','no',
  'just','him','know','take','people','into','year','your','good','some','could',
  'them','see','other','than','then','now','look','only','come','its','over','think',
  'also','back','after','use','two','how','our','work','first','well','way','even',
  'new','want','because','any','these','give','day','most','love','hate','life',
  'baby','angel','demon','devil','happy','lucky','magic','power','super','ultra',
  'dark','light','fire','water','earth','wind','star','moon','sun','king','queen',
  'lord','lady','prince','knight','dragon','tiger','lion','bear','wolf','eagle',
  'hawk','falcon','cobra','viper','shark','whale','horse','pony','kitty','bunny',
  'puppy','kitten','fluffy','fuzzy','snowy','rocky','sandy','misty','shadow','ghost',
  'spirit','phantom','ninja','pirate','zombie','vampire','alien','robot','cyber',
  'alpha','beta','omega','delta','gamma','sigma','mega','giga','turbo','sonic',
  'speed','fast','quick','rapid','flash','bolt','thunder','storm','blaze','flame',
  'blizzard','frost','ice','cold','cool','hot','warm','chill','breeze','ocean',
  'river','lake','mountain','forest','garden','field','meadow','valley','canyon',
  'island','desert','jungle','paradise','heaven','dream','wonder','miracle','glory',
  'victory','champion','legend','hero','warrior','soldier','captain','general',
  'money','cash','gold','silver','diamond','crystal','ruby','pearl','jade',
  'music','guitar','piano','drums','bass','jazz','rock','blues','metal','punk',
  'disco','dance','party','club','game','play','sport','ball','goal','score',
  'home','house','room','door','window','table','chair','floor','wall','roof',
  'food','pizza','burger','taco','sushi','pasta','bread','cake','cookie','candy',
  'coffee','beer','wine','vodka','whiskey','juice','milk','water','soda','tea',
  'car','truck','bike','bus','train','plane','boat','ship','rocket','space',
  'phone','text','email','chat','snap','gram','tweet','post','blog','site',
  'code','hack','data','byte','pixel','cloud','server','network','system','matrix',
  'secret','hidden','mystery','puzzle','riddle','quest','mission','adventure',
  'forever','always','never','today','tonight','tomorrow','yesterday','morning',
  'night','midnight','dawn','dusk','sunset','sunrise','twilight','darkness',
  'batman','superman','spiderman','ironman','hulk','thor','wolverine','deadpool',
  'joker','harley','thanos','gandalf','frodo','yoda','vader','skywalker','potter',
  'hogwarts','naruto','goku','pikachu','mario','zelda','sonic','pacman','tetris',
  'minecraft','fortnite','roblox','pokemon','disney','marvel','avengers','jedi',
  'ring','lord','precious','hobbit','shire','mordor','gondor','rohan','elf','dwarf',
  'apple','google','amazon','microsoft','facebook','netflix','tesla','nike','adidas',
  'samsung','toyota','honda','ford','chevrolet','dodge','bmw','audi','mercedes',
  'orange','banana','mango','grape','lemon','cherry','peach','berry','melon','plum',
  'family','friend','brother','sister','mother','father','daughter','son','uncle',
  'cousin','husband','wife','girlfriend','boyfriend','partner','mate','buddy','pal',
  'school','class','teacher','student','college','university','degree','science',
  'math','english','history','art','music','sport','team','club','group','crew',
  'boston','chicago','dallas','denver','houston','miami','phoenix','seattle','austin',
  'atlanta','detroit','portland','orlando','tampa','vegas','york','angeles','francisco',
  'london','paris','tokyo','berlin','sydney','toronto','mumbai','dubai','rome','madrid',
  'america','england','france','germany','japan','china','india','brazil','canada',
  'australia','russia','mexico','spain','italy','korea','africa','europe','asia'
]);

const COMMON_NAMES = new Set([
  'james','john','robert','michael','david','william','richard','joseph','thomas',
  'christopher','charles','daniel','matthew','anthony','mark','donald','steven',
  'andrew','paul','joshua','kenneth','kevin','brian','george','timothy','ronald',
  'edward','jason','jeffrey','ryan','jacob','gary','nicholas','eric','jonathan',
  'stephen','larry','justin','scott','brandon','benjamin','samuel','raymond','gregory',
  'frank','alexander','patrick','jack','dennis','jerry','tyler','aaron','jose',
  'nathan','henry','peter','adam','douglas','zachary','walter','kyle','harold',
  'carl','arthur','gerald','roger','keith','jeremy','terry','lawrence','sean',
  'christian','austin','jesse','dylan','ethan','noah','logan','caleb','luke',
  'mary','patricia','jennifer','linda','barbara','elizabeth','susan','jessica',
  'sarah','karen','lisa','nancy','betty','margaret','sandra','ashley','dorothy',
  'kimberly','emily','donna','michelle','carol','amanda','melissa','deborah',
  'stephanie','rebecca','sharon','laura','cynthia','kathleen','amy','angela',
  'shirley','anna','brenda','pamela','emma','nicole','helen','samantha','katherine',
  'christine','debra','rachel','carolyn','janet','catherine','maria','heather',
  'diane','ruth','julie','olivia','joyce','virginia','victoria','kelly','lauren',
  'christina','joan','evelyn','judith','megan','andrea','cheryl','hannah','jacqueline',
  'martha','gloria','teresa','ann','sara','madison','frances','kathryn','janice',
  'jean','abigail','alice','judy','sophia','grace','denise','amber','doris',
  'marilyn','danielle','beverly','isabella','theresa','diana','natalie','brittany',
  'charlotte','marie','kayla','alexis','lori','max','charlie','buddy','cooper',
  'bailey','bear','duke','rocky','tucker','jack','oliver','leo','finn','milo',
  'loki','zeus','apollo','thor','rex','bruno','murphy','oscar','teddy','winston',
  'biscuit','oreo','shadow','luna','bella','daisy','lucy','molly','sadie','maggie',
  'chloe','sophie','stella','penny','zoe','lily','coco','roxy','gracie','mia',
  'nala','ruby','rosie','ellie','lola','pepper','ginger','willow','piper','nova'
]);

const KEYBOARD_WALKS = [
  'qwerty','qwertyuiop','asdfgh','asdfghjkl','zxcvbn','zxcvbnm',
  'qweasd','qweasdzxc','1234567890','1qaz2wsx','2wsx3edc','3edc4rfv',
  'qazwsx','wsxedc','edcrfv','rfvtgb','tgbyhn','yhnujm',
  'zaq1','xsw2','cde3','vfr4','bgt5','nhy6','mju7',
  '1qaz','2wsx','3edc','4rfv','5tgb','6yhn','7ujm','8ik','9ol','0p',
  'qazwsxedc','qazxswedc','zaqwsxcde','plokmijn','poiuytrewq','lkjhgfdsa',
  'mnbvcxz','1q2w3e','4r5t6y','7u8i9o','q1w2e3r4','1q2w3e4r5t',
  'zxcv1234','asdf1234','qwer1234','abcdef','abcdefgh','abcdefghij'
];

const KEYBOARD_ADJACENCY = {
  'q':'wa','w':'qeas','e':'wrds','r':'etfg','t':'rygh','y':'tuhj','u':'yijk','i':'uokl','o':'iplm','p':'ol',
  'a':'qwsz','s':'weadxz','d':'ersfxc','f':'rtdgcv','g':'tyfhvb','h':'uygjbn','j':'uihknm','k':'iojlm','l':'opk',
  'z':'asx','x':'zsdc','c':'xdfv','v':'cfgb','b':'vghn','n':'bhjm','m':'njk'
};

const SPORTS_TEAMS = new Set([
  'yankees','redsox','dodgers','cubs','mets','giants','braves','astros','cardinals',
  'phillies','orioles','tigers','twins','royals','rangers','mariners','padres','reds',
  'brewers','rockies','marlins','nationals','athletics','rays','angels','whitesox',
  'patriots','cowboys','steelers','packers','eagles','bears','niners','chiefs',
  'broncos','seahawks','ravens','saints','raiders','dolphins','colts','chargers',
  'falcons','vikings','lions','bengals','bills','texans','titans','jaguars','rams',
  'buccaneers','panthers','commanders','browns','jets','giants49ers',
  'lakers','celtics','warriors','bulls','heat','nets','knicks','sixers','suns',
  'bucks','clippers','maverick','rockets','spurs','nuggets','blazers','jazz',
  'raptors','pelicans','thunder','grizzlies','timberwolves','hawks','hornets',
  'cavaliers','pacers','pistons','wizards','magic','kings',
  'arsenal','chelsea','liverpool','mancity','manutd','barcelona','realmadrid',
  'bayern','juventus','psg','acmilan','inter','ajax','dortmund','benfica',
  'tottenham','everton','leicester','westham','wolves','leeds','newcastle'
]);

const MONTHS = ['january','february','march','april','may','june','july','august',
  'september','october','november','december','jan','feb','mar','apr','jun','jul',
  'aug','sep','sept','oct','nov','dec'];

const SEASONS = ['spring','summer','autumn','fall','winter'];

const PET_NAMES = new Set([
  'fluffy','buddy','max','charlie','bella','lucy','daisy','molly','lola','sadie',
  'maggie','bailey','sophie','chloe','luna','stella','penny','zoe','lily','rocky',
  'duke','bear','tucker','jack','cooper','rex','bruno','murphy','oscar','teddy',
  'shadow','ginger','coco','pepper','willow','piper','nala','ruby','rosie','milo',
  'leo','finn','loki','zeus','apollo','thor','oreo','biscuit','winston','oliver',
  'scout','blue','bandit','ace','diesel','moose','tank','zeus','hercules','simba',
  'tiger','kitty','mittens','whiskers','socks','patches','smokey','garfield','felix'
]);

export { COMMON_PASSWORDS, COMMON_WORDS, COMMON_NAMES, KEYBOARD_WALKS, KEYBOARD_ADJACENCY,
         SPORTS_TEAMS, MONTHS, SEASONS, PET_NAMES };
