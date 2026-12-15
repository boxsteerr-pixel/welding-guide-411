const CACHE_NAME = "welding-guide-411-fcf988e4a77e876ca210";
const CACHE_PREFIX = "welding-guide-411-";
const APP_ROOT = new URL("./", self.location.href);
const CORE_ASSETS = [
  "./css/pwa-update.css?v=2",
  "./js/pwa-update.js?v=3",
  "./css/mobile-header.css?v=2",
  "./js/system-time.js?v=1",
  "./",
  "./index.html",
  "./css/home-link.css?v=5",
  "./css/style.css",
  "./css/style.css?v=14",
  "./js/app.js",
  "./js/app.js?v=16",
  "./js/image-assets.js?v=1",
  "./assets/previews/glass-cleaning-mobile-01.webp",
  "./assets/previews/glass-cleaning-mobile-02.webp",
  "./assets/previews/glass-cleaning-mobile-03.webp",
  "./assets/previews/guide-wheel-height-mobile-01.webp",
  "./assets/previews/guide-wheel-height-mobile-02.webp",
  "./assets/previews/inspection-encoder-corrected-01.webp",
  "./assets/previews/inspection-encoder-mobile-notes-02.webp",
  "./assets/previews/inspection-optics-corrected-09.webp",
  "./assets/previews/inspection-optics-mobile-notes-03.webp",
  "./assets/previews/inspection-optics-mobile-notes-08.webp",
  "./assets/previews/inspection-wheel-corrected-02.webp",
  "./assets/previews/inspection-wheel-mobile-notes-01.webp",

  "./assets/images/procedures/inspection-displacement-mobile-notes-02-preview-mobile-v2.webp",
  "./assets/images/procedures/tia-sync-clear-v1-preview-mobile-v2.webp",
  "./js/update-state.js?v=2",
  "./data/manual.json",
  "./manifest.json",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/images/procedures/glass-cleaning-mobile-01.webp",
  "./assets/images/procedures/glass-cleaning-mobile-02.webp",
  "./assets/images/procedures/glass-cleaning-mobile-03.webp",
  "./assets/images/procedures/glass-cleaning-mobile-04.webp",
  "./assets/images/procedures/glass-cleaning-mobile-05.webp",
  "./assets/images/procedures/glass-cleaning-mobile-06.webp",
  "./assets/images/procedures/glass-cleaning-mobile-07.webp",
  "./assets/images/procedures/glass-cleaning-mobile-08.webp",
  "./assets/images/procedures/rofin-clean-01.webp",
  "./assets/images/procedures/rofin-clean-02.webp",
  "./assets/images/procedures/rofin-clean-03.webp",
  "./assets/images/procedures/rofin-clean-04.webp",
  "./assets/images/procedures/rofin-clean-05.webp",
  "./assets/images/procedures/rofin-clean-06.webp",
  "./assets/images/procedures/rofin-clean-07.webp",
  "./assets/images/procedures/rofin-clean-08.webp",
  "./assets/images/procedures/rofin-clean-09.webp",
  "./assets/images/procedures/rofin-clean-10.webp",
  "./assets/images/procedures/rofin-clean-11.webp",
  "./assets/images/procedures/width-alarm-check-mobile-01.webp",
  "./assets/images/procedures/width-alarm-check-mobile-02.webp",
  "./assets/images/procedures/laser-alarm-history-mobile-01.webp",
  "./assets/images/procedures/laser-alarm-history-mobile-02.webp",
  "./assets/images/procedures/laser-alarm-history-mobile-03.webp",
  "./assets/images/procedures/laser-alarm-history-corrected-04.webp",
  "./assets/images/procedures/laser-alarm-history-corrected-05.webp",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-01.webp",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-02.webp",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-03.webp",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-04.webp",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-05.webp",
  "./assets/images/procedures/qcds-parameters-clear-06.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-01.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-02.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-03.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-04.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-05.webp",
  "./assets/images/procedures/qcds-camera-change-mobile-06.webp",
  "./assets/images/procedures/tia-program-download-mobile-01.webp",
  "./assets/images/procedures/tia-program-download-mobile-02.webp",
  "./assets/images/procedures/tia-program-download-mobile-03.webp",
  "./assets/images/procedures/tia-sync-clear-v1.webp",
  "./assets/images/procedures/tia-program-download-corrected-05.webp",
  "./assets/images/procedures/tia-program-download-mobile-06.webp",
  "./assets/images/procedures/tia-program-download-corrected-07.webp",
  "./assets/images/procedures/guide-wheel-height-mobile-01.webp",
  "./assets/images/procedures/guide-wheel-height-mobile-02.webp",
  "./assets/images/procedures/inspection-encoder-mobile-notes-02.webp",
  "./assets/images/procedures/inspection-encoder-mobile-notes-03.webp",
  "./assets/images/procedures/inspection-encoder-mobile-notes-04.webp",
  "./assets/images/procedures/inspection-wheel-mobile-notes-01.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-01.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-02.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-03.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-04.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-06.webp",
  "./assets/images/procedures/inspection-displacement-mobile-notes-07.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-01.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-02.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-03.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-04.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-05.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-06.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-07.webp",
  "./assets/images/procedures/inspection-optics-mobile-notes-08.webp",
  "./assets/images/procedures/inspection-encoder-corrected-01.webp",
  "./assets/images/procedures/inspection-wheel-corrected-02.webp",
  "./assets/images/procedures/inspection-displacement-corrected-05.webp",
  "./assets/images/procedures/inspection-optics-corrected-09.webp",
  "./assets/images/procedures/parker-pressure-01.webp",
  "./assets/images/procedures/parker-pressure-02.webp",
  "./assets/images/procedures/parker-pressure-03.webp",
  "./assets/images/procedures/parker-pressure-04.webp",
  "./assets/images/procedures/parker-pressure-05.webp"
].map(function (path) { return new URL(path, APP_ROOT).toString(); });

