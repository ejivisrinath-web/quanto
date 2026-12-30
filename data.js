/* Quanto catalog data — structure modeled on REA-captured Zomato DOM/accessibility evidence */
const IMG = '/img/';

const LOCATIONS = [
  {id:'cp', label:'Connaught Place, New Delhi', area:'Connaught Place, New Delhi', addr:'Ywca, Ashoka Rd, Hanuman Road Area, Connaught Place, New Delhi'},
  {id:'gurgaon', label:'Sector 43, Gurgaon', area:'Gurgaon, Delhi NCR', addr:'Sector 43, Global Foyer Mall, Golf Course Road, Gurgaon'},
  {id:'mumbai', label:'Bandra West, Mumbai', area:'Bandra West, Mumbai', addr:'Linking Road, Bandra West, Mumbai'},
  {id:'bangalore', label:'Indiranagar, Bengaluru', area:'Indiranagar, Bengaluru', addr:'100 Feet Road, Indiranagar, Bengaluru'},
  {id:'hyderabad', label:'Jubilee Hills, Hyderabad', area:'Jubilee Hills, Hyderabad', addr:'Road No. 36, Jubilee Hills, Hyderabad'},
  {id:'pune', label:'Koregaon Park, Pune', area:'Koregaon Park, Pune', addr:'North Main Road, Koregaon Park, Pune'}
];

const CUISINES = [
  {name:'Biryani', img:IMG+'food_5.jpg'},
  {name:'North Indian', img:IMG+'food_6.jpg'},
  {name:'Pizza', img:IMG+'food_7.jpg'},
  {name:'Sushi', img:IMG+'food_8.jpg'},
  {name:'Chinese', img:IMG+'food_23.jpg'},
  {name:'Desserts', img:IMG+'food_24.jpg'},
  {name:'Burgers', img:IMG+'food_25.jpg'},
  {name:'Italian', img:IMG+'food_26.jpg'},
  {name:'Asian', img:IMG+'food_27.jpg'},
  {name:'Mughlai', img:IMG+'food_28.jpg'},
  {name:'Cafe', img:IMG+'food_29.jpg'},
  {name:'Japanese', img:IMG+'food_0.jpg'}
];

const COLLECTIONS = [
  {title:'Insta-worthy spots', places:93, img:IMG+'collection_16.png', tag:'dining'},
  {title:'Omakase bars', places:9, img:IMG+'collection_17.png', tag:'nightlife'},
  {title:'Secret speakeasy bars', places:15, img:IMG+'collection_18.png', tag:'nightlife'},
  {title:'Must visit cafes', places:52, img:IMG+'collection_19.png', tag:'dining'},
  {title:'Iconic restaurants', places:37, img:IMG+'collection_20.png', tag:'dining'},
  {title:"Chef's Tasting Menus", places:9, img:IMG+'collection_21.png', tag:'dining'},
  {title:'Fancy pizza finds', places:44, img:IMG+'collection_22.png', tag:'delivery'}
];

