const transparentExactMap: Record<string, string> = {
  "dj butter cookies.png": "DJ BUTTER COOKIES.png",
  "dj milk cookies.png": "DJ MILK COOKIES.png",
  "dj superb cookies.jpeg": "DJ SUPERB COOKIES.png",
  "dj superb cookies.png": "DJ SUPERB COOKIES.png",
};

/**
 * Resolves any local product image path (/Category/... or root /...) to its
 * transparent cutout asset under /transparent/ so cards never show white boxes.
 */
export function resolveTransparentProductImage(imagePath?: string): string {
  if (!imagePath) return "/aaiza-logo-v2.png";
  if (imagePath.startsWith("/transparent/") || imagePath.startsWith("/products/")) return imagePath;

  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  const fileName = imagePath.split("/").pop() || "";
  if (!fileName) return "/aaiza-logo-v2.png";

  const exact = transparentExactMap[fileName.toLowerCase()];
  if (exact) return `/transparent/${exact}`;

  if (imagePath.startsWith("/Category/") || imagePath.startsWith("/")) {
    const cleanName = fileName.replace(/\.(jpe?g)$/i, ".png");
    return `/transparent/${cleanName}`;
  }

  return imagePath;
}

export const staticProductsFallback = [
  // Lollipops & Gums
  { id: 101, name: "BABA LOVELY POP BLUEBERRY", category: "Lollipops", image: "/transparent/BABA LOVELY POP BLUEBERRY MARKUP.png" },
  { id: 102, name: "BABA LOVELY POP GUAVA", category: "Lollipops", image: "/transparent/BABA LOVELY POP GUAVA MARKUP.png" },
  { id: 103, name: "BABA LOVELY POP MANGO", category: "Lollipops", image: "/transparent/BABA LOVELY POP MANGO MARKUP.png" },
  { id: 104, name: "BABA LOVELY POP ORANGE", category: "Lollipops", image: "/transparent/BABA LOVELY POP ORANGE MARKUP.png" },
  { id: 105, name: "BABA LOVELY POP STRAWBERRY ICECREAM", category: "Lollipops", image: "/transparent/BABA LOVELY POP STRAWBERRY ICECREAM MARKUP.png" },
  { id: 106, name: "BABA LOVELY POP STRAWBERRY", category: "Lollipops", image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png" },
  { id: 107, name: "BABA LOVELY POP WATERMELON", category: "Lollipops", image: "/transparent/BABA LOVELY POP WATERMELON MARKUP.png" },
  { id: 108, name: "DJ Bigg Boom", category: "Lollipops", image: "/transparent/DJ Bigg Boom Markup.png" },
  { id: 109, name: "DJ Butter pop", category: "Lollipops", image: "/transparent/DJ Butter pop markup.png" },
  { id: 110, name: "DJ Color Pop", category: "Lollipops", image: "/transparent/DJ Color Pop Markup.png" },
  { id: 111, name: "DJ Fruitoo lollipops", category: "Lollipops", image: "/transparent/DJ Fruitoo lollipops markup.png" },
  { id: 112, name: "DJ Gum Pops", category: "Lollipops", image: "/transparent/DJ Gum Pops Markup.png" },
  { id: 113, name: "DJ Love Pop", category: "Lollipops", image: "/transparent/DJ Love Pop Markup.png" },
  { id: 114, name: "DJ Milk Pop", category: "Lollipops", image: "/transparent/DJ Milk Pop Markup.png" },
  { id: 115, name: "DJ OLIVARY Bubblegum", category: "Lollipops", image: "/transparent/DJ OLIVARY Bubblegum Markup.png" },
  { id: 116, name: "DJ Whistle Lollipops", category: "Lollipops", image: "/transparent/DJ Whistle Lollipops Markup.png" },
  { id: 117, name: "DJ Yogurt Pop Lollipop", category: "Lollipops", image: "/transparent/DJ Yogurt Pop Lollipop Markup.png" },

  // Candies & Toffees
  { id: 201, name: "DJ Butter and Milk Candy", category: "Candies & Toffees", image: "/transparent/DJ Butter and Milk Candy.png" },
  { id: 202, name: "DJ Choco Eclairs Jar", category: "Candies & Toffees", image: "/transparent/DJ Choco Eclairs Jar Markup.png" },
  { id: 203, name: "DJ Choco Eclairs Pouch", category: "Candies & Toffees", image: "/transparent/DJ Choco Eclairs Markup Pouch.png" },
  { id: 204, name: "DJ Chocofull Toffee", category: "Candies & Toffees", image: "/transparent/DJ Chocofull Toffee Markup.png" },
  { id: 205, name: "DJ Chocolate Jar", category: "Candies & Toffees", image: "/transparent/DJ Chocolate Jar Markup.png" },
  { id: 206, name: "DJ Coconut Desire Toffee", category: "Candies & Toffees", image: "/transparent/DJ Coconut Desire Toffee Markup.png" },
  { id: 207, name: "DJ Coconut Eclairs Jar", category: "Candies & Toffees", image: "/transparent/DJ Coconut Eclairs Jar Markup.png" },
  { id: 208, name: "DJ Frubon Jar", category: "Candies & Toffees", image: "/transparent/DJ Frubon Jar Markup.png" },
  { id: 209, name: "DJ Frubon Pouch", category: "Candies & Toffees", image: "/transparent/DJ Frubon Pouch Markup.png" },
  { id: 210, name: "DJ Fruit Shots Toffee", category: "Candies & Toffees", image: "/transparent/DJ Fruit Shots Toffee Markup.png" },
  { id: 211, name: "DJ Fruits Candy", category: "Candies & Toffees", image: "/transparent/DJ Fruits Candy Markup.png" },
  { id: 212, name: "DJ LOL Candy", category: "Candies & Toffees", image: "/transparent/DJ LOL Candy Markup.png" },
  { id: 213, name: "DJ Milk Candy", category: "Candies & Toffees", image: "/transparent/DJ Milk Candy Markup.png" },
  { id: 214, name: "DJ Milk Eclairs Jar", category: "Candies & Toffees", image: "/transparent/DJ Milk Eclairs Jar Markup.png" },
  { id: 215, name: "DJ Milkshake Toffee", category: "Candies & Toffees", image: "/transparent/DJ Milkshake Toffee Markup.png" },
  { id: 216, name: "DJ Mint Cool Candy", category: "Candies & Toffees", image: "/transparent/DJ Mint Cool Candy Markup.png" },
  { id: 217, name: "DJ My Milk Jar", category: "Candies & Toffees", image: "/transparent/DJ My Milk Markup Jar.png" },
  { id: 218, name: "DJ Plutoo Candy", category: "Candies & Toffees", image: "/transparent/DJ Plutoo Candy Markup.png" },
  { id: 219, name: "DJ Tamarind Blast", category: "Candies & Toffees", image: "/transparent/DJ TAMARIND BLAST MARKUP.png" },
  { id: 220, name: "DJ Tangy Tamarind", category: "Candies & Toffees", image: "/transparent/DJ TANGY TAMARIND Markup.png" },
  { id: 221, name: "Tick Tick Fruity Milky", category: "Candies & Toffees", image: "/transparent/TICK TICK FRUITY MILKY.png" },
  { id: 222, name: "Tick Tick Lemon", category: "Candies & Toffees", image: "/transparent/TICK TICK LEMON.png" },
  { id: 223, name: "Tick Tick Lychee", category: "Candies & Toffees", image: "/transparent/TICK TICK LYCHEE.png" },
  { id: 224, name: "Tick Tick Menthol", category: "Candies & Toffees", image: "/transparent/TICK TICK MENTHOL.png" },
  { id: 225, name: "Tick Tick Peanut", category: "Candies & Toffees", image: "/transparent/TICK TICK PEANUT.png" },
  { id: 226, name: "Tick Tick Tamarind", category: "Candies & Toffees", image: "/transparent/TICK TICK TAMARIND.png" },

  // Chocolates
  { id: 301, name: "DJ Cocovibe", category: "Chocolates", image: "/transparent/DJ Cocovibe Markup.png" },
  { id: 302, name: "DJ Frenzy", category: "Chocolates", image: "/transparent/DJ Frenzy Markup.png" },
  { id: 303, name: "DJ Starvibe", category: "Chocolates", image: "/transparent/DJ Starvibe Markup.png" },

  // Cookies & Biscuits
  { id: 401, name: "BABA MILK FRESH", category: "Cookies & Biscuits", image: "/transparent/BABA MILK FRESH Markup.png" },
  { id: 402, name: "Boost Chocolate", category: "Cookies & Biscuits", image: "/transparent/Boost Chocolate.png" },
  { id: 403, name: "DJ American Biscuits Combine", category: "Cookies & Biscuits", image: "/transparent/DJ American Biscuits Markup Combine.png" },
  { id: 404, name: "DJ American Biscuits", category: "Cookies & Biscuits", image: "/transparent/DJ American Biscuits Markup.png" },
  { id: 405, name: "DJ Boost wheat", category: "Cookies & Biscuits", image: "/transparent/DJ Boost wheat.png" },
  { id: 406, name: "DJ Butter Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ BUTTER COOKIES.png" },
  { id: 407, name: "DJ Cashew Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ CASHEW COOKIES.png" },
  { id: 408, name: "DJ Chocochip Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ CHOCOCHIP COOKIES.png" },
  { id: 409, name: "DJ Coconut Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ COCONUT COOKIES.png" },
  { id: 410, name: "DJ Cream Chocolate", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM CHOCOLATE MARKUP.png" },
  { id: 411, name: "DJ Cream Combine", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM COMBINE.png" },
  { id: 412, name: "DJ Cream Fresh", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM FRESH MARKUP.png" },
  { id: 413, name: "DJ Cream Mango", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM MANGO MARKUP.png" },
  { id: 414, name: "DJ Cream Pineapple", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM PINEAPPLE MARKUP.png" },
  { id: 415, name: "DJ Cream Strawberry", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM STRAWBERRY MARKUP.png" },
  { id: 416, name: "DJ Cream Vanilla", category: "Cookies & Biscuits", image: "/transparent/DJ CREAM VANILLA MARKUP.png" },
  { id: 417, name: "DJ Cremo Chocolate", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO CHOCOLATE Markup.png" },
  { id: 418, name: "DJ Cremo Combine", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO COMBINE.png" },
  { id: 419, name: "DJ Cremo Mango", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO MANGO markup.png" },
  { id: 420, name: "DJ Cremo Orange", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO ORANGE Markup.png" },
  { id: 421, name: "DJ Cremo Pineapple", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO PINEAPPLE Markup.png" },
  { id: 422, name: "DJ Cremo Strawberry", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO STRAWBERRY MARKUP.png" },
  { id: 423, name: "DJ Cremo Vanilla", category: "Cookies & Biscuits", image: "/transparent/DJ CREMO VANILLA Markup.png" },
  { id: 424, name: "DJ Conico Chocolate", category: "Cookies & Biscuits", image: "/transparent/DJ Conico Chocolate.png" },
  { id: 425, name: "DJ Conico Mango", category: "Cookies & Biscuits", image: "/transparent/DJ Conico Mango.png" },
  { id: 426, name: "DJ Conico Orange", category: "Cookies & Biscuits", image: "/transparent/DJ Conico Orange.png" },
  { id: 427, name: "DJ Conico Strawberry", category: "Cookies & Biscuits", image: "/transparent/DJ Conico Strawberry.png" },
  { id: 428, name: "DJ Creamy Topper Combine", category: "Cookies & Biscuits", image: "/transparent/DJ Creamy Topper Combine.png" },
  { id: 429, name: "DJ Creamy topper Chocolate", category: "Cookies & Biscuits", image: "/transparent/DJ Creamy topper Chocolate Markup.png" },
  { id: 430, name: "DJ Creamy topper Mango", category: "Cookies & Biscuits", image: "/transparent/DJ Creamy topper Mango Markup.png" },
  { id: 431, name: "DJ Creamy topper Orange", category: "Cookies & Biscuits", image: "/transparent/DJ Creamy topper Orange Markup.png" },
  { id: 432, name: "DJ Creamy topper Strawberry", category: "Cookies & Biscuits", image: "/transparent/DJ Creamy topper Strawberry Markup.png" },
  { id: 433, name: "DJ Finger Shortbread", category: "Cookies & Biscuits", image: "/transparent/DJ FINGER SHORTBREAD COOKIES.png" },
  { id: 434, name: "DJ Football", category: "Cookies & Biscuits", image: "/transparent/DJ Football Markup.png" },
  { id: 435, name: "DJ Glucose", category: "Cookies & Biscuits", image: "/transparent/DJ Glucose Markup.png" },
  { id: 436, name: "DJ Milk Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ MILK COOKIES.png" },
  { id: 437, name: "DJ Milk Plus", category: "Cookies & Biscuits", image: "/transparent/DJ Milk Plus Markup.png" },
  { id: 438, name: "DJ Nice", category: "Cookies & Biscuits", image: "/transparent/DJ Nice Markup.png" },
  { id: 439, name: "DJ Original Shortbread", category: "Cookies & Biscuits", image: "/transparent/DJ ORIGINAL SHORTBREAD.png" },
  { id: 440, name: "DJ Pistachio Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ PISTACHIO COOKIES.png" },
  { id: 441, name: "DJ Short Bread", category: "Cookies & Biscuits", image: "/transparent/DJ SHORT BREAD COOKIES.png" },
  { id: 442, name: "DJ Superb Cookies", category: "Cookies & Biscuits", image: "/transparent/DJ SUPERB COOKIES.png" },
  { id: 443, name: "DJ Wafers Chocolate", category: "Cookies & Biscuits", image: "/transparent/DJ Wafers Chocolate.png" },
  { id: 444, name: "DJ Wafers Strawberry", category: "Cookies & Biscuits", image: "/transparent/DJ Wafers Strawberry.png" },
  { id: 445, name: "DJ Wafers Vanilla", category: "Cookies & Biscuits", image: "/transparent/DJ Wafers Vanilla.png" },
  { id: 446, name: "Maravila Chocolate", category: "Cookies & Biscuits", image: "/transparent/Maravila ChocolatevMarkup.png" },
  { id: 447, name: "Maravila Orange", category: "Cookies & Biscuits", image: "/transparent/Maravila Orange Markup.png" },
  { id: 448, name: "Maravila Strawberry", category: "Cookies & Biscuits", image: "/transparent/Maravila StrawberryMarkup.png" },
  { id: 449, name: "Maravilha Vanilla", category: "Cookies & Biscuits", image: "/transparent/Maravilha Vanilla Markup.png" },
  { id: 450, name: "Maravilha Combine", category: "Cookies & Biscuits", image: "/transparent/Maravilha combine markup.png" },

  // Newly Added Export Products
  { id: 451, name: "DJ Milk & Honey Glucose Biscuits", category: "Cookies & Biscuits", image: "/products/dj-milk-honey-glucose.png", specs: "Packing: 30gms x 100 pkts in a carton | Qty in Container: 7000 cartons" },
  { id: 227, name: "DJ Super Cool Fresh Candy", category: "Candies & Toffees", image: "/products/dj-super-cool-fresh.png", specs: "Packing: 3.8gms x 100 pcs x 24 pkts in a carton | Qty in Container: 3580 cartons" },
  { id: 228, name: "DJ Tamarind Soft", category: "Candies & Toffees", image: "/products/dj-tamarind-soft.png", specs: "Packing: 3.2gms x 200 pcs x 15 Jars | Qty in Container: 1900 ctns" },
  { id: 229, name: "DJ Coco Soft", category: "Candies & Toffees", image: "/products/dj-coco-soft.png", specs: "Packing: 3.2gms x 200 pcs x 15 Jars | Qty in Container: 1900 ctns" },
  { id: 452, name: "DJ Fantasy Sandwich Biscuits", category: "Cookies & Biscuits", image: "/products/dj-fantasy-biscuits.png", specs: "Flavors: Chocolate, Strawberry, Pineapple, Mango, Orange | Packing: 130gms x 24 pkts in a carton | Qty in Container: 6050 cartons" },
  { id: 453, name: "DJ Desi Bytes", category: "Cookies & Biscuits", image: "/products/dj-desi-bytes.png", specs: "Packing: 30gms x 144 pkts in a carton | Qty in Container: 2115 cartons" },
  { id: 454, name: "DJ Butter Munch Cookies", category: "Cookies", image: "/products/dj-butter-munch.png", specs: "Packing: 36gms x 144 pkts in a carton | Qty in Container: 2750 cartons" },
  { id: 455, name: "DJ Fruit Bite", category: "Cookies & Biscuits", image: "/products/dj-fruit-bite.png", specs: "Packing: 36gms x 144 pkts in a carton | Qty in Container: 2750 cartons" },
  { id: 456, name: "DJ Creamio", category: "Cookies & Biscuits", image: "/products/dj-creamio.png", specs: "Flavors: Chocolate, Vanilla, Orange, Mango Cream | Packing: 65g x 24 pkt x 6 cartons in a shrink wrap | Qty in Container: 2850 shrink wrap" },
];