const DIGESTS = {
  "./css/pwa-update.css?v=2": "3be78ec120891231c9503b953ef1569dae0c98d59ef48956188bf00f34e23b95",
  "./js/pwa-update.js?v=3": "25de856a75f43d61277b748ff8ca337969421d93673c365438a0d7be096c227b",
  "./css/mobile-header.css?v=2": "e0762d45b14e5000cafbb14fa5a032ac27a13d5d4efca25a86a6871f1c0c502f",
  "./js/system-time.js?v=1": "5f315c2083fed287c8a52ebe48220658adfbf44891e48e9c2f8ac5181992aeb2",
  "./": "7d2a97778f18cbfc50cbad73db77b419cc73f65065550ed66594a8bc91667cb2",
  "./index.html": "7d2a97778f18cbfc50cbad73db77b419cc73f65065550ed66594a8bc91667cb2",
  "./css/home-link.css?v=5": "00bbb2b3a1ba6bc42755b6341ec5feba0ed28272c117242f18a1e4583b27b9e2",
  "./css/style.css": "71c0e319b8972e7d18568bbcbebbfb4bb60e163680a8a00c99a83fa29046a65e",
  "./css/style.css?v=14": "71c0e319b8972e7d18568bbcbebbfb4bb60e163680a8a00c99a83fa29046a65e",
  "./js/app.js": "0610ab7982a5ece7c3e54a284b286c74a3876eabf7bdad27d8db7499aee4a831",
  "./js/app.js?v=16": "0610ab7982a5ece7c3e54a284b286c74a3876eabf7bdad27d8db7499aee4a831",
  "./js/image-assets.js?v=1": "8a3e71e7b8666df83e5d64cb28ffafcf350878f7046618ed93b684d2cec83b19",
  "./assets/previews/glass-cleaning-mobile-01.webp": "3a54c5517804c79b17f1452f0750fd4680c3fdc4a456384eceed4d0cc87384e9",
  "./assets/previews/glass-cleaning-mobile-02.webp": "b3ae7154641c4c331fbc2058290da780236723a00e0ea61dd5b2c44f2d442df2",
  "./assets/previews/glass-cleaning-mobile-03.webp": "5d48aa6d6210ba76e6343eb76ae881bee72231a52008c8b9f31959450b8fe510",
  "./assets/previews/guide-wheel-height-mobile-01.webp": "4e8805d2899af8e80ee0ef0276a1270d44d2e42aeb7033dc3c5a1db8f34068ad",
  "./assets/previews/guide-wheel-height-mobile-02.webp": "05e35d777be4a086c624064fa820d11c8672769a65ce6e1a4eb5441c29d0408c",
  "./assets/previews/inspection-encoder-corrected-01.webp": "3ec749430c9641c905ba4e3a1ddd06889c0a572dc9c46b95269191e22ec37b1a",
  "./assets/previews/inspection-encoder-mobile-notes-02.webp": "7c4f5806cc11e5d8fc37325950fa70fae1aff9c0efb03141692ce559f38e70bb",
  "./assets/previews/inspection-optics-corrected-09.webp": "f113250b1175ed5b3e92827bb422d3a58c5cb7311396282bbffe6bda7e396780",
  "./assets/previews/inspection-optics-mobile-notes-03.webp": "116947f4065232f2839243d244fc1895d8ed0d46886af4c48a7f860db3937b4a",
  "./assets/previews/inspection-optics-mobile-notes-08.webp": "ccb950242d24d716732c396c164a47d56c1820491f346326e214d707dc9f1a59",
  "./assets/previews/inspection-wheel-corrected-02.webp": "acb8b27acaf1ec067132d7266f4c4c2aae1894eaee07cddeb35964d74ba62740",
  "./assets/previews/inspection-wheel-mobile-notes-01.webp": "61df5ee92eaec8002af84d0f81e6fe1716e553cf45579c63e486bcf490598c9e",
  "./assets/images/procedures/inspection-displacement-mobile-notes-02-preview-mobile-v2.webp": "ee9644719265a400ea761c53d738859b6d61125ab4026d7bbccfb01089dca3ae",
  "./assets/images/procedures/tia-sync-clear-v1-preview-mobile-v2.webp": "7304b77eae1399891a54caa9eaa624c9748c3ab51ce84ba3ad3c8968468a5449",
  "./js/update-state.js?v=2": "354a1bc405602e7fbaad421cfbf16ae38e139c7cfb0e527a9749c834d160c1c7",
  "./data/manual.json": "38f97aa32552b2e6fafcda851426672a5f1bfa0b2fb3c6ad3eabb5699832ce98",
  "./manifest.json": "18f64c69e2ca07cbe614c422f4a283b6d7b09e3e8716c86fc3a3b3a2acf6d4b9",
  "./assets/icons/icon.svg": "36f6f96d1f72536b044c766a72ccb9f1a32972b41be29f50e50dc169036a3d41",
  "./assets/icons/icon-192.png": "14d4ac8828e1b27e5a1de20c662c372f0cbf9c8d724639adfe40e61f3f6c2d11",
  "./assets/icons/icon-512.png": "2747913e420df66c843837ddee6d127a7764071a20400f0e8c9f1a263de470e3",
  "./assets/images/procedures/glass-cleaning-mobile-01.webp": "3c4d32603efb5201686eb0e413e8b2216ab563f484ed8c66e2c1420525728026",
  "./assets/images/procedures/glass-cleaning-mobile-02.webp": "0ba71f02dea2d758e7e9e094247c014cfda32174ba72fc5313c9b2ce879cdef8",
  "./assets/images/procedures/glass-cleaning-mobile-03.webp": "c831cb465a370a5960b90cdf4f4436cf8cb803bdae880b71fae21859ea6442e4",
  "./assets/images/procedures/glass-cleaning-mobile-04.webp": "c4a04d80760baef9754130ed134358818876d6a389e77e4f2f6fef67744fc05a",
  "./assets/images/procedures/glass-cleaning-mobile-05.webp": "a270908607f6185df9e984b33b5d5819c70c2d341b276e22653b0a81a5322997",
  "./assets/images/procedures/glass-cleaning-mobile-06.webp": "611f16fd56a34617f605fb2ef0dbc36b5fc9f5820c66ded6f0ca3d86219457d0",
  "./assets/images/procedures/glass-cleaning-mobile-07.webp": "96947898551dc887c7f549209c953f9d325182d5f4ff9e84a1d375ea840055c9",
  "./assets/images/procedures/glass-cleaning-mobile-08.webp": "6041a771310421fc9ba83699e300081239067c09bb149229a76d26374a44767e",
  "./assets/images/procedures/rofin-clean-01.webp": "9c82875f66c26b6ea680838a47e3ecadd56a39f9645e80a21082e6cccb5badaa",
  "./assets/images/procedures/rofin-clean-02.webp": "593a01739cf5b7e85e75839eca1e7bcc16a008847294f30158aa7b2c1683780a",
  "./assets/images/procedures/rofin-clean-03.webp": "a6c34737143e5ead16ed71b6d74f6925e588fd81c0f421b93a4844c166feff64",
  "./assets/images/procedures/rofin-clean-04.webp": "fd345dfbe71e234e34bfde9a92a60de258bcd2b5b45e91faa489b58c60cde993",
  "./assets/images/procedures/rofin-clean-05.webp": "f7c95662d08c706f72aae5362b1173ca5d0d8e0934ea5c41be9e157cb4b44f13",
  "./assets/images/procedures/rofin-clean-06.webp": "ad9e68f12249306d4d026ed2acb66cc0a90fa9a48c4e3b8945867674d07aee4f",
  "./assets/images/procedures/rofin-clean-07.webp": "fae267f8b861083a882ce6a0e1572ea5df74eaaacf456fccefac1eeb80c34b05",
  "./assets/images/procedures/rofin-clean-08.webp": "6c0cf1cf6dff9f927f05596548d27a7086aaa6532fe36e8bc8c7453258e03d09",
  "./assets/images/procedures/rofin-clean-09.webp": "1ff25a7905efd243e72ad6e55681d5e49a7eb0f9f31370495f7c89c81c50ca43",
  "./assets/images/procedures/rofin-clean-10.webp": "979bb725999837d74f0391312ff76cd575dffa6f217860c632a1f49d7bd4a9c8",
  "./assets/images/procedures/rofin-clean-11.webp": "622a008c7f5d982934a7334d6456842982ee14c94f9cb746f199bde9be5acc13",
  "./assets/images/procedures/width-alarm-check-mobile-01.webp": "2a45d447848f17cb43aa127d0d4bf5b5cb1f9c124011194619d7a1f179e0b6aa",
  "./assets/images/procedures/width-alarm-check-mobile-02.webp": "55a7cafba27dec396118684f9e84c39ee435784a61da0b144cd68898e8c711d1",
  "./assets/images/procedures/laser-alarm-history-mobile-01.webp": "f041203b0273889476ab9c9979462ec3f85c609fa9dd741d693eeb2e96d093bc",
  "./assets/images/procedures/laser-alarm-history-mobile-02.webp": "af5703579e410a3316b7313c5167c0471e2fad1a8ccd950428c7f9dbc1bdc0c1",
  "./assets/images/procedures/laser-alarm-history-mobile-03.webp": "3a5aa3a1f4a1b350fb4902482f95e778a04f0dc3202d00300931dad1c8a5b02d",
  "./assets/images/procedures/laser-alarm-history-corrected-04.webp": "4232877a1fc260a5ff9f215e5f148760996f6c0ced3ec893a62d32a40d63fe0a",
  "./assets/images/procedures/laser-alarm-history-corrected-05.webp": "c352260b7489414e45d43522be383f8efea399b086dae5c48c5f2ee7e08e7691",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-01.webp": "7860fb439f0f865c068ec1be3ccb7341ec5b6593d97137b3e4c1a22cb1a3ede8",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-02.webp": "8f2472a0b22743d87bea56d5c41b9355d3c62f77f5d64d73bbbf5821284837b1",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-03.webp": "131a82029a4f746100bfc7d43e86e312bbd17351310f247ca1ba503ddcd918c9",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-04.webp": "22d609ce45a1d180d3afcada8f7cbdebbfc16cab6495abb42307d75c24159028",
  "./assets/images/procedures/qcds-sensor-parameters-mobile-05.webp": "5dd0a6729bc24a8d0b645ad1aa5212767a52f3d455368ceaba9f963a0efcb7d5",
  "./assets/images/procedures/qcds-parameters-clear-06.webp": "dba9dc6fc7f458ac1a8b1f9da68b3e7e09a42241c4c4cef785d44bee83b1b37c",
  "./assets/images/procedures/qcds-camera-change-mobile-01.webp": "2c9dfc65417841da00486386655ac39ca209eb2da0ce4dbc6829deec856d7010",
  "./assets/images/procedures/qcds-camera-change-mobile-02.webp": "4c90c9f7551cd200f8a500d80d080effea8304050f4b998e8d15da26a2950992",
  "./assets/images/procedures/qcds-camera-change-mobile-03.webp": "480a0de00d531753f56628b58905cbf49b1ef6c614c046c11e1b721e4ba94692",
  "./assets/images/procedures/qcds-camera-change-mobile-04.webp": "5c522b52f92c2d28baf9cc5695b20c27a9937def0af51305ba0ee3de65ffb019",
  "./assets/images/procedures/qcds-camera-change-mobile-05.webp": "b9b22889d69e6c9ff9d6e1064e11be68bd1f662233d35b17e4d4da93d7072cb0",
  "./assets/images/procedures/qcds-camera-change-mobile-06.webp": "fb7ed967fd97aa9888b98e7032280b1923d35a7c2495ce71663078eeda5d1739",
  "./assets/images/procedures/tia-program-download-mobile-01.webp": "f7c4379017f0f540c25d671530e77e469689ea9786ff44ef4baf717fd37fba2a",
  "./assets/images/procedures/tia-program-download-mobile-02.webp": "c9b56cb9b02ca81c42b0d87b4cc543c2bf607c5ccb6633534bcc6f5c76691615",
  "./assets/images/procedures/tia-program-download-mobile-03.webp": "f1739a545a4da649205ed9e2f109c12d12b01c3671d90844295ac0f5f0b4f2d4",
  "./assets/images/procedures/tia-sync-clear-v1.webp": "cf316c7fafacbc2032b7c92b3b21c46f68a233e35e0e6f62a95d8758b860ba80",
  "./assets/images/procedures/tia-program-download-corrected-05.webp": "69ec0448f7c9e91488acfc784d3807391844d9efeefe611f72f36d30110d5e67",
  "./assets/images/procedures/tia-program-download-mobile-06.webp": "5d773df4786c26aa4f369c02b686e0e4c4beadd1038a7648cb2734b7c3be850a",
  "./assets/images/procedures/tia-program-download-corrected-07.webp": "c75d4cfb6025574c30e5ef1f03b13f78d7d4f1c4801beaf0e0f4a8b95d086091",
  "./assets/images/procedures/guide-wheel-height-mobile-01.webp": "02d73d21f74769eb6032ed9ee14dcbe91564913efc8b760b8ea39b9372601d6b",
  "./assets/images/procedures/guide-wheel-height-mobile-02.webp": "63f5df2045d1ce419551f85ccdcccd88d10ac156b7784a01b383c07bf8e1f40d",
  "./assets/images/procedures/inspection-encoder-mobile-notes-02.webp": "03aef4582f5c75db6b274811cade8a3dbb669184f91b36eb47810eedd4674022",
  "./assets/images/procedures/inspection-encoder-mobile-notes-03.webp": "5878b694440735f6411950b52fe28664d690773d14b2808d89e7eeefefb87908",
  "./assets/images/procedures/inspection-encoder-mobile-notes-04.webp": "0debd768eae220e642869e5b521036c71f4636a26e1f02edc24da1be58cb32ee",
  "./assets/images/procedures/inspection-wheel-mobile-notes-01.webp": "bdbd7d6dcfb9308a77ba0e0fa2b2ab8cc95e838c6a10911260d7d1c8dc68aac0",
  "./assets/images/procedures/inspection-displacement-mobile-notes-01.webp": "13778a21dbeb7f0802e3e2ff86dc22ac8d28ab125474e58699a78dec1ec3824b",
  "./assets/images/procedures/inspection-displacement-mobile-notes-02.webp": "25dc5f6b7fc5561d950f1ce730338a2ded7b01357984e84c3bc205c7c327d8c1",
  "./assets/images/procedures/inspection-displacement-mobile-notes-03.webp": "f2860ba602ecb28b5009469201a8ec3276e5d814385ef3dfb2447147877783bc",
  "./assets/images/procedures/inspection-displacement-mobile-notes-04.webp": "f92be95bf6a6584a7b32c2338306ac3e77b98da5bb8cd8d3645a9a2c88bcdab7",
  "./assets/images/procedures/inspection-displacement-mobile-notes-06.webp": "6ead422b93a9632d03546131e0bb9ef26db107e43cca0c4032119df7b2efb909",
  "./assets/images/procedures/inspection-displacement-mobile-notes-07.webp": "6210391c21832e5bffd67fe5277ce012740feddaa2c20f71f17e20abb860fd30",
  "./assets/images/procedures/inspection-optics-mobile-notes-01.webp": "d5c04034d902146fba16f09a0b613102ba2a1b6a0a40acb0eb1f6e8c22b94987",
  "./assets/images/procedures/inspection-optics-mobile-notes-02.webp": "65ac1f0a358a52822e7531d7e4efd263e88c2a152c2c42a5d7f4da77b6c206dd",
  "./assets/images/procedures/inspection-optics-mobile-notes-03.webp": "5def9bfe363d4b2c2c6c6c8b5d1718bc23a5c62646fb89703ce9667518152bad",
  "./assets/images/procedures/inspection-optics-mobile-notes-04.webp": "79420cfb2d8e714e5ee4b67c0a596377722be4144cdf3c597696be86dbd2a9e2",
  "./assets/images/procedures/inspection-optics-mobile-notes-05.webp": "0294649d585a9dfe443e7e90a72bca13ccbde8f532b520fb741d3d79ff6f1a4a",
  "./assets/images/procedures/inspection-optics-mobile-notes-06.webp": "cfff88ef189750add52cc1ae4b258c4f32c86b119fb24716c4bfb769235eb95c",
  "./assets/images/procedures/inspection-optics-mobile-notes-07.webp": "957aa57093f2e2b61d8dbd4e5e552f569cfef1816b6b6586974bdc3ab96b743e",
  "./assets/images/procedures/inspection-optics-mobile-notes-08.webp": "cac91b68a2d3ae8e0c60c6e779a9cdb39c9ae9b127e530b4440626cc9440e252",
  "./assets/images/procedures/inspection-encoder-corrected-01.webp": "f5109df12aebf2024ff935bf9464311cc20841883c3bd63aab8a38955128d8b3",
  "./assets/images/procedures/inspection-wheel-corrected-02.webp": "2ef2116895fad2c3f45bc7fabd0496254720389f776460f7931e1f6867d8be90",
  "./assets/images/procedures/inspection-displacement-corrected-05.webp": "9a03661314473cfcb54708b83bb79ec2d6b5179604b9e08abce7918ceeb7e4f0",
  "./assets/images/procedures/inspection-optics-corrected-09.webp": "d28a792ca926db338ac18e941e63023356b8ccd4e36784ea7c2025de1d54dc54",
  "./assets/images/procedures/parker-pressure-01.webp": "a44f969490a0c15a64627bc8b6bc5fa82d6178947e068be8fbded4fcf5797a54",
  "./assets/images/procedures/parker-pressure-02.webp": "90dfb29dad94bbf7ac339cbd03e1a58ce866b9597c354c667bef4af0fed9ffa4",
  "./assets/images/procedures/parker-pressure-03.webp": "dd701c2798a27cd53dd3974b6c2487832377eea27feea739ef673c5f783f054d",
  "./assets/images/procedures/parker-pressure-04.webp": "366cb7c37bd5ce832ae72cc541959cb9d805c807f9cf8626a8daf346805c7e9d",
  "./assets/images/procedures/parker-pressure-05.webp": "6ee68e695a6160d8ebb2bb7e556bee94f0080ee6e3ac610b361b9e9b89165e62"
};
const assets = new Set(CORE_ASSETS);
const entry = new URL("./index.html", APP_ROOT).href;

