let array = [
    {
        id: 1,
        name: "LED Smart TV 32 inch",
        category: "Television",
        price: 14999,
        image: "./photo/tv2.avif",
        description: "32-inch HD Ready LED Smart TV with built-in apps.",
    },
    {
        id: 2,
        name: "LED Smart TV 43 inch",
        category: "Television",
        price: 25999,
        image: "./photo/tv.avif",
        description: "43-inch Full HD LED Smart TV with voice control.",
    },
    {
        id: 3,
        name: "LED Smart TV 55 inch",
        category: "Television",
        price: 44999,
        image: "./photo/tv2.avif",
        description: "55-inch 4K Ultra HD Smart TV with HDR support.",
    },
    {
        id: 4,
        name: "Bluetooth Headphones",
        category: "Audio",
        price: 1999,
        image: "./photo/head.png",
        description: "Wireless over-ear Bluetooth headphones with noise cancellation.",
    },
    {
        id: 5,
        name: "Wireless Earbuds",
        category: "Audio",
        price: 1499,
        image: "./photo/air.avif",
        description: "True wireless earbuds with touch controls and mic.",
    },
    {
        id: 6,
        name: "Microwave Oven 20L",
        category: "Kitchen Appliances",
        price: 4999,
        image: "./photo/micro.png",
        description: "20L solo microwave oven with defrost and reheat features.",
    },
    {
        id: 7,
        name: "Microwave Oven 28L",
        category: "Kitchen Appliances",
        price: 8999,
        image: "./photo/micro1.png",
        description: "28L convection microwave with grill and bake options.",
    },
    {
        id: 8,
        name: "Refrigerator 190L",
        category: "Refrigerator",
        price: 17999,
        image: "./photo/firge.png",
        description: "Single-door refrigerator with energy-efficient cooling.",
    },
    {
        id: 9,
        name: "Refrigerator 260L",
        category: "Refrigerator",
        price: 24999,
        image: "./photo/firge.png",
        description: "Double-door refrigerator with frost-free technology.",
    },
    {
        id: 10,
        name: "Washing Machine 6kg",
        category: "Home Appliances",
        price: 15999,
        image: "./photo/washing.png",
        description: "Fully automatic front-load washing machine with quick wash.",
    },
    {
        id: 11,
        name: "Washing Machine 8kg",
        category: "Home Appliances",
        price: 22999,
        image: "./photo/washing.png",
        description: "Top-load washing machine with smart inverter motor.",
    },
    {
        id: 12,
        name: "Smartphone 5G 128GB",
        category: "Mobile",
        price: 24999,
        image: "./photo/phone.avif",
        description: "Latest 5G smartphone with 128GB storage and triple camera.",
    },
    {
        id: 13,
        name: "Smartphone 5G 256GB",
        category: "Mobile",
        price: 34999,
        image: "./photo/phone.avif",
        description: "Flagship 5G smartphone with AMOLED display and quad camera.",
    },
    {
        id: 14,
        name: "Laptop i5 8GB/512GB",
        category: "Computers",
        price: 49999,
        image: "./photo/laptop.jpg",
        description: "Laptop with Intel i5 processor, 8GB RAM, and 512GB SSD.",
    },
    {
        id: 15,
        name: "Laptop i7 16GB/1TB",
        category: "Computers",
        price: 79999,
        image: "./photo/laptop.png",
        description: "High-performance laptop with Intel i7 and dedicated graphics.",
    },
    {
        id: 16,
        name: "Gaming Laptop RTX",
        category: "Computers",
        price: 109999,
        image: "./photo/laptop1.png",
        description: "Gaming laptop with RTX graphics, RGB keyboard, and 144Hz display.",
    },
    {
        id: 17,
        name: "Air Conditioner 1 Ton",
        category: "Cooling Appliances",
        price: 28999,
        image: "./photo/ac.png",
        description: "Split AC with inverter technology and fast cooling.",
    },
    {
        id: 18,
        name: "Air Conditioner 1.5 Ton",
        category: "Cooling Appliances",
        price: 34999,
        image: "./photo/ac.png",
        description: "Energy-efficient inverter AC with copper condenser.",
    },
    {
        id: 19,
        name: "Air Conditioner 2 Ton",
        category: "Cooling Appliances",
        price: 42999,
        image: "./photo/ac.png",
        description: "Heavy-duty cooling AC for large rooms.",
    },
    {
        id: 20,
        name: "Electric Kettle",
        category: "Kitchen Appliances",
        price: 899,
        image: "./photo/mug.png",
        description: "1.8L stainless steel electric kettle with auto shut-off.",
    },
    {
        id: 21,
        name: "Mixer Grinder",
        category: "Kitchen Appliances",
        price: 2999,
        image: "./photo/mixi.png",
        description: "3-jar mixer grinder with overload protection.",
    },
    {
        id: 22,
        name: "Induction Cooktop",
        category: "Kitchen Appliances",
        price: 2499,
        image: "./photo/mixi.png",
        description: "2000W induction cooktop with multiple cooking modes.",
    },
    {
        id: 23,
        name: "Smart Watch Basic",
        category: "Wearable",
        price: 2999,
        image: "./photo/watch.avif",
        description: "Bluetooth smartwatch with fitness tracking and notifications.",
    },
    {
        id: 24,
        name: "Smart Watch Pro",
        category: "Wearable",
        price: 6999,
        image: "./photo/watch1.png",
        description: "Premium smartwatch with AMOLED display and GPS.",
    },
    {
        id: 25,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 2499,
        image: "./photo/speaker.avif",
        description: "Portable Bluetooth speaker with deep bass.",
    },
    {
        id: 26,
        name: "Home Theater System",
        category: "Audio",
        price: 14999,
        image: "./photo/specker1.png",
        description: "5.1 channel home theater with Dolby Audio.",
    },
    {
        id: 27,
        name: "Digital Camera",
        category: "Cameras",
        price: 27999,
        image: "./photo/camer.png",
        description: "24MP DSLR camera with 18-55mm lens.",
    },
    {
        id: 28,
        name: "Action Camera",
        category: "Cameras",
        price: 9999,
        image: "./photo/camera1.png",
        description: "4K action camera with waterproof casing.",
    },
    {
        id: 29,
        name: "Printer Inkjet",
        category: "Printers",
        price: 5999,
        image: "./photo/camera1.png",
        description: "All-in-one inkjet printer with WiFi connectivity.",
    },
    {
        id: 30,
        name: "Printer Laser",
        category: "Printers",
        price: 9999,
        image: "./photo/camera1.png",
        description: "High-speed laser printer for home and office use.",
    },
    {
        id: 31,
        name: "Ceiling Fan",
        category: "Home Appliances",
        price: 2499,
        image: "./photo/fan.png",
        description: "Energy-efficient ceiling fan with stylish design.",
    },
    {
        id: 32,
        name: "Table Fan",
        category: "Home Appliances",
        price: 1299,
        image: "./photo/fan1.png",
        description: "Compact table fan with adjustable speed settings.",
    },
    {
        id: 33,
        name: "Electric Iron",
        category: "Home Appliances",
        price: 799,
        image: "./photo/iron.png",
        description: "Non-stick soleplate dry iron with temperature control.",
    },
    {
        id: 34,
        name: "Steam Iron",
        category: "Home Appliances",
        price: 1499,
        image: "./photo/iron1.png",
        description: "Steam iron with anti-drip and self-clean features.",
    },
    {
        id: 35,
        name: "Air Purifier",
        category: "Home Appliances",
        price: 10999,
        image: "images/purifier1.jpg",
        description: "Air purifier with HEPA filter and real-time air quality display.",
    },
    {
        id: 36,
        name: "Vacuum Cleaner",
        category: "Home Appliances",
        price: 5999,
        image: "images/vacuum1.jpg",
        description: "Bagless vacuum cleaner with powerful suction.",
    },
    {
        id: 37,
        name: "Hair Dryer",
        category: "Personal Care",
        price: 1499,
        image: "images/dryer1.jpg",
        description: "1200W hair dryer with cool shot function.",
    },
    {
        id: 38,
        name: "Hair Straightener",
        category: "Personal Care",
        price: 1999,
        image: "images/straightener1.jpg",
        description: "Ceramic-coated plates for smooth hair styling.",
    },
    {
        id: 39,
        name: "Trimmer for Men",
        category: "Personal Care",
        price: 1299,
        image: "images/trimmer1.jpg",
        description: "Rechargeable beard trimmer with multiple length settings.",
    },
    {
        id: 40,
        name: "Shaver for Men",
        category: "Personal Care",
        price: 2499,
        image: "images/shaver1.jpg",
        description: "Electric shaver with precision cutting system.",
    },
    {
        id: 41,
        name: "LED Bulb 9W",
        category: "Lighting",
        price: 199,
        image: "./photo/led.png",
        description: "Energy-saving LED bulb with bright white light.",
    },
    {
        id: 42,
        name: "LED Tube Light",
        category: "Lighting",
        price: 599,
        image: "./photo/led1.png",
        description: "4-foot LED tube light with low power consumption.",
    },
    {
        id: 43,
        name: "Smart LED Bulb",
        category: "Lighting",
        price: 899,
        image: "./photo/led2.png",
        description: "WiFi-enabled smart bulb with RGB color modes.",
    },
    {
        id: 44,
        name: "Extension Board 4 Socket",
        category: "Electrical",
        price: 699,
        image: "images/board1.jpg",
        description: "4-socket extension board with surge protection.",
    },
    {
        id: 45,
        name: "Power Bank 10000mAh",
        category: "Mobile Accessories",
        price: 1299,
        image: "images/powerbank1.jpg",
        description: "Portable power bank with fast charging support.",
    },
    {
        id: 46,
        name: "Charger Adapter 20W",
        category: "Mobile Accessories",
        price: 899,
        image: "images/charger1.jpg",
        description: "Fast charging USB-C charger adapter.",
    },
    {
        id: 47,
        name: "USB Cable Type-C",
        category: "Mobile Accessories",
        price: 299,
        image: "images/cable1.jpg",
        description: "Durable braided Type-C charging cable.",
    },
    {
        id: 48,
        name: "Wireless Keyboard",
        category: "Computers",
        price: 1999,
        image: "images/keyboard1.jpg",
        description: "Slim wireless keyboard with silent keys.",
    },
    {
        id: 49,
        name: "Wireless Mouse",
        category: "Computers",
        price: 999,
        image: "images/mouse1.jpg",
        description: "Compact wireless mouse with adjustable DPI.",
    },
    {
        id: 50,
        name: "External Hard Drive 1TB",
        category: "Computers",
        price: 4499,
        image: "images/hdd1.jpg",
        description: "Portable external hard drive with USB 3.0 support.",
    },
];





