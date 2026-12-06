const albumler = [
	{
		id: 1,
		ad: "Wish You Were Here",
		sanatci: "Pink Floyd",
		yil: 1975,
		tur: "Progressive Rock",
		kapak: "Wish-You-Were-Here.jpg",
		sarkilar: [
			{ ad: "Shine On You Crazy Diamond" },
			{ ad: "Welcome to the Machine" },
			{ ad: "Have a Cigar" },
			{ ad: "Wish You Were Here" }
		]
	},
	{
		id: 2,
		ad: "News of the World",
		sanatci: "Queen",
		yil: 1977,
		tur: "Rock",
		kapak: "News-of-the-World.jpg",
		sarkilar: [
			{ ad: "We Will Rock You" },
			{ ad: "We Are the Champions" },
			{ ad: "Sheer Heart Attack" },
			{ ad: "All Dead, All Dead" },
			{ ad: "Spread Your Wings" },
			{ ad: "Fight From The Inside" },
			{ ad: "Get Down, Make Love" },
			{ ad: "Sleeping On The Sidewalk" },
			{ ad: "Who Needs You" },
			{ ad: "It's Late" },
			{ ad: "My Melancholy Blues" }
		]
	},
	{
		id: 3,
		ad: "Abbey Road",
		sanatci: "The Beatles",
		yil: 1969,
		tur: "Rock",
		kapak: "Abbey-Road.jpg",
		sarkilar: [
			{ ad: "Come Together" },
			{ ad: "Something" },
			{ ad: "Here Comes the Sun" }
		]
	},
	{
		id: 4,
		ad: "In the Court of the Crimson King",
		sanatci: "King Crimson",
		yil: 1969,
		tur: "Progressive Rock",
		kapak: "In-the-Court-of-the-Crimson-King.jpg",
		sarkilar: [
			{ ad: "21st Century Schizoid Man" },
			{ ad: "I Talk to the Wind" },
			{ ad: "Epitaph" },
			{ ad: "Moonchild" },
			{ ad: "The Court of the Crimson King" }
		]
	},
	{
		id: 5,
		ad: "Powerslave",
		sanatci: "Iron Maiden",
		yil: 1984,
		tur: "Heavy Metal",
		kapak: "Powerslave.jpg",
		sarkilar: [
			{ ad: "Aces High" },
			{ ad: "2 Minutes to Midnight" },
			{ ad: "Losfer Words (Big 'Orra)" },
			{ ad: "Rime of the Ancient Mariner" },
			{ ad: "Flash of the Blade" },
			{ ad: "The Duellists" },
			{ ad: "Back in the Village" },
			{ ad: "Powerslave" },
			{ ad: "Rime of the Ancient Mariner" }
		]
	},
	{
		id: 6,
		ad: "Californication",
		sanatci: "Red Hot Chili Peppers",
		yil: 1999,
		tur: "Alternative Rock",
		kapak: "Californication.jpg",
		sarkilar: [
			{ ad: "Around the World" },
			{ ad: "1. Parallel Universe" },
			{ ad: "Scar Tissue" },
			{ ad: "Otherside" },
			{ ad: "Get on Top" },
			{ ad: "Californication" },
			{ ad: "Easily" }
		]
	},
	{
		id: 7,
		ad: "Kid A",
		sanatci: "Radiohead",
		yil: 2000,
		tur: "Electronic Rock",
		kapak: "Kid-A.jpg",
		sarkilar: [
			{ ad: "Everything in Its Right Place" },
			{ ad: "Kid A" },
			{ ad: "The National Anthem" },
			{ ad: "How to Disappear Completely" },
			{ ad: "Treefingers" },
			{ ad: "Optimistic" },
			{ ad: "In Limbo" },
			{ ad: "Idioteque" },
			{ ad: "Morning Bell" },
			{ ad: "Motion Picture Soundtrack" },
			{ ad: "Untitled" }
		]
	},
	{
		id: 8,
		ad: "A Rush of Blood to the Head",
		sanatci: "Coldplay",
		yil: 2002,
		tur: "Alternative Rock",
		kapak: "A-Rush-of-Blood-to-the-Head.jpg",
		sarkilar: [
			{ ad: "Politic" },
			{ ad: "In My Place" },
			{ ad: "God Put a Smile upon Your Face" },
			{ ad: "The Scientist" },
			{ ad: "Clocks" },
			{ ad: "Daylight" },
			{ ad: "Green Eyes" },
			{ ad: "Warning Sign" }
		]
	},
	{
		id: 9,
		ad: "Currents",
		sanatci: "Tame Impala",
		yil: 2015,
		tur: "Psychedelic Pop",
		kapak: "Currents.jpg",
		sarkilar: [
			{ ad: "Let It Happen" },
			{ ad: "The Less I Know the Better" },
			{ ad: "Eventually" },
			{ ad: "New Person, Same Old Mistakes" }
		]
	}
];

