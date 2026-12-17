import asset0 from '../../image/characters/bear-reference-xiaoqian-v2.png';
import asset1 from '../../image/characters/bear-reference-kaka-v2.png';
import asset2 from '../../image/costumes/bear-reference-mint.png';
import asset3 from '../../image/costumes/bear-reference-rose.png';
import asset4 from '../../image/costumes/bear-reference-winter.png';
import asset5 from '../../image/costumes/bear-reference-street.png';
import asset6 from '../../image/costumes/bear-reference-magic.png';
import asset7 from '../../image/costumes/bear-reference-sunshine.png';
import asset8 from '../../image/costumes/bear-reference-bunny.png';
import asset9 from '../../image/costumes/bear-reference-teapot.png';
import { bearFrameRect } from './bearActionFrames.js';
// Entries may share a 4x4 texture (startFrame 0 / 8). One common scale preserves pose anatomy.
export const BEAR_ACTION_DEFINITIONS = [
  {
    "file": "characters/bear-reference-xiaoqian-v2.png",
    "character": "xiaoqian",
    "costumeId": "default",
    "cols": 4,
    "rows": 2,
    "startFrame": 0,
    "pivots": [
      [
        0.49704,
        0.99575
      ],
      [
        0.44658,
        0.99582
      ],
      [
        0.47527,
        0.99583
      ],
      [
        0.51187,
        0.99577
      ],
      [
        0.60763,
        0.99577
      ],
      [
        0.47432,
        0.99575
      ],
      [
        0.49288,
        0.99574
      ],
      [
        0.51008,
        0.99585
      ]
    ],
    "rects": [
      [
        23,
        18,
        338,
        471
      ],
      [
        368,
        18,
        365,
        478
      ],
      [
        782,
        18,
        364,
        480
      ],
      [
        1175,
        18,
        337,
        473
      ],
      [
        10,
        531,
        367,
        473
      ],
      [
        359,
        530,
        370,
        471
      ],
      [
        787,
        531,
        351,
        470
      ],
      [
        1212,
        531,
        248,
        482
      ]
    ],
    "referenceHeight": 478,
    "flipX": true
  },
  {
    "file": "characters/bear-reference-kaka-v2.png",
    "character": "kaka",
    "costumeId": "default",
    "cols": 4,
    "rows": 2,
    "startFrame": 0,
    "pivots": [
      [
        0.49364,
        0.99577
      ],
      [
        0.44109,
        0.99583
      ],
      [
        0.48333,
        0.99582
      ],
      [
        0.50326,
        0.99578
      ],
      [
        0.41715,
        0.99572
      ],
      [
        0.49854,
        0.99576
      ],
      [
        0.50155,
        0.99577
      ],
      [
        0.51681,
        0.9958
      ]
    ],
    "rects": [
      [
        71,
        20,
        236,
        473
      ],
      [
        404,
        21,
        348,
        480
      ],
      [
        782,
        21,
        330,
        478
      ],
      [
        1192,
        21,
        307,
        474
      ],
      [
        20,
        535,
        344,
        467
      ],
      [
        391,
        532,
        342,
        472
      ],
      [
        797,
        533,
        323,
        473
      ],
      [
        1208,
        535,
        238,
        476
      ]
    ],
    "referenceHeight": 476,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-mint.png",
    "character": "xiaoqian",
    "costumeId": "mint",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.49778,
        0.99361
      ],
      [
        0.43307,
        0.99361
      ],
      [
        0.46642,
        0.99361
      ],
      [
        0.48712,
        0.99361
      ],
      [
        0.4243,
        0.99329
      ],
      [
        0.50386,
        0.99327
      ],
      [
        0.49606,
        0.99331
      ],
      [
        0.51705,
        0.99333
      ]
    ],
    "rects": [
      [
        54,
        7,
        225,
        313
      ],
      [
        355,
        7,
        254,
        313
      ],
      [
        664,
        7,
        268,
        313
      ],
      [
        992,
        7,
        233,
        313
      ],
      [
        47,
        325,
        251,
        298
      ],
      [
        342,
        325,
        259,
        297
      ],
      [
        667,
        325,
        254,
        299
      ],
      [
        1012,
        325,
        176,
        300
      ]
    ],
    "referenceHeight": 309,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-mint.png",
    "character": "kaka",
    "costumeId": "mint",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.50309,
        0.99336
      ],
      [
        0.44421,
        0.9934
      ],
      [
        0.46473,
        0.99342
      ],
      [
        0.50966,
        0.9934
      ],
      [
        0.43833,
        0.99327
      ],
      [
        0.49798,
        0.99327
      ],
      [
        0.50685,
        0.99331
      ],
      [
        0.52778,
        0.99336
      ]
    ],
    "rects": [
      [
        87,
        629,
        162,
        301
      ],
      [
        358,
        629,
        242,
        303
      ],
      [
        672,
        629,
        241,
        304
      ],
      [
        1004,
        628,
        207,
        303
      ],
      [
        56,
        939,
        227,
        297
      ],
      [
        354,
        939,
        247,
        297
      ],
      [
        683,
        939,
        219,
        299
      ],
      [
        1012,
        939,
        162,
        301
      ]
    ],
    "referenceHeight": 300,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-rose.png",
    "character": "xiaoqian",
    "costumeId": "rose",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.49279,
        0.99346
      ],
      [
        0.43668,
        0.99353
      ],
      [
        0.484,
        0.99342
      ],
      [
        0.50701,
        0.99344
      ],
      [
        0.41256,
        0.99324
      ],
      [
        0.514,
        0.99322
      ],
      [
        0.51339,
        0.99324
      ],
      [
        0.55031,
        0.99338
      ]
    ],
    "rects": [
      [
        79,
        8,
        208,
        306
      ],
      [
        372,
        8,
        229,
        309
      ],
      [
        667,
        13,
        250,
        304
      ],
      [
        983,
        9,
        214,
        305
      ],
      [
        73,
        321,
        223,
        296
      ],
      [
        352,
        322,
        250,
        295
      ],
      [
        668,
        320,
        224,
        296
      ],
      [
        999,
        320,
        159,
        302
      ]
    ],
    "referenceHeight": 305,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-rose.png",
    "character": "kaka",
    "costumeId": "rose",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.5,
        0.99329
      ],
      [
        0.45395,
        0.99333
      ],
      [
        0.46137,
        0.99329
      ],
      [
        0.5025,
        0.99329
      ],
      [
        0.40868,
        0.99329
      ],
      [
        0.49777,
        0.99324
      ],
      [
        0.49522,
        0.99327
      ],
      [
        0.50968,
        0.99336
      ]
    ],
    "rects": [
      [
        105,
        631,
        154,
        298
      ],
      [
        372,
        631,
        228,
        300
      ],
      [
        677,
        633,
        233,
        298
      ],
      [
        997,
        632,
        200,
        298
      ],
      [
        72,
        939,
        219,
        298
      ],
      [
        373,
        939,
        224,
        296
      ],
      [
        684,
        940,
        209,
        297
      ],
      [
        1004,
        940,
        155,
        301
      ]
    ],
    "referenceHeight": 297,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-winter.png",
    "character": "xiaoqian",
    "costumeId": "winter",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.51643,
        0.99363
      ],
      [
        0.4322,
        0.99363
      ],
      [
        0.48406,
        0.99363
      ],
      [
        0.53057,
        0.99363
      ],
      [
        0.43568,
        0.99338
      ],
      [
        0.4856,
        0.99336
      ],
      [
        0.50427,
        0.99336
      ],
      [
        0.5113,
        0.99342
      ]
    ],
    "rects": [
      [
        56,
        8,
        213,
        314
      ],
      [
        363,
        8,
        236,
        314
      ],
      [
        664,
        10,
        251,
        314
      ],
      [
        985,
        9,
        229,
        314
      ],
      [
        48,
        331,
        241,
        302
      ],
      [
        357,
        331,
        243,
        301
      ],
      [
        673,
        331,
        234,
        301
      ],
      [
        1007,
        330,
        177,
        304
      ]
    ],
    "referenceHeight": 310,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-winter.png",
    "character": "kaka",
    "costumeId": "winter",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.51111,
        0.99333
      ],
      [
        0.45494,
        0.99331
      ],
      [
        0.46795,
        0.99331
      ],
      [
        0.50461,
        0.99329
      ],
      [
        0.43305,
        0.99315
      ],
      [
        0.50211,
        0.99313
      ],
      [
        0.50221,
        0.9931
      ],
      [
        0.5,
        0.99313
      ]
    ],
    "rects": [
      [
        74,
        641,
        180,
        300
      ],
      [
        368,
        642,
        233,
        299
      ],
      [
        674,
        643,
        234,
        299
      ],
      [
        996,
        643,
        217,
        298
      ],
      [
        50,
        948,
        239,
        292
      ],
      [
        364,
        948,
        237,
        291
      ],
      [
        679,
        949,
        226,
        290
      ],
      [
        1013,
        949,
        165,
        291
      ]
    ],
    "referenceHeight": 296,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-street.png",
    "character": "xiaoqian",
    "costumeId": "street",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.5,
        0.9934
      ],
      [
        0.42063,
        0.99342
      ],
      [
        0.43882,
        0.99346
      ],
      [
        0.48876,
        0.9934
      ],
      [
        0.43898,
        0.99331
      ],
      [
        0.51389,
        0.99333
      ],
      [
        0.49588,
        0.99331
      ],
      [
        0.53161,
        0.99336
      ]
    ],
    "rects": [
      [
        66,
        12,
        183,
        303
      ],
      [
        343,
        10,
        252,
        304
      ],
      [
        671,
        14,
        237,
        306
      ],
      [
        1010,
        12,
        178,
        303
      ],
      [
        34,
        327,
        254,
        299
      ],
      [
        336,
        327,
        252,
        300
      ],
      [
        663,
        327,
        243,
        299
      ],
      [
        1001,
        327,
        174,
        301
      ]
    ],
    "referenceHeight": 302,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-street.png",
    "character": "kaka",
    "costumeId": "street",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.49444,
        0.99331
      ],
      [
        0.42383,
        0.99338
      ],
      [
        0.44304,
        0.9934
      ],
      [
        0.48857,
        0.99336
      ],
      [
        0.43822,
        0.99327
      ],
      [
        0.51394,
        0.99327
      ],
      [
        0.4938,
        0.99327
      ],
      [
        0.51977,
        0.99327
      ]
    ],
    "rects": [
      [
        67,
        639,
        180,
        299
      ],
      [
        341,
        639,
        256,
        302
      ],
      [
        670,
        639,
        237,
        303
      ],
      [
        1012,
        639,
        175,
        301
      ],
      [
        31,
        954,
        259,
        297
      ],
      [
        336,
        954,
        251,
        297
      ],
      [
        664,
        954,
        242,
        297
      ],
      [
        1001,
        954,
        177,
        297
      ]
    ],
    "referenceHeight": 299,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-magic.png",
    "character": "xiaoqian",
    "costumeId": "magic",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.49198,
        0.99371
      ],
      [
        0.44606,
        0.99381
      ],
      [
        0.46507,
        0.99375
      ],
      [
        0.52055,
        0.99373
      ],
      [
        0.42979,
        0.99338
      ],
      [
        0.46951,
        0.99327
      ],
      [
        0.51522,
        0.99336
      ],
      [
        0.5122,
        0.9934
      ]
    ],
    "rects": [
      [
        83,
        10,
        187,
        318
      ],
      [
        350,
        10,
        241,
        323
      ],
      [
        643,
        13,
        272,
        320
      ],
      [
        969,
        10,
        219,
        319
      ],
      [
        50,
        335,
        235,
        302
      ],
      [
        348,
        340,
        246,
        297
      ],
      [
        657,
        336,
        230,
        301
      ],
      [
        985,
        336,
        164,
        303
      ]
    ],
    "referenceHeight": 319,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-magic.png",
    "character": "kaka",
    "costumeId": "magic",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.50286,
        0.9934
      ],
      [
        0.43966,
        0.99346
      ],
      [
        0.4383,
        0.99329
      ],
      [
        0.49296,
        0.9934
      ],
      [
        0.39496,
        0.99333
      ],
      [
        0.49789,
        0.99324
      ],
      [
        0.49773,
        0.99331
      ],
      [
        0.51183,
        0.99329
      ]
    ],
    "rects": [
      [
        86,
        644,
        175,
        303
      ],
      [
        355,
        644,
        232,
        306
      ],
      [
        663,
        650,
        235,
        298
      ],
      [
        980,
        644,
        213,
        303
      ],
      [
        59,
        953,
        238,
        300
      ],
      [
        348,
        957,
        237,
        296
      ],
      [
        666,
        954,
        220,
        299
      ],
      [
        983,
        956,
        169,
        298
      ]
    ],
    "referenceHeight": 302,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-sunshine.png",
    "character": "xiaoqian",
    "costumeId": "sunshine",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.4939,
        0.99357
      ],
      [
        0.43182,
        0.99365
      ],
      [
        0.4924,
        0.99357
      ],
      [
        0.50644,
        0.99359
      ],
      [
        0.40265,
        0.9934
      ],
      [
        0.47719,
        0.99342
      ],
      [
        0.48458,
        0.99342
      ],
      [
        0.50272,
        0.99349
      ]
    ],
    "rects": [
      [
        84,
        6,
        164,
        311
      ],
      [
        347,
        6,
        242,
        315
      ],
      [
        657,
        9,
        263,
        311
      ],
      [
        980,
        6,
        233,
        312
      ],
      [
        53,
        326,
        226,
        303
      ],
      [
        340,
        326,
        263,
        304
      ],
      [
        679,
        327,
        227,
        304
      ],
      [
        998,
        326,
        184,
        307
      ]
    ],
    "referenceHeight": 311,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-sunshine.png",
    "character": "kaka",
    "costumeId": "sunshine",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.49612,
        0.99331
      ],
      [
        0.45625,
        0.99331
      ],
      [
        0.48394,
        0.99331
      ],
      [
        0.48853,
        0.99331
      ],
      [
        0.3953,
        0.99329
      ],
      [
        0.50797,
        0.99329
      ],
      [
        0.48198,
        0.99324
      ],
      [
        0.52071,
        0.99333
      ]
    ],
    "rects": [
      [
        102,
        635,
        129,
        299
      ],
      [
        350,
        635,
        240,
        299
      ],
      [
        658,
        635,
        249,
        299
      ],
      [
        996,
        635,
        218,
        299
      ],
      [
        54,
        940,
        234,
        298
      ],
      [
        342,
        940,
        251,
        298
      ],
      [
        682,
        941,
        222,
        296
      ],
      [
        1008,
        940,
        169,
        300
      ]
    ],
    "referenceHeight": 296,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-bunny.png",
    "character": "xiaoqian",
    "costumeId": "bunny",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.49468,
        0.99363
      ],
      [
        0.43668,
        0.99353
      ],
      [
        0.45127,
        0.99351
      ],
      [
        0.50985,
        0.99353
      ],
      [
        0.41949,
        0.99336
      ],
      [
        0.51744,
        0.99327
      ],
      [
        0.48423,
        0.99331
      ],
      [
        0.48438,
        0.99338
      ]
    ],
    "rects": [
      [
        85,
        5,
        188,
        314
      ],
      [
        371,
        11,
        229,
        309
      ],
      [
        671,
        12,
        236,
        308
      ],
      [
        988,
        10,
        203,
        309
      ],
      [
        55,
        324,
        236,
        301
      ],
      [
        338,
        328,
        258,
        297
      ],
      [
        673,
        324,
        222,
        299
      ],
      [
        1007,
        324,
        160,
        302
      ]
    ],
    "referenceHeight": 310,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-bunny.png",
    "character": "kaka",
    "costumeId": "bunny",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.50714,
        0.99308
      ],
      [
        0.45581,
        0.99322
      ],
      [
        0.45928,
        0.9932
      ],
      [
        0.48936,
        0.9931
      ],
      [
        0.42627,
        0.9932
      ],
      [
        0.5,
        0.99313
      ],
      [
        0.49015,
        0.9932
      ],
      [
        0.51,
        0.99327
      ]
    ],
    "rects": [
      [
        107,
        640,
        140,
        289
      ],
      [
        371,
        640,
        215,
        295
      ],
      [
        675,
        641,
        221,
        294
      ],
      [
        1001,
        640,
        188,
        290
      ],
      [
        65,
        946,
        217,
        294
      ],
      [
        360,
        948,
        227,
        291
      ],
      [
        686,
        943,
        203,
        294
      ],
      [
        1004,
        944,
        150,
        297
      ]
    ],
    "referenceHeight": 293,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-teapot.png",
    "character": "xiaoqian",
    "costumeId": "teapot",
    "cols": 4,
    "rows": 4,
    "startFrame": 0,
    "pivots": [
      [
        0.50694,
        0.99355
      ],
      [
        0.42166,
        0.99357
      ],
      [
        0.47325,
        0.99357
      ],
      [
        0.5,
        0.99353
      ],
      [
        0.44064,
        0.99351
      ],
      [
        0.50644,
        0.99349
      ],
      [
        0.49767,
        0.99351
      ],
      [
        0.54088,
        0.99355
      ]
    ],
    "rects": [
      [
        86,
        4,
        144,
        310
      ],
      [
        365,
        4,
        217,
        311
      ],
      [
        657,
        4,
        243,
        311
      ],
      [
        997,
        4,
        205,
        309
      ],
      [
        50,
        318,
        219,
        308
      ],
      [
        353,
        318,
        233,
        307
      ],
      [
        678,
        318,
        215,
        308
      ],
      [
        1010,
        318,
        159,
        310
      ]
    ],
    "referenceHeight": 307,
    "flipX": false
  },
  {
    "file": "costumes/bear-reference-teapot.png",
    "character": "kaka",
    "costumeId": "teapot",
    "cols": 4,
    "rows": 4,
    "startFrame": 8,
    "pivots": [
      [
        0.5,
        0.99353
      ],
      [
        0.42166,
        0.99357
      ],
      [
        0.47107,
        0.99357
      ],
      [
        0.50246,
        0.99353
      ],
      [
        0.44118,
        0.99351
      ],
      [
        0.5,
        0.99349
      ],
      [
        0.5,
        0.99351
      ],
      [
        0.52215,
        0.99676
      ]
    ],
    "rects": [
      [
        94,
        631,
        130,
        309
      ],
      [
        365,
        631,
        217,
        311
      ],
      [
        658,
        631,
        242,
        311
      ],
      [
        997,
        631,
        203,
        309
      ],
      [
        49,
        945,
        221,
        308
      ],
      [
        355,
        945,
        231,
        307
      ],
      [
        678,
        945,
        213,
        308
      ],
      [
        1011,
        945,
        158,
        309
      ]
    ],
    "referenceHeight": 307,
    "flipX": false
  }
];
// Only explicitly approved imports belong here; draft atlases stay out of production bundles.
const approvedUrls = {"characters/bear-reference-xiaoqian-v2.png": asset0,"characters/bear-reference-kaka-v2.png": asset1,"costumes/bear-reference-mint.png": asset2,"costumes/bear-reference-rose.png": asset3,"costumes/bear-reference-winter.png": asset4,"costumes/bear-reference-street.png": asset5,"costumes/bear-reference-magic.png": asset6,"costumes/bear-reference-sunshine.png": asset7,"costumes/bear-reference-bunny.png": asset8,"costumes/bear-reference-teapot.png": asset9};
export const BEAR_ACTION_ART = BEAR_ACTION_DEFINITIONS.map(art => ({
  ...art, key: 'bear-atlas-' + art.file.replace(/[^a-z0-9-]/gi, '-'),
  url: approvedUrls[art.file],
}));
export function getBearActionArt(scene, character, costumeId = 'default') {
  // Never replace a paid outfit with the default costume during a skill.
  const art = BEAR_ACTION_ART.find(item => item.character === character && item.costumeId === (costumeId ?? 'default'));
  const key = art?.key + '-isolated';
  return art?.url && scene.textures.exists(key) && scene.textures.get(key).has(String((art.startFrame ?? 0) + 7)) ? { ...art, key } : null;
}
export function registerBearActionFrames(texture, art) {
  const { width, height } = texture.getSourceImage();
  for (let i = 0; i < 8; i++) {
    const frame = (art.startFrame ?? 0) + i;
    if (!texture.has(String(frame))) texture.add(String(frame), 0,
      ...(art.rects?.[i] ?? bearFrameRect(width, height, art.cols, art.rows, (art.startFrame ?? 0) + i)));
  }
}
