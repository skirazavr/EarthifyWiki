const pages = [
    { title: "Fancy Chicken", url: "mobs/fancy_chicken", category: "Mob", icon: "assets/images/spawn_eggs/fancy_chicken.svg" },
    { title: "Cluckshroom", url: "mobs/cluckshroom", category: "Mob", icon: "assets/images/spawn_eggs/cluckshroom.svg" },
    { title: "Badger", url: "mobs/badger", category: "Mob", icon: "assets/images/spawn_eggs/badger.svg" },
    { title: "Penguin", url: "mobs/penguin", category: "Mob", icon: "assets/images/spawn_eggs/penguin.svg" },
    { title: "Raccoon", url: "mobs/raccoon", category: "Mob", icon: "assets/images/spawn_eggs/raccoon.svg" },
    { title: "Jolly Llama", url: "mobs/jolly_llama", category: "Mob", icon: "assets/images/spawn_eggs/jolly_llama.svg" },
    { title: "Duck", url: "mobs/duck", category: "Mob", icon: "assets/images/spawn_eggs/duck.svg" },
    { title: "Dyed Cat", url: "mobs/dyed_cat", category: "Mob", icon: "assets/images/spawn_eggs/dyed_cat.svg" },
    { title: "Horned Sheep", url: "mobs/horned_sheep", category: "Mob", icon: "assets/images/spawn_eggs/horned_sheep.svg" },
    { title: "Jumbo Rabbit", url: "mobs/jumbo_rabbit", category: "Mob", icon: "assets/images/spawn_eggs/jumbo_rabbit.svg" },
    { title: "Wooly Cow", url: "mobs/wooly_cow", category: "Mob", icon: "assets/images/spawn_eggs/wooly_cow.svg" },
    { title: "Umbra Cow", url: "mobs/umbra_cow", category: "Mob", icon: "assets/images/spawn_eggs/umbra_cow.svg" },
    { title: "Magma Cow", url: "mobs/magma_cow", category: "Mob", icon: "assets/images/spawn_eggs/magma_cow.svg" },
    { title: "Moobloom", url: "mobs/moobloom", category: "Mob", icon: "assets/images/spawn_eggs/moobloom.svg" },
    { title: "Moolip", url: "mobs/moolip", category: "Mob", icon: "assets/images/spawn_eggs/moolip.svg" },
    { title: "Capybara", url: "mobs/capybara", category: "Mob", icon: "assets/images/spawn_eggs/capybara.svg" },
    { title: "Skeleton Wolf", url: "mobs/skeleton_wolf", category: "Mob", icon: "assets/images/spawn_eggs/skeleton_wolf.svg" },
    { title: "Zombified Rabbit", url: "mobs/zombified_rabbit", category: "Mob", icon: "assets/images/spawn_eggs/zombified_rabbit.svg" },
    { title: "Bone Spider", url: "mobs/bone_spider", category: "Mob", icon: "assets/images/spawn_eggs/bone_spider.svg" },
    { title: "Viler Witch", url: "mobs/viler_witch", category: "Mob", icon: "assets/images/spawn_eggs/viler_witch.svg" },
    { title: "Bouldering Zombie", url: "mobs/bouldering_zombie", category: "Mob", icon: "assets/images/spawn_eggs/bouldering_zombie.svg" },
    { title: "Lobber Zombie", url: "mobs/lobber_zombie", category: "Mob", icon: "assets/images/spawn_eggs/lobber_zombie.svg" },
    { title: "Furnace Golem", url: "mobs/furnace_golem", category: "Mob", icon: "assets/images/spawn_eggs/furnace_golem.svg" },
    { title: "Brown Bear", url: "mobs/brown_bear", category: "Mob", icon: "assets/images/spawn_eggs/brown_bear.svg" },
    { title: "Owl", url: "mobs/owl", category: "Mob", icon: "assets/images/spawn_eggs/owl.svg" },
    { title: "Rosewood Grove", url: "biomes/rosewood_grove", category: "Biome", icon: "assets/images/biomes/rosewood_grove.svg" },
    { title: "Grain Fields", url: "biomes/grain_fields", category: "Biome", icon: "assets/images/biomes/grain_fields.svg" },
    { title: "Fir Highlands", url: "biomes/fir_highlands", category: "Biome", icon: "assets/images/biomes/fir_highlands.svg" },
    { title: "River Meadow", url: "biomes/river_meadow", category: "Biome", icon: "assets/images/biomes/river_meadow.svg" },
    { title: "Small Stable", url: "structures/small_stable", category: "Structure", icon: "assets/images/structures/small_stable.svg" },
    { title: "Forest Apiary", url: "structures/forest_apiary", category: "Structure", icon: "assets/images/structures/forest_apiary.svg" },
    { title: "Bear Den", url: "structures/bear_den", category: "Structure", icon: "assets/images/structures/bear_den.svg" },
    { title: "River Hut", url: "structures/river_hut", category: "Structure", icon: "assets/images/structures/river_hut.svg" },
    { title: "Bestiary", url: "items/bestiary", category: "Item", rarity: "unique", icon: "assets/images/items/bestiary.svg" },
    { title: "Fir Oil", url: "items/fir_oil", category: "Item", rarity: "unique", icon: "assets/images/items/fir_oil.svg" },
    { title: "Rosewood Oil", url: "items/rosewood_oil", category: "Item", rarity: "legendary", icon: "assets/images/items/rosewood_oil.svg" },
    { title: "Forest Elixir", url: "items/forest_elixir", category: "Item", rarity: "unique", icon: "assets/images/items/forest_elixir.svg" },
    { title: "Mountain Elixir", url: "items/mountain_elixir", category: "Item", rarity: "legendary", icon: "assets/images/items/mountain_elixir.svg" },
    { title: "Mixture", url: "items/mixture", category: "Item", rarity: "mythical", icon: "assets/images/items/mixture.svg" },
    { title: "Survivor's Medallion", url: "items/survivor_medallion", category: "Item", rarity: "mythical", icon: "assets/images/items/survivor_medallion.svg" },
    { title: "Rice Bowl", url: "items/rice_bowl", category: "Item", icon: "assets/images/items/rice_bowl.svg" },
    { title: "Duck Rice Bowl", url: "items/duck_rice_bowl", category: "Item", icon: "assets/images/items/duck_rice_bowl.svg" },
    { title: "Hunter's Stew", url: "items/hunter_stew", category: "Item", icon: "assets/images/items/hunter_stew.svg" },
    { title: "Berry Jam", url: "items/berry_jam", category: "Item", icon: "assets/images/items/berry_jam.svg" },
    { title: "Berry Pie", url: "items/berry_pie", category: "Item", icon: "assets/images/items/berry_pie.svg" },
    { title: "Mahonia Tea", url: "items/mahonia_tea", category: "Item", rarity: "legendary", icon: "assets/images/items/mahonia_tea.svg" },
    { title: "Extractor", url: "blocks/extractor", category: "Block", rarity: "legendary", icon: "assets/images/blocks/extractor.svg" },
    { title: "Feeding Trough", url: "blocks/feeding_trough", category: "Block", icon: "assets/images/blocks/feeding_trough.svg" }
];