const albumListesi = document.getElementById("album-list");

if (albumListesi) {
	for (let i = 0; i < albumler.length; i++) {
		const album = albumler[i];

		albumListesi.innerHTML += `
			<div class="album-card">
				<a href="album-detay.html?id=${album.id}">
					<img src="thumbnail/${album.kapak}" alt="${album.ad}">
				</a>
				<h2>${album.ad}</h2>
				<p>${album.sanatci}</p>
				<p>${album.yil}</p>
			</div>
		`;
	}
}

const albumBilgi = document.getElementById("album-info");

if (albumBilgi) {
	const adres = new URLSearchParams(window.location.search);
	const id = Number(adres.get("id"));

	let secilen = albumler[0];

	for (let i = 0; i < albumler.length; i++) {
		if (albumler[i].id === id) {
			secilen = albumler[i];
			break;
		}
	}

	albumBilgi.innerHTML = `
		<img src="thumbnail/${secilen.kapak}" alt="${secilen.ad}">
		<div>
			<h2>${secilen.ad}</h2>
			<p>Sanatçı: ${secilen.sanatci}</p>
			<p>Yıl: ${secilen.yil}</p>
			<p>Tür: ${secilen.tur}</p>
		</div>
	`;

	const sarkiListesi = document.getElementById("album-songs");

	for (let i = 0; i < secilen.sarkilar.length; i++) {
		const sarki = secilen.sarkilar[i];

		sarkiListesi.innerHTML += `
			<tr>
				<td>${i + 1}</td>
				<td>${sarki.ad}</td>
			</tr>
		`;
	}
}

const tumSarkilar = document.getElementById("all-songs");

if (tumSarkilar) {
	for (let i = 0; i < albumler.length; i++) {
		const album = albumler[i];

		for (let j = 0; j < album.sarkilar.length; j++) {
			const sarki = album.sarkilar[j];

			tumSarkilar.innerHTML += `
				<tr>
					<td>${sarki.ad}</td>
					<td>${album.sanatci}</td>
					<td>${album.ad}</td>
				</tr>
			`;
		}
	}
}

const albumForm = document.getElementById("album-form");

if (albumForm) {
	const mesaj = document.getElementById("mesaj");
	const oneriListesi = document.getElementById("oneri-listesi");

	albumForm.addEventListener("submit", function (e) {
		e.preventDefault();

		const ad = document.getElementById("ad").value.trim();
		const sanatci = document.getElementById("sanatci").value.trim();
		const yil = document.getElementById("yil").value.trim();

		if (!ad || !sanatci || !yil) {
			mesaj.textContent = "Lütfen tüm alanları doldurun.";
			mesaj.style.color = "#ff6b6b";
			return;
		}

		if (Number(yil) < 1900 || Number(yil) > 2026) {
			mesaj.textContent = "Yıl 1900 ile 2026 arasında olmalı.";
			mesaj.style.color = "#ff6b6b";
			return;
		}

		mesaj.textContent = `Öneriniz alındı: ${ad} - ${sanatci} (${yil})`;
		mesaj.style.color = "#69db7c";

		oneriListesi.innerHTML += `
			<div class="oneri-kart">
				<strong>${ad}</strong> — <span>${sanatci}</span> (${yil})
			</div>
		`;

		albumForm.reset();
	});
}
