// 夜车厢 · 网页版样本清单
// g: car 车厢 / rain 雨与水 / out 别处 / music 琴与夜
// file 对应 a/ 目录下的音频；网页版每条 6 分钟，前端 <audio loop> 无缝接回
var YECHE = [
  { slug:"sleeper", g:"car", file:"sleeper.m4a",
    name:{ zh:"卧铺车厢", en:"Sleeper Car" },
    desc:{ zh:"灯关了，隔壁铺有人在打鼾", en:"Lights out, someone next door is snoring" } },

  { slug:"metro", g:"car", file:"metro.m4a",
    name:{ zh:"末班地铁", en:"Last Metro" },
    desc:{ zh:"车厢在走，报站一遍一遍，你只管躺着", en:"The car keeps moving, stops announced, you just lie there" } },

  { slug:"bus", g:"car", file:"bus.m4a",
    name:{ zh:"公交车上", en:"On the Bus" },
    desc:{ zh:"车在晃，报站响一下，中间隔着很久", en:"The bus sways, the next stop chimes, then a long gap" } },

  { slug:"station-hall", g:"car", file:"station-hall.m4a",
    name:{ zh:"车站候车厅", en:"Station Hall" },
    desc:{ zh:"大厅有回声，广播、行李、人走来走去", en:"Echoing hall, announcements, luggage, people walking" } },

  { slug:"rain-platform", g:"rain", file:"rain-platform.m4a",
    name:{ zh:"雨夜站台", en:"Rainy Platform" },
    desc:{ zh:"站台上落着雨，车一趟一趟进出", en:"Rain on the platform, trains coming and going" } },

  { slug:"rain-roof", g:"rain", file:"rain-roof.m4a",
    name:{ zh:"雨落屋檐", en:"Rain on the Eaves" },
    desc:{ zh:"雨打在瓦上，远处滚过一阵雷", en:"Rain on the tiles, thunder rolling far away" } },

  { slug:"thunder", g:"rain", file:"thunder.m4a",
    name:{ zh:"雷雨", en:"Thunderstorm" },
    desc:{ zh:"一场雨接着一场，远处闷雷滚过去", en:"One shower after another, muffled thunder rolling past" } },

  { slug:"water-wind", g:"rain", file:"water-wind.m4a",
    name:{ zh:"溪水与风", en:"Stream & Wind" },
    desc:{ zh:"水一直在流，风穿过林子", en:"Water running on, wind through the trees" } },

  { slug:"summer-window", g:"out", file:"summer-window.m4a",
    name:{ zh:"夏夜窗外", en:"Summer Window" },
    desc:{ zh:"虫声很大，风从纱窗进来", en:"Loud crickets, breeze through the screen" } },

  { slug:"cafe", g:"out", file:"cafe.m4a",
    name:{ zh:"午后咖啡馆", en:"Afternoon Cafe" },
    desc:{ zh:"有人说话，椅子拖来拖去，杯子在响", en:"People talking, chairs scraping, cups clinking" } },

  { slug:"mall", g:"out", file:"mall.m4a",
    name:{ zh:"商场", en:"Shopping Mall" },
    desc:{ zh:"人声从四面过来，空调一直在响", en:"Voices from every side, air conditioning droning" } },

  { slug:"fire-piano", g:"music", file:"fire-piano.m4a",
    name:{ zh:"炉火与琴", en:"Fireplace & Piano" },
    desc:{ zh:"炉子在烧，钢琴慢慢地走过去", en:"A fire burning, a piano walking slowly past" } },

  { slug:"nocturne", g:"music", file:"nocturne.m4a",
    name:{ zh:"夜曲", en:"Nocturne" },
    desc:{ zh:"钢琴一个人，走得很慢", en:"A lone piano, walking very slowly" } },

  { slug:"strings", g:"music", file:"strings.m4a",
    name:{ zh:"弦乐", en:"Strings" },
    desc:{ zh:"一把提琴拉着长音，不急", en:"One violin holding long notes, unhurried" } },

  { slug:"musicbox", g:"music", file:"musicbox.m4a",
    name:{ zh:"音乐盒", en:"Music Box" },
    desc:{ zh:"钢琴和铃铛，一格一格地转", en:"Piano and bells, turning one notch at a time" } },

  { slug:"piano-rain", g:"music", file:"piano-rain.m4a",
    name:{ zh:"钢琴与雨", en:"Piano in the Rain" },
    desc:{ zh:"外面在下雨，琴在屋里响", en:"Rain outside, a piano indoors" } }
];