const DISHES = {
  north: [
    {name:'Butter Chicken', price:485, veg:false, desc:'Tandoori chicken simmered in a rich tomato, cream and fenugreek gravy.', img:IMG+'food_5.jpg'},
    {name:'Dal Makhani', price:325, veg:true, desc:'Slow-cooked black lentils with butter, cream and warm spices.', img:IMG+'food_6.jpg'},
    {name:'Chicken Biryani', price:520, veg:false, desc:'Long-grain basmati layered with saffron, fried onions and aromatic chicken.', img:IMG+'food_28.jpg'},
    {name:'Paneer Tikka Masala', price:415, veg:true, desc:'Char-grilled paneer cubes in a smoky spiced gravy.', img:IMG+'food_23.jpg'},
    {name:'Garlic Naan', price:95, veg:true, desc:'Tandoor-baked flatbread brushed with garlic butter and coriander.', img:IMG+'food_0.jpg'},
    {name:'Gulab Jamun', price:180, veg:true, desc:'Warm milk dumplings soaked in cardamom rose syrup.', img:IMG+'food_24.jpg'}
  ],
  asian: [
    {name:'Salmon Nigiri Platter', price:890, veg:false, desc:'Fresh salmon over seasoned sushi rice, served with wasabi and pickled ginger.', img:IMG+'food_8.jpg'},
    {name:'Dragon Roll', price:760, veg:false, desc:'Tempura prawn, avocado and unagi glaze rolled to perfection.', img:IMG+'food_0.jpg'},
    {name:'Hakka Noodles', price:345, veg:true, desc:'Wok-tossed noodles with crisp vegetables and soy.', img:IMG+'food_27.jpg'},
    {name:'Chilli Chicken', price:445, veg:false, desc:'Crispy chicken tossed with peppers in a spicy Indo-Chinese glaze.', img:IMG+'food_23.jpg'},
    {name:'Edamame with Sea Salt', price:240, veg:true, desc:'Steamed young soybeans finished with flaky sea salt.', img:IMG+'food_7.jpg'}
  ],
  italian: [
    {name:'Margherita Pizza', price:495, veg:true, desc:'San Marzano tomato, fresh mozzarella, basil and extra virgin olive oil.', img:IMG+'food_7.jpg'},
    {name:'Truffle Mushroom Pasta', price:615, veg:true, desc:'Creamy tagliatelle with wild mushrooms and shaved truffle.', img:IMG+'food_26.jpg'},
    {name:'Pepperoni Pizza', price:595, veg:false, desc:'Wood-fired crust loaded with mozzarella and spicy pepperoni.', img:IMG+'food_25.jpg'},
    {name:'Classic Caesars Salad', price:390, veg:false, desc:'Crisp romaine, parmesan, croutons and house Caesar dressing.', img:IMG+'food_29.jpg'},
    {name:'Tiramisu', price:340, veg:true, desc:'Espresso-soaked savoiardi layered with mascarpone cream.', img:IMG+'food_24.jpg'}
  ],
  cafe: [
    {name:'Flat White', price:220, veg:true, desc:'Double espresso with silky microfoam.', img:IMG+'food_29.jpg'},
    {name:'Avocado Sourdough Toast', price:360, veg:true, desc:'Smashed avocado, chilli flakes, lemon and poached egg.', img:IMG+'food_0.jpg'},
    {name:'Classic Smash Burger', price:440, veg:false, desc:'Double patty, aged cheddar, pickles and house sauce in a brioche bun.', img:IMG+'food_25.jpg'},
    {name:'Belgian Waffle', price:310, veg:true, desc:'Crisp waffle with dark chocolate ganache and vanilla ice cream.', img:IMG+'food_24.jpg'}
  ],
  night: [
    {name:'Craft Beer Tower', price:899, veg:true, desc:'1.5 L of house-brewed lager, chilled and ready to share.', img:IMG+'food_7.jpg'},
    {name:'Smoked Old Fashioned', price:650, veg:true, desc:'Bourbon, bitters and demerara smoked with oak.', img:IMG+'food_29.jpg'},
    {name:'Loaded Nachos', price:425, veg:true, desc:'Corn chips, melted cheese, jalapeños, salsa and sour cream.', img:IMG+'food_25.jpg'},
    {name:'Peri Peri Chicken Wings', price:495, veg:false, desc:'Eight crispy wings tossed in fiery peri peri butter.', img:IMG+'food_28.jpg'},
    {name:'Bar Platter for Two', price:1190, veg:false, desc:'Kebabs, sliders, fries and dips curated for the table.', img:IMG+'food_6.jpg'}
  ]
};