const tl = gsap.timeline({ repeat: -1 });

tl.from(".slider-img1", { duration: 3, opacity: 0 })
    .to(".slider-img1", { opacity: 0, duration: 1, delay: 5 })
    .from(".slider-img2", { duration: 3, opacity: 0 })
    .to(".slider-img2", { opacity: 0, duration: 1, delay: 5 }).from(".slider-img3", { duration: 3, opacity: 0 })
    .to(".slider-img2", { opacity: 0, duration: 1, delay: 5 });

function display(arrays) {
    const seller = document.querySelector(".best-seller")
    seller.innerHTML = ""; // clear previous cards ✅
    arrays.forEach((item) => {
        const div = document.createElement("span")
        div.classList.add("card"); // add class
        div.innerHTML = `
    
            <img src="${item.image}" alt="Product">
    <div class="card-content">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="price">${item.price}</div>
      <a href="#" class="btn" onclick="addToCart(${item.id})">Add to Cart</a>
    `
        seller.append(div)

    })


}

display(array)


// window.onload=()=>{
//     display(array)
// }

let ul = document.querySelector(".best-seller");
let select = document.querySelector("select");
let input = document.querySelector("input");

input.addEventListener("input", function () {
    let filter = input.value.toLowerCase();
    // get ALL cards
    let cards = ul.querySelectorAll(".card");

    cards.forEach(function (item) {
        let text = item.textContent.toLowerCase();
        if (text.includes(filter)) {
            item.style.display = ""; // show
        } else {
            item.style.display = "none"; // hide
        }
    });
    display(item)

});

