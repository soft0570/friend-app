let friends = JSON.parse(localStorage.getItem("friendList")) || [
"runrunMerosu","KENTA5287","thankyou4m","Tiinatei","JamesTFWise",
"SleeperYurigon","Kleps101","Playin43","NanaSassy1","KENAKONGkenakon",
"538604","2020milion","Graduation0911","Starry00Eyes","Heeroyuy2002",
"MunJaiGor","yamachan555555","Osscid","Jauquline","kianander",
"mamietortue62","FatFisher","FahadKO","flowerprw","marcobra671",
"Peppe803","RevBowtie","Humdrum97","jayhasnoname","Kaisan08",
"Attiiras","BariiiVelasquez","PURSTF","Westm4n7","Ayiav3",
"FataSkywalker","jjjjohhhhannnna","NerdyBlondChick","Urikapx","10yoyoChisox",
"Car9719","DaffodilXYZ","EvelienBennie","Ferforel","MarleneRaven",
"megaze171","Nagatsukisep","SirAvraham","aNt0n13k","Bilip212",
"UselessID18","YsigFaby384526","BayeKleMedjay","Faus1205","Inciao",
"SPIKE1955","tag357783","acrm12","Anaeugenio","AtheneaBadtke2",
"AUIE77","Chimichiro","Cowboypa666","Denulinaaaa","Fifizaurek",
"Higo1681","IITrick17II","Jay74236","JuanjoDrako","LANKuja",
"LeoDingsBumms","LibbyFabulous","magnet314","Maxwellmoo16","Miisgod",
"MikeNLlol","Mikey1872","MolawiKanji666","Narassila","Oceanjay",
"OtherDoughnut","OusukeKeisuke","Powerpuffs25","RonanNewZ","Ross1355",
"SeedyG88","SianaDoe","skamimuras","Tallulahboo71","tamarururu23",
"Therealalexw","Tlhlolmlals","Viczilla1","bryant1967","CccRuss",
"CupCakeRebel28","E4913","HollandOetz","inquizinator","JorgexGuerrero",
"lab36ew31bpb3","LeBrettJames","Lurppa76","Lysbethx","marychristmaas",
"Mikihdhbfrb","Mistypink89","NazgulGo94","PickleRickEde","RAIDHELPERONE",
"reencarnage","sashaludikof","ScaryMary6060","Scheckerteam5","Schreiffaut",
"SkittleBerry12","Smigolux","19Orsi93","aehades1","Aries36787",
"Charleton","Ciicem","Jeesssssiicaaa","KaffeeDuck","Krokuns",
"lollip0p77","pppo432","Zhyam3","boszy38","FrogiKon",
"LaurysChan","Lumivyx","Lynnie456","Mikebarry18","MrsElenes",
"Nekoriri22","ProfWiggy","RomVgn","Susanbtru","TheBoyWonderJ",
"xxcinnabar","ApexBroski","ateiexctpi","Atolero","Blete95",
"Christmas202736","datomio","Fipp490","HeroKwn","JonzeXD",
"Keith0731","kyurinonukad704","mackeybelle","maxipokefeliz01","MCBC07",
"MikeMike671","MM671","saemoru0","shinonosunono","ASHADYCRIMINAL",
"Capgrrl79","JuZvAL","lovedrive1975","lucafreischlag","Nickerd94",
"recpogo6","s6nsk","steamrockfever","Tenmaki04180303","URA024",
"uTricker","Yellowraven1972","ysu781687","3siologist","Baelorge",
"Colore","dongurikinoko21","DonNielsito","ENRAGEDepi","jackio1917",
"Kgrpoko723","Marecki24","Pokemon00018005","Pokemon00022060","Rains281009",
"SatoshiGO02","SHINsama88","Tapogenten","tick324560","wregsyddhxjhxhi",
"yuzumuu","319blazer","ACheekiBreeki93","ahorrn","ArDuCanDo",
"Bongodavve","CalboEFC","Dinham777","empacher999","FancyMandy035",
"fightshop","GeorgeT2003","Glupson090","GonadalVein","Hal9dk",
"Haruharu972142","jerzy1964","Knusperknut1027","Louisesilz","LuckyDOGZ",
"Luesopp","Matteolf96","MrCorneliussen","MrGrumpyOne","Mrluci1987",
"prima1056","rinriiin0808","rinrin333k","shakeskira","Sonledde",
"SonOfAnarchyGo","Sssimon115","Tombsite","tragicart","Triceratops1039",
"VICIOUS302","Willfo97","ZeniaraiMoemi","Zionyong0502","BashyMcGashy",
"Bigy474970","GTOxygen1125","gurmeett","GymLeaderMatyC","Jarvinia1",
"jeisenn63","Karnoefriis","Kiki998107","Kirit6","Kirito1Rank",
"LuciusAskeladd","P4rtypl4yer","Steffen279046"
];
document.getElementById("searchInput").addEventListener("input", function () {
  const keyword = this.value.toLowerCase();

  document.querySelectorAll("tbody tr").forEach(row => {
    const name = row.dataset.name.toLowerCase();

    if (name.includes(keyword)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

// --- 保存データ ---
let data = JSON.parse(localStorage.getItem("pokeData")) || {};

// --- 初期化 ---
friends.forEach(name => {
  if (!data[name]) {
    data[name] = {
      inactiveCount: 0,   // 放置（削除用）
      giftStreak: 0,      // ギフト放置
      update: "",
      gift: ""
    };
  }
});

const tableBody = document.querySelector("#friendTable tbody");

friends.forEach(name => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>
        ${name}
        <button class="deleteFriend">削除</button>
    </td>

    <td>
      <select class="update">
        <option value="">-</option>
        <option value="○">○</option>
        <option value="×">×</option>
      </select>
    </td>

    <td>
      <select class="gift">
        <option value="">-</option>
        <option value="今日">今日</option>
        <option value="昨日">昨日</option>
        <option value="2日以上前">2日以上前</option>
        <option value="なし">なし</option>
      </select>
    </td>

    <td class="count">0</td>
    <td class="result"></td>
  `;
  const deleteBtn = row.querySelector(".deleteFriend");

  deleteBtn.addEventListener("click", () => {

    if (!confirm(name + " を削除しますか？")) return;

    // データ削除
    delete data[name];

    // 配列から削除
    const index = friends.indexOf(name);
    if (index > -1) friends.splice(index, 1);

    // 保存
    localStorage.setItem("pokeData", JSON.stringify(data));
    localStorage.setItem("friendList", JSON.stringify(friends));

    // 画面から削除
    row.remove();
  });
  const updateSelect = row.querySelector(".update");
  const giftSelect = row.querySelector(".gift");
  const countCell = row.querySelector(".count");
  const resultCell = row.querySelector(".result");

  // --- 保存データ反映 ---
  updateSelect.value = data[name].update;
  giftSelect.value = data[name].gift;
  countCell.textContent = data[name].inactiveCount;


  function updateLogic() {
    const update = updateSelect.value;
    const gift = giftSelect.value;

    let count = data[name].inactiveCount || 0;
    let result = "";

    // クラス初期化（重要）
    row.classList.remove("delete", "warning");

    // ===== 削除条件 =====
    if (update === "×" && gift === "なし") {
        result = "削除候補";

      if (count >= 3) {
        result = "削除";
        row.classList.add("delete");
      } else {
        result = "警告(" + count + ")";
        row.classList.add("warning");
      }

    } else if (gift === "今日" || gift === "昨日") {

      count = 0;
      result = "対象外";

    } else if (gift === "2日以上前") {

      count = 0;
      result = "ギフトを開けてね";

    } else {

      result = "";
    }

    countCell.textContent = count;
    resultCell.textContent = result;

    data[name] = { count, update, gift };
    localStorage.setItem("pokeData", JSON.stringify(data));
    // 現在のソート状態を維持
    const currentSort = document.getElementById("sortSelect").value;
    sortTable(currentSort);

  }

  

  updateSelect.addEventListener("change", updateLogic);
  giftSelect.addEventListener("change", updateLogic);

  tableBody.appendChild(row);
  updateLogic();
});


// --- フィルタ機能 ---
function showDelete() {
  document.querySelectorAll("tbody tr").forEach(row => {
    const result = row.querySelector(".result").textContent;
    row.style.display = result === "削除" ? "" : "none";
  });
}

function sortTable(type) {
  const rows = Array.from(document.querySelectorAll("tbody tr"));

  rows.sort((a, b) => {

    const nameA = a.cells[0].textContent;
    const nameB = b.cells[0].textContent;

    const updateA = a.querySelector(".update").value;
    const updateB = b.querySelector(".update").value;

    const resultA = a.querySelector(".result").textContent;
    const resultB = b.querySelector(".result").textContent;

    // 名前順
    if (type === "name") {
      return nameA.localeCompare(nameB);
    }

    // 未更新優先（×を上）
    if (type === "update") {
      if (updateA === "×" && updateB !== "×") return -1;
      if (updateA !== "×" && updateB === "×") return 1;
      return nameA.localeCompare(nameB);
    }

    // 危険順（削除 → 警告 → その他）
    if (type === "danger") {

      const priority = (result) => {
        if (result === "削除") return 0;
        if (result.startsWith("警告")) return 1;
        return 2;
      };

      return priority(resultA) - priority(resultB);
    }

    if (type === "gift") {

        const nameA = a.cells[0].textContent;
        const nameB = b.cells[0].textContent;

        const giftA = data[nameA]?.giftStreak || 0;
        const giftB = data[nameB]?.giftStreak || 0;

        // 多い順（長期放置を上へ）
        return giftB - giftA;
    }

  });

  // 並び直し
  rows.forEach(row => tableBody.appendChild(row));
}
document.getElementById("sortSelect").addEventListener("change", (e) => {
  sortTable(e.target.value);
});

document.getElementById("addFriendBtn").addEventListener("click", () => {

  const input = document.getElementById("newFriendName");
  const name = input.value.trim();

  if (!name) return;

  // 重複チェック
  if (friends.includes(name)) {
    alert("すでに登録されています");
    return;
  }

  // 配列に追加
  friends.push(name);

  // データ初期化
  data[name] = {
    inactiveCount: 0,
    giftStreak: 0,
    update: "",
    gift: ""
  };

  // 保存
  localStorage.setItem("pokeData", JSON.stringify(data));
  localStorage.setItem("friendList", JSON.stringify(friends));

  // 画面再読み込み
  location.reload();
});

function showAll() {
  document.querySelectorAll("tbody tr").forEach(row => {
    row.style.display = "";
  });
}
document.getElementById("saveBtn").addEventListener("click", () => {

  document.querySelectorAll("tbody tr").forEach(row => {

    const update = row.querySelector(".update").value;
    const gift = row.querySelector(".gift").value;
    const name = row.cells[0].childNodes[0].textContent.trim();

    let inactiveCount = data[name].inactiveCount || 0;
    let giftStreak = data[name].giftStreak || 0;

    row.classList.remove("delete", "warning");

    // ===== ① フレンド放置（削除用）=====
    if (update === "×" && gift === "なし") {
      inactiveCount += 1;
    } else {
      inactiveCount = 0;
    }

    // ===== ② ギフト放置（自分タスク）=====
    if (gift === "2日以上前") {
      giftStreak += 1;
    } else {
      giftStreak = 0;
    }

    let result = "";

    // ===== 表示ロジック =====
    if (inactiveCount >= 3) {
      result = "削除";
      row.classList.add("delete");
    } 
    else if (inactiveCount > 0) {
      result = "放置(" + inactiveCount + ")";
      row.classList.add("warning");
    } 
    else if (giftStreak > 0) {
      result = "未開封(" + giftStreak + ")";
    }
    else {
      result = "対象外";
    }

    // 表示
    row.querySelector(".count").textContent = inactiveCount;
    row.querySelector(".result").textContent = result;

    // 保存
    data[name] = {
    ...data[name],
    update,
    gift
    };


  });

  localStorage.setItem("pokeData", JSON.stringify(data));

  alert("保存しました！");
});
// --- リセット ---
function resetData() {
  if (confirm("本当にリセットしますか？")) {
    localStorage.clear();
    location.reload();
  }
}