const RESTAURANTS = [
  {id:'r1', name:'Lazeez Affaire Since 1999', rating:4.4, cuisines:'North Indian, Biryani, Mughlai, Kebab', cost:3300, area:'Connaught Place, New Delhi', km:1.1, img:IMG+'food_0.jpg', gallery:[IMG+'food_0.jpg',IMG+'food_5.jpg',IMG+'food_6.jpg'], modes:['delivery','dining'], offer:'Flat 10% OFF on orders above ₹699', discount:'20% OFF', promoted:true, menu:'north', closesIn:'Closes in 1 hour 8 minutes', tags:['Great for families','Live music']},
  {id:'r2', name:'Mount Fuji Japanese Pan Asian', rating:4.7, cuisines:'Japanese, Asian, Chinese, Thai, Sushi, Seafood', cost:2500, area:'Connaught Place, New Delhi', km:1.4, img:IMG+'food_8.jpg', gallery:[IMG+'food_8.jpg',IMG+'food_0.jpg',IMG+'food_27.jpg'], modes:['delivery','dining'], offer:'Flat 15% OFF with Quanto Walkin', discount:'15% OFF', promoted:true, menu:'asian', closesIn:'Closes in 1 hour 8 minutes', tags:['Omakase bar','Date night']},
  {id:'r3', name:"Fat Lulu's Cafe & Bar", rating:4.3, cuisines:'Italian, Pasta, Continental, Beverages', cost:2700, area:'Khan Market, New Delhi', km:3.3, img:IMG+'food_26.jpg', gallery:[IMG+'food_26.jpg',IMG+'food_7.jpg',IMG+'food_29.jpg'], modes:['delivery','dining','nightlife'], offer:'20% OFF on total bill', discount:'20% OFF', promoted:true, menu:'italian', closesIn:'Closes in 1 hour 8 minutes', tags:['Pet friendly','Craft cocktails']},
  {id:'r4', name:'Out Of The Box', rating:4.1, cuisines:'European, Oriental, Pizza, American', cost:3200, area:'Khan Market, New Delhi', km:3.3, img:IMG+'food_7.jpg', gallery:[IMG+'food_7.jpg',IMG+'food_25.jpg',IMG+'food_26.jpg'], modes:['delivery','dining'], offer:'Flat ₹150 OFF', discount:'', promoted:false, menu:'italian', closesIn:'', tags:['Brunch favourites']},
  {id:'r5', name:'Mamagoto', rating:4.4, cuisines:'Chinese, Asian, Japanese, Sushi, Thai', cost:2800, area:'Khan Market, New Delhi', km:3.3, img:IMG+'food_27.jpg', gallery:[IMG+'food_27.jpg',IMG+'food_8.jpg',IMG+'food_23.jpg'], modes:['delivery','dining'], offer:'25% OFF up to ₹200', discount:'25% OFF', promoted:false, menu:'asian', closesIn:'Closes in 1 hour 38 minutes', tags:['Asian staples']},
  {id:'r6', name:'Rasayyah', rating:4.4, cuisines:'North Indian, Fast Food, BBQ, Lucknowi, Kashmiri', cost:2800, area:'Lodhi Colony, New Delhi', km:4.6, img:IMG+'food_6.jpg', gallery:[IMG+'food_6.jpg',IMG+'food_28.jpg',IMG+'food_5.jpg'], modes:['delivery','dining'], offer:'Flat 10% OFF', discount:'', promoted:false, menu:'north', closesIn:'', tags:['Award winning']},
  {id:'r7', name:'Guppy', rating:4.3, cuisines:'Asian, Japanese, Sushi, Chinese, Desserts', cost:4500, area:'Lodhi Colony, New Delhi', km:4.8, img:IMG+'food_23.jpg', gallery:[IMG+'food_23.jpg',IMG+'food_8.jpg',IMG+'food_24.jpg'], modes:['dining','nightlife'], offer:'Complimentary dessert', discount:'', promoted:false, menu:'asian', closesIn:'Closes in 1 hour 38 minutes', tags:['Fine dining','Cocktail bar']},
  {id:'r8', name:'Bobachee by Chef Yuvraj Kohli', rating:4.4, cuisines:'North Indian, Mughlai', cost:2500, area:'South Extension 2, New Delhi', km:6.4, img:IMG+'food_28.jpg', gallery:[IMG+'food_28.jpg',IMG+'food_5.jpg',IMG+'food_6.jpg'], modes:['delivery','dining'], offer:'Flat ₹100 OFF', discount:'', promoted:false, menu:'north', closesIn:'', tags:['Chef curated']},
  {id:'r9', name:'Avartana - ITC Maurya', rating:4.7, cuisines:'South Indian', cost:7500, area:'Chanakyapuri, New Delhi', km:4.8, img:IMG+'food_5.jpg', gallery:[IMG+'food_5.jpg',IMG+'food_0.jpg',IMG+'food_24.jpg'], modes:['dining'], offer:'Tasting menu experience', discount:'', promoted:false, menu:'north', closesIn:'Closes in 1 hour 8 minutes', tags:['Fine dining','Tasting menu']},
  {id:'r10', name:'The Speakeasy Social', rating:4.6, cuisines:'Continental, Cocktails, Bar Food', cost:3500, area:'Connaught Place, New Delhi', km:0.9, img:IMG+'collection_18.png', gallery:[IMG+'collection_18.png',IMG+'food_25.jpg',IMG+'food_29.jpg'], modes:['nightlife','dining'], offer:'2+1 on cocktails till 10 PM', discount:'30% OFF', promoted:false, menu:'night', closesIn:'Open till 1 AM', tags:['Speakeasy','Live DJ']},
  {id:'r11', name:'Brew & Barrel Co.', rating:4.2, cuisines:'Burgers, Beer, American, Bar Food', cost:2200, area:'Indiranagar, Bengaluru', km:2.2, img:IMG+'food_25.jpg', gallery:[IMG+'food_25.jpg',IMG+'food_7.jpg',IMG+'collection_18.png'], modes:['delivery','nightlife'], offer:'Flat 20% OFF', discount:'20% OFF', promoted:false, menu:'night', closesIn:'Open till 12 AM', tags:['Craft beer','Game night']},
  {id:'r12', name:'Cafe Terrazza', rating:4.5, cuisines:'Cafe, Coffee, Desserts, Continental', cost:1800, area:'Bandra West, Mumbai', km:1.8, img:IMG+'food_29.jpg', gallery:[IMG+'food_29.jpg',IMG+'food_24.jpg',IMG+'collection_19.png'], modes:['delivery','dining'], offer:'Buy 1 Get 1 on coffee', discount:'', promoted:false, menu:'cafe', closesIn:'', tags:['Work friendly','Brunch']},
  {id:'r13', name:'Saffron & Smoke', rating:4.5, cuisines:'Biryani, North Indian, Kebab', cost:1900, area:'Jubilee Hills, Hyderabad', km:2.7, img:IMG+'food_28.jpg', gallery:[IMG+'food_28.jpg',IMG+'food_5.jpg',IMG+'food_6.jpg'], modes:['delivery','dining'], offer:'Free delivery on first order', discount:'15% OFF', promoted:false, menu:'north', closesIn:'', tags:['Biryani specialists']},
  {id:'r14', name:'Piccolo Woodfire', rating:4.6, cuisines:'Pizza, Italian, Pasta, Desserts', cost:2400, area:'Koregaon Park, Pune', km:1.5, img:IMG+'food_7.jpg', gallery:[IMG+'food_7.jpg',IMG+'food_26.jpg',IMG+'food_24.jpg'], modes:['delivery','dining'], offer:'Flat 25% OFF', discount:'25% OFF', promoted:false, menu:'italian', closesIn:'', tags:['Wood-fired','Date night']},
  {id:'r15', name:'Midnight Ramen House', rating:4.4, cuisines:'Japanese, Asian, Ramen, Sushi', cost:2100, area:'Sector 43, Gurgaon', km:1.2, img:IMG+'food_0.jpg', gallery:[IMG+'food_0.jpg',IMG+'food_8.jpg',IMG+'food_27.jpg'], modes:['delivery','nightlife'], offer:'20% OFF late night', discount:'20% OFF', promoted:false, menu:'asian', closesIn:'Open till 2 AM', tags:['Late night','Ramen']},
  {id:'r16', name:'The Golden Drip', rating:4.3, cuisines:'Cafe, Desserts, Bakery, Beverages', cost:1400, area:'Connaught Place, New Delhi', km:0.7, img:IMG+'food_24.jpg', gallery:[IMG+'food_24.jpg',IMG+'food_29.jpg',IMG+'collection_19.png'], modes:['delivery','dining'], offer:'Flat ₹75 OFF', discount:'', promoted:false, menu:'cafe', closesIn:'', tags:['Desserts','Coffee']},
  {id:'r17', name:'Velvet Lounge & Kitchen', rating:4.8, cuisines:'Continental, Cocktails, European', cost:5200, area:'Khan Market, New Delhi', km:3.4, img:IMG+'collection_17.png', gallery:[IMG+'collection_17.png',IMG+'food_26.jpg',IMG+'collection_18.png'], modes:['nightlife','dining'], offer:'Priority entry for Gold', discount:'', promoted:false, menu:'night', closesIn:'Open till 1 AM', tags:['Luxury lounge','Live music']},
  {id:'r18', name:'Chaat & Chai Junction', rating:4.2, cuisines:'Street Food, North Indian, Chaat, Desserts', cost:650, area:'Connaught Place, New Delhi', km:0.5, img:IMG+'food_6.jpg', gallery:[IMG+'food_6.jpg',IMG+'food_24.jpg',IMG+'food_5.jpg'], modes:['delivery'], offer:'Free delivery', discount:'10% OFF', promoted:false, menu:'north', closesIn:'', tags:['Budget friendly','Quick bites']}
];

const DISCOVER = [
  {title:'Popular cuisines near me', desc:'Mexican, Italian, Chinese, North Indian and more', key:'cuisines'},
  {title:'Popular restaurant types near me', desc:'Family restaurants, cafes, fine dining and bars', key:'types'},
  {title:'Explore Dining Cities at Quanto', desc:'Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune', key:'cities'},
  {title:'Restaurants in Popular Locations', desc:'Connaught Place, Khan Market, Indiranagar, Bandra', key:'locations'},
  {title:'Discover More Fun', desc:'Insta-worthy spots, Omakase bars, speakeasies', key:'collections'}
];