// wait for DOM and then attach everything

// handle sort change
select.addEventListener("change", () => {
    let data = [...array]
    //   const value = select.value

    if (select.value == "low") {
        data.sort((a, b) => a.price - b.price);
        // console.log(data);
        // console.log(data);
    } else if (select.value == "high") {
        data.sort((a, b) => b.price - a.price);
        console.log(data);
    } else if (select.value == "atoz") {
        data.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
    } else if (select.value == "ztoa") {
        data.sort((a, b) => {
            return b.name.localeCompare(a.name);
        });
        // console.log(data);
    }

    display(data)
});

const morebtn = document.querySelector(".more-btn")

ul.style.height = "1217px";
console.log(ul);


morebtn.addEventListener("click", () => {
    // if no height set yet, treat as 'auto'
    if (ul.style.height === "1220px") {
        // currently fixed height → expand
        ul.style.height = "auto";
        console.log("expanded");
    } else {
        // currently auto or empty → collapse
        ul.style.height = "1220px";
        console.log("collapsed");
    }
});

const humbergicon = document.querySelector(".humberg-icon")
const humberg = document.querySelector(".humberg")
console.log(humbergicon);


humbergicon.addEventListener("click", () => {
    humberg.style.display = "black"
})
let cart = [];

function addToCart(id) {
  const item = array.find(p => p.id === id);

  // check if already in cart
  let existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  cartdisplay();
}