async function verified(url, response) {
  if (!response || !response.ok || response.redirected) throw Error("Missing asset " + url);
  let data = await response.clone().arrayBuffer();
  if (url === APP_ROOT.href || /\.(html|css|js|json|svg)$/.test(new URL(url).pathname)) {
    data = new TextEncoder().encode(new TextDecoder().decode(data).replace(/\r\n/g, "\n"));
  }
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  if (hex !== DIGESTS["./" + url.slice(APP_ROOT.href.length)]) throw Error("Mixed release " + url);
  return response;
}

async function installRelease() {
  const cache = await caches.open(CACHE_NAME);
  let next = 0;
  // A failed install never activates. Keep verified parts for a retry.
  async function download() {
    while (next < CORE_ASSETS.length) {
      const url = CORE_ASSETS[next++];
      const saved = await cache.match(url);
      if (saved) {
        try { await verified(url, saved); continue; } catch { /* repair */ }
      }
      const response = await fetch(url, { cache: "no-store", priority: "low" });
      await cache.put(url, await verified(url, response));
    }
  }
  const results = await Promise.allSettled(Array.from({length: 3}, download));
  const failure = results.find(result => result.status === "rejected");
  if (failure) throw failure.reason;
}

self.addEventListener("install", event => event.waitUntil(installRelease()));