const ROOT = location.pathname.startsWith("/EarthifyWiki/")
    ? "/EarthifyWiki/"
    : "/";

const input = document.querySelector(".search-input");

const results = document.createElement("div");
results.className = "search-results";
document.querySelector(".search-container").appendChild(results);

function updateFade() {
    const maxScroll = results.scrollHeight - results.clientHeight;

    results.classList.toggle("fade-top", results.scrollTop > 0);
    results.classList.toggle("fade-bottom", results.scrollTop < maxScroll - 1);
}

results.addEventListener("scroll", updateFade);

input.addEventListener("input", () => {

    const query = input.value.trim().toLowerCase();

    results.innerHTML = "";

    if (query.length === 0) {
        results.classList.remove("fade-top", "fade-bottom");
        results.style.display = "none";
        return;
    }

    const found = pages.filter(page =>
        page.title.toLowerCase().includes(query)
    );

    if (found.length === 0) {
        results.innerHTML = "<div class='search-item'>Nothing found</div>";
    } else {
        found.forEach(page => {
            const a = document.createElement("a");

            a.href = ROOT + page.url;
            a.className = "search-item";
            const rarity = page.rarity ?? "common";

            a.innerHTML = `
<div class="search-item-content">
    <div class="search-item-text">
        <strong class="rarity-${rarity}">
            ${page.title}
        </strong><br>
        <small>${page.category}</small>
    </div>
    ${page.icon ? `<img class="search-item-icon" src="${ROOT + page.icon}" alt="${page.title}">` : ""}
</div>
`;
            results.appendChild(a);
        });
    }

    results.style.display = "block";
    requestAnimationFrame(updateFade);
});

document.addEventListener("click", e => {
    if (!e.target.closest(".search-container")) {
        results.style.display = "none";
    }
});