function cartdisplay() {
  const carthover = document.querySelector(".cart-hover");
  
  carthover.innerHTML = ""; // clear old
  
  cart.forEach((cartItem, index) => {
      
      const span = document.createElement("span");
      span.classList.add("cart-box");
    span.innerHTML = `
    <img src="${cartItem.image}" alt="">
    <div class="name">${cartItem.name}</div>
    <div class="cart-btn" style="display:flex; gap:10px; align-items:center">
    <button class="less">-</button>
    <h1 class="h1">${cartItem.qty}</h1>
    <button class="add">+</button>
    </div>
    `;
    carthover.append(span);
    
    // quantity buttons
    const addBtn = span.querySelector(".add");
    const lessBtn = span.querySelector(".less");
    const qtyDisplay = span.querySelector(".h1");
    
    addBtn.addEventListener("click", () => {
        cartItem.qty++;
        qtyDisplay.textContent = cartItem.qty;
    });
    
    lessBtn.addEventListener("click", () => {
        if (cartItem.qty > 1) {
            cartItem.qty--;
        } else {
            cart.splice(index, 1); // remove if qty = 0
            span.remove();
        }
        cartdisplay(); // re-render
    });
});
}

const carthover = document.querySelector(".cart-hover");
const carticon = document.querySelector(".carticon")

carticon.addEventListener("click",()=>{
    // carthover.style.right = "-150px"

    if (carthover.style.right === "20px") {
        // currently fixed height → expand
        carthover.style.right = "-350px";
        carthover.style.display = "none";
        
        console.log("expanded");
    } else {
        carthover.style.display = "block";
        // currently auto or empty → collapse
        carthover.style.right = "20px";
        
        console.log("collapsed");
    }
})


 function toggleForm() {
      const loginForm = document.getElementById("loginForm");
      const signupForm = document.getElementById("signupForm");
      const title = document.getElementById("formTitle");
      const toggleText = document.getElementById("toggleText");

      if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        signupForm.style.display = "none";
        title.textContent = "Login";
        toggleText.innerHTML = `Don't have an account? <span onclick="toggleForm()">Sign up</span>`;
      } else {
        loginForm.style.display = "none";
        signupForm.style.display = "block";
        title.textContent = "Sign Up";
        toggleText.innerHTML = `Already have an account? <span onclick="toggleForm()">Login</span>`;
      }
    }

    function login() {
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (username === "" || password === "") {
        alert("Please fill in all fields.");
        return;
      }

      alert(`Welcome back, ${username}!`);
    }

    function signup() {
      const username = document.getElementById("signupUsername").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();

      if (username === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
      }

      alert(`Account created successfully for ${username}!`);
      toggleForm();
    }