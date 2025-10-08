'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a8297d555dd34879e8e48e1cf12acefa",
".git/config": "8b1e529cfe2b633ca348b150b8c6e6ce",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "f4bef0ce581a286f22a8807359554edb",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "3d66bdb83e132e1bca0ef6c70e0198c3",
".git/logs/refs/heads/main": "156e254ad4fabf68679730849081da0b",
".git/logs/refs/remotes/origin/main": "e9728bab8c7e82d3df6414fdd08bbb16",
".git/objects/00/2c21084fab294d09f8c903f42603306f7c674c": "220ff07d639ae863427698f6293a870b",
".git/objects/01/0d9d139a7ee5010f012a0642e1e499ea50a3f9": "96edaa545ea51e99f0980530079264c6",
".git/objects/01/574c00d7e86ca8a19607635a1ad34582a48330": "5953f4879fad406dec9595a2928e29f0",
".git/objects/01/939a60291adfa1ae580b36e54aa466f652a39e": "6f5e50abb090ffb57dacbdfc97bf1aeb",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/10/e6a63c3a9cc0c6bd6e33ea7742a1c8ff2c2b7c": "2293095949e86e88a3539c5e78bdbf6b",
".git/objects/14/7131ffbacd8379249f3ec62bc9997e512c745d": "9b587371d1172fe3719467efc9b321d3",
".git/objects/1b/31a30112b080a96a6962c112ec2cd1502bc251": "de553ca63e9fbf13a5054fb50db17d40",
".git/objects/1b/347e049a787c8b038e01f7f6df030ad08ce4e4": "aeee4f62c1d104a292c41ab0a0932ae3",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/24/f5e82f6b89f82f8e39a3a3aa1fdf938836eb2b": "65850a8b917c70d0b939a6fb86892022",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2e/97f288ed30a582560efaa3d8ea2737437f9ead": "503167c740463c7824317cc2bbed0c35",
".git/objects/30/3b5f2a0056b3a7320a4c02586472cac28478ce": "ba38d90c674562722f154b0d89e2f4cb",
".git/objects/31/8224b5fea1cacc631d111a6f4b80bb76ea3386": "d65287b8ad2307b4e02295504142bdb0",
".git/objects/36/8c3997dedf14de9fb6f5cdf18002bf0a0ce3f8": "72816503e445e6fd74ccab84ec7c70eb",
".git/objects/3c/d386d0de4225b12eab5f94ae771cdf1978f229": "e23b0cfbbd194fa6d2153d959d3f6a76",
".git/objects/41/9260446e848d74da5d86fec72e11773800508a": "289e2d7a1f84bb57c7a51f21a19871a1",
".git/objects/43/9acb4c43156555f957c4de37eb58cbf9740803": "b8da4ee00e270c5102643dba55a8c263",
".git/objects/44/38de002c74a04995ee0520e3f0f4ee92a24338": "103663f0306f122d21ab4e21bc8e40c0",
".git/objects/49/32d94512aa7fe02b9efaf8ca9a5cac54eee73d": "7ae425b2e8ea8e4c3ba723513a71a23d",
".git/objects/4c/208c235e2db840efe3766b0d722748d0ba24f1": "e233791d91a7a5846f59e1b067e0f118",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/50/43b1cdfdab8617c4883990de9c4f4246f8dec1": "ade769f2ae03f9fb16d866295e89a31a",
".git/objects/57/14576e37f4eaeaa4787d0cca74442db1fe9dcd": "516f47eed1269295249dd010861e8960",
".git/objects/59/52b4106955f94441644e154ec584884a64274d": "65c542f984bb52abe9dcb14db08aa019",
".git/objects/5d/530efd9498e9e2a64c3683aa219c0643123f70": "8872a7518f984456897cc344764c3fd6",
".git/objects/5f/3892cf1024924be882267470f262190c2bb284": "77983ac9670dea5c977dff7de526f701",
".git/objects/66/fc3b84b4cc6f1cce286ac4b55415c9a18d3298": "07f25a5813c13eb8399e341580c24237",
".git/objects/67/bb595dcef7ec9d740bb4f571994b7d30c6edfd": "071a74fd1b7800719f742005a3dcdbae",
".git/objects/69/f07ebd85c1ae1ba8cb8087b3fcc061d261147a": "fe8c97577fb6039e998da2e0115571a5",
".git/objects/6a/28f6c109d7eacd7c0232e43659af0ce5b4cbda": "542cb800a64165aa11c1a1e912891a06",
".git/objects/6a/6261f9d6c367633270d43e21acbcdbecfb4bad": "5ea1dfef0a16e5e6763fb8af54ddb868",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/e7cfbd64d9a60bad873523ef9c4e1745fe4f97": "23e174ad264a8339798a3f1ce0867e75",
".git/objects/71/6eabb15b23e4ef70038721ca25096f95415a97": "43b023037d9658bfedfe1f49052502ab",
".git/objects/72/4a3ba2666be5369765524aae10d4b78c695240": "231a9afe1984bcd463ec5eda1998d7c6",
".git/objects/75/526f52d92ceb6504227df60b5509bbb6ff1615": "ad5f399f9182ace2734e5cab44b3b0ab",
".git/objects/7a/1e6b3c520a48e2510222e35ac8a222d863967b": "86ac635bff808f1104496d515b783dc4",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7f/927c00eff5278e05e77d403313ca88336b227a": "4de0f1a3db3102ab43c9beffea9a3b96",
".git/objects/80/f953d497ce14b80de26d16c8245a547535fa9c": "715dd4ecfb9766a34c4a0666848fd0d0",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8d/bec7644a581dc1347845feba76407183f9d358": "cfcaf10e397ec9b9cb15ac4c69d3b6e2",
".git/objects/92/192c5cb9ab3de54200a7436e52435d765b3420": "a8f2a67e3cddb7804242347a887a1825",
".git/objects/92/8218d8e8559c13dbe4d9e611fe369ae23bf9a6": "c8e98949e7bc0cdb09536dede6fe2119",
".git/objects/93/5e9875c8e0a1fdc39127f57d7b2b9e051f7a37": "e3c6ef8b32e3b13cc4aab3cda62ecc76",
".git/objects/94/8de51870ec701194099d376ce55135b5e0776d": "808c8e6094768e6bf2b0cfa125bf643d",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/98/1c347477d7111db3f63e4a5ba1e7a3d31854b8": "cc6309c10a6df4458e78cfc73ec43c65",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9b/c5396d7099d941809c71dff8ec8a3ea81e3565": "08e5823f108c651ec80c609416b81526",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/9f/21326beb7061e4bd660f23635477341c33ea9d": "b60a52661bd2f97dfc36c6d5d09fddae",
".git/objects/a9/920e4898225434dda020e077a915de26642814": "defb360b8cb73fd04298e11a09ae141b",
".git/objects/ab/0aa35702bc6aa0d1cb399caaa82784cefdde56": "f46e8e4bbfa45ca20981b3c50f39b9ef",
".git/objects/af/58e6e8d94b429aa850924cc8d70329428c7240": "fbf1b57f347f50ae7860c310a6663423",
".git/objects/b1/7ab58efb0cb871c938b15b81b21742b1554ea8": "b10d61571bc3ca82debe70c009abece5",
".git/objects/b2/65e1ea37e6dffe491fcc1324cdb4dc86c61bc5": "b8e66b298c994496b5f7bba61ebd01e7",
".git/objects/b4/bd29c88ec032073aee5b09b6255a54b9358d3a": "23335b00508433b58f9b44b8749ea01d",
".git/objects/b6/4bd400d1303daaeafb6904ad3d26c88fe1b353": "0373e42c458f6cf2fe71965c452a521f",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/bf/536068da23f6350ccc47f3aef6056575449630": "20f7a2f2cfe6a20f2869cf694e6073b1",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c7/ae69c10c5549d0e1ea2ca79afa6b7cd7962377": "d55579602f241a454463c4c08d45bec8",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/cf/ec0fcb34b67abb22d234dba42f38088db37445": "be8eaec24dd638469dc162925fef6ceb",
".git/objects/d1/1d7d0a22c2da6c87b657cc47984c8284948cd6": "7842404d9b42cf974941719ac122646e",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/dd/f44bc80a3ad745e6bb63827900ec2da6c8400d": "20e358ff1991cc24eeae82a7ceef7690",
".git/objects/e3/7ea84e43e58635f2cbb67f91c1904751a74d37": "2eb6ae5969f3fd552f3302e45e96348a",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/ba0c5e088000b49012647832aaabe5da3afba3": "ad22838b8bc6a7175af573d164ec20be",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/refs/heads/main": "24d47222b85fce7cc31ada89b38a8d73",
".git/refs/remotes/origin/main": "24d47222b85fce7cc31ada89b38a8d73",
"assets/AssetManifest.bin": "5de54690a6cfcbc67ec16473ceeaab37",
"assets/AssetManifest.bin.json": "ba410a13720492580e3d813083910d18",
"assets/AssetManifest.json": "ffb941508c9581a5939a952503c98be7",
"assets/assets/images/anggrek_merah.png": "b455dd6b807b306477f17125d19c1d28",
"assets/assets/images/anggrek_putih.png": "75b57ac6c16fbee9611931a05da0ce71",
"assets/assets/images/anggrek_ungu.png": "22a7e159b000252e473c5fce0b42a363",
"assets/assets/images/baby_breath.png": "59ef5b2abf5b0af941dd7c57ffe4cbbb",
"assets/assets/images/beflorist_logo.png": "d2d0bd9935fc6703d35ae77b00162cf1",
"assets/assets/images/dashboard_bg.jpg": "4d52b54fb1797c273b7bc8385372f6a2",
"assets/assets/images/gerbera_kuning.png": "4cfb369864db9296a964fa68df4844cb",
"assets/assets/images/gerbera_merah.png": "b585b016f30afdb1fb7b177ff2fb5790",
"assets/assets/images/gerbera_orange.png": "a2f04a4f5daa57c92954a203be8269dd",
"assets/assets/images/gerbera_pink.png": "85e8a623b923d5aab3d36cee7d4bcc0b",
"assets/assets/images/home_bg.jpg": "a39776d38fbe458c992bf2ad3f27644b",
"assets/assets/images/krisan_kuning.png": "2741fa2bf8bd17c79e86be31be4fac9b",
"assets/assets/images/krisan_pink.png": "9a0f10a0342b778ebc3fc221db18bb46",
"assets/assets/images/krisan_putih.png": "a5720c71101aef52602d39221445e4cc",
"assets/assets/images/lily_pink.png": "cb68efbe8e916089259cdb615acda12f",
"assets/assets/images/lily_putih.png": "5c5e240400b1abbc766c9537adad94c6",
"assets/assets/images/login_bg.jpg": "a39776d38fbe458c992bf2ad3f27644b",
"assets/assets/images/mawar_biru.png": "523e89981e65eedbade9f62b408bef27",
"assets/assets/images/mawar_merah.png": "cafb6d71f10c11bf801fc8891f90ebb5",
"assets/assets/images/mawar_pink.png": "65253153c7eb3849787591b6a0a365de",
"assets/assets/images/mawar_putih.png": "0167141a971b50ea8229eedd665d4a7a",
"assets/assets/images/register_bg.jpg": "a39776d38fbe458c992bf2ad3f27644b",
"assets/assets/images/tulip_merah.png": "d204e8414c1ac4a0021ab8ffc3c44f8b",
"assets/assets/images/tulip_pink.png": "8b3913237a7711d3d2a399a66279fa3c",
"assets/assets/images/tulip_putih.png": "8d8c94e0836884f51d4f1a7761051d25",
"assets/FontManifest.json": "97c2528ecc2fbf4093965257fdba1854",
"assets/fonts/MaterialIcons-Regular.otf": "88c931c1bfbe9cc3d427bf73b7acd314",
"assets/NOTICES": "ff399d357164845c013e674d1ed40f51",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Brands-Regular-400.otf": "4d8fbaee00efb1b269657e46ed78e174",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Regular-400.otf": "df86a1976d76bd04cf3fcaf5add2dd0f",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Solid-900.otf": "e151d7a6f42f17e9ea335c91d07b3739",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "37cea0ae6c4a81cc20fe20b2b0f40922",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ab5e6145c53295e69f68f5e57cde5603",
"/": "ab5e6145c53295e69f68f5e57cde5603",
"main.dart.js": "52cef73bf6131a6df88fe8e7678ff32f",
"manifest.json": "f5c719283775455ac542ac5a0939e7ba",
"version.json": "017f9170e80b18ddf436dce7eb685174"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