// Use the browser's waiting lifecycle, including for legacy SKIP_WAITING messages.
// Never take over a document that started on an earlier release.
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
    .map(name => caches.delete(name)))));
});

async function readAsset(url) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(url);
  if (cached) return cached;
  const response = await verified(url, await fetch(url, {cache:"no-store"}));
  await cache.put(url, response.clone());
  return response;
}

// On-demand status checks never fetch. Repair fetches only missing or invalid
// resources after an explicit user action and applies the same release digest.
self.addEventListener("message", function (event) {
  if (!event.ports[0] || !["OFFLINE_CHECK", "OFFLINE_REPAIR"].includes(event.data?.type)) return;
  const port = event.ports[0], repair = event.data.type === "OFFLINE_REPAIR";
  event.waitUntil((async function () {
    if (!await caches.has(CACHE_NAME) && !repair) return {complete:false, version:CACHE_NAME};
    const cache = await caches.open(CACHE_NAME);
    for (const url of CORE_ASSETS) {
      let valid = false;
      try { const response = await cache.match(url); if (response) { await verified(url, response); valid = true; } } catch (_) {}
      if (!valid && repair) {
        try { const response = await verified(url, await fetch(url, {cache:"no-store", priority:"low"})); await cache.put(url, response); valid = true; } catch (_) {}
      }
      if (!valid) return {complete:false, version:CACHE_NAME};
      // Yield between large images, leaving the operator's page responsive.
      await new Promise(resolve => setTimeout(resolve, 0));
    }
    return {complete:true, version:CACHE_NAME};
  })().then(result => port.postMessage(result)).catch(() => port.postMessage({complete:false,version:CACHE_NAME})));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== APP_ROOT.origin || !url.pathname.startsWith(APP_ROOT.pathname)) return;
  if (request.mode === "navigate" && [APP_ROOT.pathname, new URL(entry).pathname].includes(url.pathname)) {
    event.respondWith(readAsset(entry));
  } else if (assets.has(url.href)) {
    event.respondWith(readAsset(url.href));
  }
});
