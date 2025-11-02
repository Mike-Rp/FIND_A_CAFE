const cafes = [
    {
        id: 1,
        name: "The Cozy Corner",
        categories: ["affordable", "wifi", "pastries", "quiet", "airconditioned"],
        description: "A warm, intimate space perfect for reading and relaxation.",
        images: [
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
            "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800"
        ],
        offers: ["Wi-Fi", "Pastries", "Quiet Ambience", "Air Conditioned"],
        address: "123 Main Street, Downtown",
        city: "Manila",
        hours: "7:00 AM - 9:00 PM",
        menuImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/cozycorner",
            instagram: "https://instagram.com/cozycorner",
            twitter: "https://twitter.com/cozycorner"
        }
    },
    {
        id: 2,
        name: "Urban Brew House",
        categories: ["wifi", "socket", "meals", "aesthetic", "airconditioned"],
        description: "Modern café with industrial design and excellent coffee.",
        images: [
            "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800",
            "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800",
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
            "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Full Meals", "Aesthetic Interior", "Air Conditioned"],
        address: "456 Urban Avenue, City Center",
        city: "Quezon City",
        hours: "8:00 AM - 11:00 PM",
        menuImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/urbanbrewhouse",
            instagram: "https://instagram.com/urbanbrewhouse",
            twitter: "https://twitter.com/urbanbrewhouse"
        }
    },
    {
        id: 3,
        name: "Pawfect Café",
        categories: ["petfriendly", "pastries", "aesthetic", "affordable"],
        description: "Bring your furry friends to this charming pet-friendly café.",
        images: [
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
            "https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=800",
            "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=800",
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800"
        ],
        offers: ["Pet Friendly", "Pastries", "Aesthetic Interior"],
        address: "789 Park Lane, Green District",
        city: "Makati",
        hours: "9:00 AM - 8:00 PM",
        menuImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/pawfectcafe",
            instagram: "https://instagram.com/pawfectcafe",
            twitter: "https://twitter.com/pawfectcafe"
        }
    },
    {
        id: 4,
        name: "Silent Pages",
        categories: ["quiet", "wifi", "socket", "affordable", "airconditioned"],
        description: "Library-inspired café for focused work and study sessions.",
        images: [
            "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800",
            "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
            "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Quiet Ambience", "Air Conditioned"],
        address: "321 Library Road, Academic Quarter",
        city: "Taguig",
        hours: "7:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/silentpages",
            instagram: "https://instagram.com/silentpages",
            twitter: "https://twitter.com/silentpages"
        }
    },
    {
        id: 5,
        name: "Garden Terrace",
        categories: ["aesthetic", "meals", "pastries", "petfriendly"],
        description: "Beautiful outdoor seating with lush greenery all around.",
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800",
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800"
        ],
        offers: ["Aesthetic Interior", "Full Meals", "Pastries", "Pet Friendly"],
        address: "555 Garden Street, Botanical Area",
        city: "Pasig",
        hours: "8:00 AM - 9:00 PM",
        menuImage: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/gardenterrace",
            instagram: "https://instagram.com/gardenterrace",
            twitter: "https://twitter.com/gardenterrace"
        }
    },
    {
        id: 6,
        name: "Budget Beans",
        categories: ["affordable", "wifi", "socket", "meals", "24hrs", "airconditioned"],
        description: "Great coffee and food at student-friendly prices.",
        images: [
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=800",
            "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
            "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
            "https://images.unsplash.com/photo-1484301548518-d0e0a5db0fc8?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Full Meals", "24 Hours", "Air Conditioned"],
        address: "888 Student Avenue, Campus Area",
        city: "Manila",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/budgetbeans",
            instagram: "https://instagram.com/budgetbeans",
            twitter: "https://twitter.com/budgetbeans"
        }
    },
    {
        id: 7,
        name: "Artistic Espresso",
        categories: ["aesthetic", "wifi", "pastries", "quiet", "airconditioned"],
        description: "Gallery-style café featuring local artists and artisan coffee.",
        images: [
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
            "https://images.unsplash.com/photo-1572358868170-3fa0bb729bdb?w=800",
            "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=800",
            "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800"
        ],
        offers: ["Wi-Fi", "Aesthetic Interior", "Pastries", "Quiet Ambience", "Air Conditioned"],
        address: "999 Art Boulevard, Creative District",
        city: "Quezon City",
        hours: "9:00 AM - 7:00 PM",
        menuImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/artisticespresso",
            instagram: "https://instagram.com/artisticespresso",
            twitter: "https://twitter.com/artisticespresso"
        }
    },
    {
        id: 8,
        name: "The Plug Café",
        categories: ["socket", "wifi", "meals", "affordable", "24hrs", "airconditioned"],
        description: "Digital nomad friendly with plenty of charging stations.",
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=800",
            "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Full Meals", "24 Hours", "Air Conditioned"],
        address: "147 Tech Street, Innovation Hub",
        city: "Taguig",
        hours: "7:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/theplugcafe",
            instagram: "https://instagram.com/theplugcafe",
            twitter: "https://twitter.com/theplugcafe"
        }
    },
    {
        id: 9,
        name: "Morning Glory",
        categories: ["affordable", "pastries", "wifi", "airconditioned"],
        description: "Fresh pastries and breakfast all day in a bright space.",
        images: [
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800",
            "https://images.unsplash.com/photo-1464979681340-bdd28a36fc34?w=800",
            "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800",
            "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800"
        ],
        offers: ["Pastries", "Wi-Fi", "Air Conditioned"],
        address: "234 Sunrise Boulevard",
        city: "Pasig",
        hours: "6:00 AM - 3:00 PM",
        menuImage: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/morningglory",
            instagram: "https://instagram.com/morningglory",
            twitter: "https://twitter.com/morningglory"
        }
    },
    {
        id: 10,
        name: "Night Owl Brew",
        categories: ["24hrs", "wifi", "socket", "meals", "airconditioned"],
        description: "Late night haven for coffee lovers and night owls.",
        images: [
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
            "https://images.unsplash.com/photo-1501419326016-4e6d0b48f0b8?w=800",
            "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800",
            "https://images.unsplash.com/photo-1495461199391-8c39ab674295?w=800",
            "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800"
        ],
        offers: ["24 Hours", "Wi-Fi", "Power Sockets", "Full Meals", "Air Conditioned"],
        address: "567 Midnight Avenue",
        city: "Makati",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/nightowlbrew",
            instagram: "https://instagram.com/nightowlbrew",
            twitter: "https://twitter.com/nightowlbrew"
        }
    },
    {
        id: 11,
        name: "Bean & Green",
        categories: ["aesthetic", "petfriendly", "meals", "pastries"],
        description: "Eco-friendly café with sustainable practices and plant decor.",
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800",
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800",
            "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=800"
        ],
        offers: ["Aesthetic Interior", "Pet Friendly", "Full Meals", "Pastries"],
        address: "890 Green Street",
        city: "Quezon City",
        hours: "8:00 AM - 8:00 PM",
        menuImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/beanandgreen",
            instagram: "https://instagram.com/beanandgreen",
            twitter: "https://twitter.com/beanandgreen"
        }
    },
    {
        id: 12,
        name: "Study Haven",
        categories: ["quiet", "wifi", "socket", "affordable", "airconditioned"],
        description: "Perfect study spot with comfortable seating and great wifi.",
        images: [
            "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800",
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
            "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
            "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800"
        ],
        offers: ["Quiet Ambience", "Wi-Fi", "Power Sockets", "Air Conditioned"],
        address: "345 Scholar Road",
        city: "Manila",
        hours: "7:00 AM - 11:00 PM",
        menuImage: "https://images.unsplash.com/photo-1511910849309-0dffb8785146?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/studyhaven",
            instagram: "https://instagram.com/studyhaven",
            twitter: "https://twitter.com/studyhaven"
        }
    },
    {
        id: 13,
        name: "Brunch Paradise",
        categories: ["meals", "aesthetic", "wifi", "airconditioned"],
        description: "Instagram-worthy brunch spot with amazing presentation.",
        images: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800"
        ],
        offers: ["Full Meals", "Aesthetic Interior", "Wi-Fi", "Air Conditioned"],
        address: "678 Brunch Lane",
        city: "Pasig",
        hours: "9:00 AM - 4:00 PM",
        menuImage: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/brunchparadise",
            instagram: "https://instagram.com/brunchparadise",
            twitter: "https://twitter.com/brunchparadise"
        }
    },
    {
        id: 14,
        name: "Socket Central",
        categories: ["socket", "wifi", "affordable", "meals", "airconditioned"],
        description: "Every table has multiple outlets for all your devices.",
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800",
            "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=800",
            "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800"
        ],
        offers: ["Power Sockets", "Wi-Fi", "Full Meals", "Air Conditioned"],
        address: "901 Power Street",
        city: "Taguig",
        hours: "8:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1496412705862-e0088f16f791?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/socketcentral",
            instagram: "https://instagram.com/socketcentral",
            twitter: "https://twitter.com/socketcentral"
        }
    },
    {
        id: 15,
        name: "Pastry Palace",
        categories: ["pastries", "aesthetic", "affordable", "airconditioned"],
        description: "Artisan pastries and desserts baked fresh daily.",
        images: [
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800",
            "https://images.unsplash.com/photo-1464979681340-bdd28a36fc34?w=800",
            "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800"
        ],
        offers: ["Pastries", "Aesthetic Interior", "Air Conditioned"],
        address: "112 Bakery Road",
        city: "Makati",
        hours: "7:00 AM - 7:00 PM",
        menuImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/pastrypalace",
            instagram: "https://instagram.com/pastrypalace",
            twitter: "https://twitter.com/pastrypalace"
        }
    },
    {
        id: 16,
        name: "Fur & Coffee",
        categories: ["petfriendly", "aesthetic", "pastries", "wifi"],
        description: "Cat café with adoptable felines and cozy atmosphere.",
        images: [
            "https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=800",
            "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=800",
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800",
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800"
        ],
        offers: ["Pet Friendly", "Aesthetic Interior", "Pastries", "Wi-Fi"],
        address: "223 Pet Avenue",
        city: "Quezon City",
        hours: "10:00 AM - 9:00 PM",
        menuImage: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/furandcoffee",
            instagram: "https://instagram.com/furandcoffee",
            twitter: "https://twitter.com/furandcoffee"
        }
    },
    {
        id: 17,
        name: "Zen Coffee",
        categories: ["quiet", "aesthetic", "wifi", "pastries", "airconditioned"],
        description: "Minimalist Japanese-inspired café for peaceful moments.",
        images: [
            "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800",
            "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800",
            "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=800",
            "https://images.unsplash.com/photo-1572358868170-3fa0bb729bdb?w=800"
        ],
        offers: ["Quiet Ambience", "Aesthetic Interior", "Wi-Fi", "Pastries", "Air Conditioned"],
        address: "334 Zen Street",
        city: "Pasig",
        hours: "8:00 AM - 6:00 PM",
        menuImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/zencoffee",
            instagram: "https://instagram.com/zencoffee",
            twitter: "https://twitter.com/zencoffee"
        }
    },
    {
        id: 18,
        name: "All Day Grind",
        categories: ["24hrs", "socket", "wifi", "meals", "affordable", "airconditioned"],
        description: "Work-friendly 24-hour café with strong coffee.",
        images: [
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
            "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800",
            "https://images.unsplash.com/photo-1495461199391-8c39ab674295?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800"
        ],
        offers: ["24 Hours", "Power Sockets", "Wi-Fi", "Full Meals", "Air Conditioned"],
        address: "445 Hustle Boulevard",
        city: "Manila",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/alldaygrind",
            instagram: "https://instagram.com/alldaygrind",
            twitter: "https://twitter.com/alldaygrind"
        }
    },
    {
        id: 19,
        name: "Rooftop Brews",
        categories: ["aesthetic", "meals", "wifi", "airconditioned"],
        description: "Stunning rooftop café with city views and craft coffee.",
        images: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800",
            "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800",
            "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800"
        ],
        offers: ["Aesthetic Interior", "Full Meals", "Wi-Fi", "Air Conditioned"],
        address: "556 Skyline Tower",
        city: "Makati",
        hours: "10:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/rooftopbrews",
            instagram: "https://instagram.com/rooftopbrews",
            twitter: "https://twitter.com/rooftopbrews"
        }
    },
    {
        id: 20,
        name: "Pocket Café",
        categories: ["affordable", "wifi", "pastries", "quiet", "airconditioned"],
        description: "Small cozy spot with big flavor and student discounts.",
        images: [
            "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800",
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
        ],
        offers: ["Pastries", "Wi-Fi", "Quiet Ambience", "Air Conditioned"],
        address: "667 Budget Street",
        city: "Taguig",
        hours: "7:00 AM - 8:00 PM",
        menuImage: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1080&h=1080&fit=crop",
        socials: {
            facebook: "https://facebook.com/pocketcafe",
            instagram: "https://instagram.com/pocketcafe",
            twitter: "https://twitter.com/pocketcafe"
        }
    },
    {
        id: 5,
        name: "Garden Terrace",
        categories: ["aesthetic", "meals", "pastries", "petfriendly"],
        description: "Beautiful outdoor seating with lush greenery all around.",
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800",
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800"
        ],
        offers: ["Aesthetic Interior", "Full Meals", "Pastries", "Pet Friendly"],
        address: "555 Garden Street, Botanical Area",
        city: "Pasig",
        hours: "8:00 AM - 9:00 PM",
        menuImage: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1080&h=1080&fit=crop"
    },
    {
        id: 6,
        name: "Budget Beans",
        categories: ["affordable", "wifi", "socket", "meals", "24hrs", "airconditioned"],
        description: "Great coffee and food at student-friendly prices.",
        images: [
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=800",
            "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
            "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
            "https://images.unsplash.com/photo-1484301548518-d0e0a5db0fc8?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Full Meals", "24 Hours", "Air Conditioned"],
        address: "888 Student Avenue, Campus Area",
        city: "Manila",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1080&h=1080&fit=crop"
    },
    {
        id: 7,
        name: "Artistic Espresso",
        categories: ["aesthetic", "wifi", "pastries", "quiet", "airconditioned"],
        description: "Gallery-style café featuring local artists and artisan coffee.",
        images: [
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
            "https://images.unsplash.com/photo-1572358868170-3fa0bb729bdb?w=800",
            "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=800",
            "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800"
        ],
        offers: ["Wi-Fi", "Aesthetic Interior", "Pastries", "Quiet Ambience", "Air Conditioned"],
        address: "999 Art Boulevard, Creative District",
        city: "Quezon City",
        hours: "9:00 AM - 7:00 PM",
        menuImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1080&h=1080&fit=crop"
    },
    {
        id: 8,
        name: "The Plug Café",
        categories: ["socket", "wifi", "meals", "affordable", "24hrs", "airconditioned"],
        description: "Digital nomad friendly with plenty of charging stations.",
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=800",
            "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800"
        ],
        offers: ["Wi-Fi", "Power Sockets", "Full Meals", "24 Hours", "Air Conditioned"],
        address: "147 Tech Street, Innovation Hub",
        city: "Taguig",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1080&h=1080&fit=crop"
    },
    {
        id: 9,
        name: "Morning Glory",
        categories: ["affordable", "pastries", "wifi", "airconditioned"],
        description: "Fresh pastries and breakfast all day in a bright space.",
        images: [
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800",
            "https://images.unsplash.com/photo-1464979681340-bdd28a36fc34?w=800",
            "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800",
            "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800"
        ],
        offers: ["Pastries", "Wi-Fi", "Air Conditioned"],
        address: "234 Sunrise Boulevard",
        city: "Pasig",
        hours: "6:00 AM - 3:00 PM",
        menuImage: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1080&h=1080&fit=crop"
    },
    {
        id: 10,
        name: "Night Owl Brew",
        categories: ["24hrs", "wifi", "socket", "meals", "airconditioned"],
        description: "Late night haven for coffee lovers and night owls.",
        images: [
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
            "https://images.unsplash.com/photo-1501419326016-4e6d0b48f0b8?w=800",
            "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800",
            "https://images.unsplash.com/photo-1495461199391-8c39ab674295?w=800",
            "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800"
        ],
        offers: ["24 Hours", "Wi-Fi", "Power Sockets", "Full Meals", "Air Conditioned"],
        address: "567 Midnight Avenue",
        city: "Makati",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1080&h=1080&fit=crop"
    },
    {
        id: 11,
        name: "Bean & Green",
        categories: ["aesthetic", "petfriendly", "meals", "pastries"],
        description: "Eco-friendly café with sustainable practices and plant decor.",
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800",
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800",
            "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=800"
        ],
        offers: ["Aesthetic Interior", "Pet Friendly", "Full Meals", "Pastries"],
        address: "890 Green Street",
        city: "Quezon City",
        hours: "8:00 AM - 8:00 PM",
        menuImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1080&h=1080&fit=crop"
    },
    {
        id: 12,
        name: "Study Haven",
        categories: ["quiet", "wifi", "socket", "affordable", "airconditioned"],
        description: "Perfect study spot with comfortable seating and great wifi.",
        images: [
            "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800",
            "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
            "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
            "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800"
        ],
        offers: ["Quiet Ambience", "Wi-Fi", "Power Sockets", "Air Conditioned"],
        address: "345 Scholar Road",
        city: "Manila",
        hours: "7:00 AM - 11:00 PM",
        menuImage: "https://images.unsplash.com/photo-1511910849309-0dffb8785146?w=1080&h=1080&fit=crop"
    },
    {
        id: 13,
        name: "Brunch Paradise",
        categories: ["meals", "aesthetic", "wifi", "airconditioned"],
        description: "Instagram-worthy brunch spot with amazing presentation.",
        images: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800",
            "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800"
        ],
        offers: ["Full Meals", "Aesthetic Interior", "Wi-Fi", "Air Conditioned"],
        address: "678 Brunch Lane",
        city: "Pasig",
        hours: "9:00 AM - 4:00 PM",
        menuImage: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=1080&h=1080&fit=crop"
    },
    {
        id: 14,
        name: "Socket Central",
        categories: ["socket", "wifi", "affordable", "meals", "airconditioned"],
        description: "Every table has multiple outlets for all your devices.",
        images: [
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800",
            "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=800",
            "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800"
        ],
        offers: ["Power Sockets", "Wi-Fi", "Full Meals", "Air Conditioned"],
        address: "901 Power Street",
        city: "Taguig",
        hours: "8:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1496412705862-e0088f16f791?w=1080&h=1080&fit=crop"
    },
    {
        id: 15,
        name: "Pastry Palace",
        categories: ["pastries", "aesthetic", "affordable", "airconditioned"],
        description: "Artisan pastries and desserts baked fresh daily.",
        images: [
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800",
            "https://images.unsplash.com/photo-1464979681340-bdd28a36fc34?w=800",
            "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=800"
        ],
        offers: ["Pastries", "Aesthetic Interior", "Air Conditioned"],
        address: "112 Bakery Road",
        city: "Makati",
        hours: "7:00 AM - 7:00 PM",
        menuImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1080&h=1080&fit=crop"
    },
    {
        id: 16,
        name: "Fur & Coffee",
        categories: ["petfriendly", "aesthetic", "pastries", "wifi"],
        description: "Cat café with adoptable felines and cozy atmosphere.",
        images: [
            "https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=800",
            "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=800",
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800",
            "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800",
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800"
        ],
        offers: ["Pet Friendly", "Aesthetic Interior", "Pastries", "Wi-Fi"],
        address: "223 Pet Avenue",
        city: "Quezon City",
        hours: "10:00 AM - 9:00 PM",
        menuImage: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1080&h=1080&fit=crop"
    },
    {
        id: 17,
        name: "Zen Coffee",
        categories: ["quiet", "aesthetic", "wifi", "pastries", "airconditioned"],
        description: "Minimalist Japanese-inspired café for peaceful moments.",
        images: [
            "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800",
            "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?w=800",
            "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800",
            "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=800",
            "https://images.unsplash.com/photo-1572358868170-3fa0bb729bdb?w=800"
        ],
        offers: ["Quiet Ambience", "Aesthetic Interior", "Wi-Fi", "Pastries", "Air Conditioned"],
        address: "334 Zen Street",
        city: "Pasig",
        hours: "8:00 AM - 6:00 PM",
        menuImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1080&h=1080&fit=crop"
    },
    {
        id: 18,
        name: "All Day Grind",
        categories: ["24hrs", "socket", "wifi", "meals", "affordable", "airconditioned"],
        description: "Work-friendly 24-hour café with strong coffee.",
        images: [
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
            "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800",
            "https://images.unsplash.com/photo-1495461199391-8c39ab674295?w=800",
            "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800",
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800"
        ],
        offers: ["24 Hours", "Power Sockets", "Wi-Fi", "Full Meals", "Air Conditioned"],
        address: "445 Hustle Boulevard",
        city: "Manila",
        hours: "Open 24 Hours",
        menuImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1080&h=1080&fit=crop"
    },
    {
        id: 19,
        name: "Rooftop Brews",
        categories: ["aesthetic", "meals", "wifi", "airconditioned"],
        description: "Stunning rooftop café with city views and craft coffee.",
        images: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
            "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800",
            "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800",
            "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800"
        ],
        offers: ["Aesthetic Interior", "Full Meals", "Wi-Fi", "Air Conditioned"],
        address: "556 Skyline Tower",
        city: "Makati",
        hours: "10:00 AM - 10:00 PM",
        menuImage: "https://images.unsplash.com/photo-1613420471688-009b97bc5655?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687?w=1080&h=1080&fit=crop"
    },
    {
        id: 20,
        name: "Pocket Café",
        categories: ["affordable", "wifi", "pastries", "quiet", "airconditioned"],
        description: "Small cozy spot with big flavor and student discounts.",
        images: [
            "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
            "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800",
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
        ],
        offers: ["Pastries", "Wi-Fi", "Quiet Ambience", "Air Conditioned"],
        address: "667 Budget Street",
        city: "Taguig",
        hours: "7:00 AM - 8:00 PM",
        menuImage: "https://images.unsplash.com/photo-1613420471688-009b97bc5655?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687?w=1080&h=1080&fit=crop"
    }
];

const directions = {
    "Manila": {
        "Quezon City": "From Manila, take EDSA northbound or MRT-3 to Quezon Avenue Station. Travel time: 30-45 minutes.",
        "Makati": "From Manila, take EDSA southbound or MRT-3 to Ayala Station. Travel time: 25-40 minutes.",
        "Taguig": "From Manila, take C-5 or BGC Bus route. Travel time: 35-50 minutes.",
        "Pasig": "From Manila, take EDSA to Ortigas or take the Pasig River Ferry. Travel time: 30-45 minutes."
    },
    "Quezon City": {
        "Manila": "From Quezon City, take EDSA southbound or MRT-3 to Taft Avenue. Travel time: 30-45 minutes.",
        "Makati": "From Quezon City, take EDSA southbound to Ayala Avenue. Travel time: 40-60 minutes.",
        "Taguig": "From Quezon City, take C-5 Road southbound to BGC. Travel time: 45-70 minutes.",
        "Pasig": "From Quezon City, take EDSA to Ortigas Avenue. Travel time: 25-40 minutes."
    },
    "Makati": {
        "Manila": "From Makati, take EDSA northbound or MRT-3 to Taft Avenue. Travel time: 25-40 minutes.",
        "Quezon City": "From Makati, take EDSA northbound to Quezon Avenue. Travel time: 40-60 minutes.",
        "Taguig": "From Makati, walk to BGC or take BGC Bus. Travel time: 10-20 minutes.",
        "Pasig": "From Makati, take EDSA to Ortigas Avenue. Travel time: 20-35 minutes."
    },
    "Taguig": {
        "Manila": "From Taguig, take C-5 or BGC Bus to Manila. Travel time: 35-50 minutes.",
        "Quezon City": "From Taguig, take C-5 Road northbound. Travel time: 45-70 minutes.",
        "Makati": "From Taguig, walk or take BGC Bus to Makati. Travel time: 10-20 minutes.",
        "Pasig": "From Taguig, take C-5 to Ortigas. Travel time: 20-30 minutes."
    },
    "Pasig": {
        "Manila": "From Pasig, take EDSA westbound or Pasig River Ferry. Travel time: 30-45 minutes.",
        "Quezon City": "From Pasig, take EDSA from Ortigas northbound. Travel time: 25-40 minutes.",
        "Makati": "From Pasig, take EDSA southbound to Ayala. Travel time: 20-35 minutes.",
        "Taguig": "From Pasig, take C-5 southbound to BGC. Travel time: 20-30 minutes."
    }
};

let activeFilters = [];
let searchQuery = "";
let currentCarouselIndex = 0;

const searchInput = document.getElementById('searchInput');
const filtersContainer = document.getElementById('filters');
const cardsGrid = document.getElementById('cardsGrid');
const noResults = document.getElementById('noResults');
const detailOverlay = document.getElementById('detailOverlay');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');

function renderCafes() {
    const filtered = cafes.filter(cafe => {
        const matchesSearch = cafe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             cafe.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesFilters = activeFilters.length === 0 || 
                              activeFilters.every(filter => cafe.categories.includes(filter));
        
        return matchesSearch && matchesFilters;
    });

    cardsGrid.innerHTML = '';

    if (filtered.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    filtered.forEach(cafe => {
        const card = document.createElement('div');
        card.className = 'cafe-card';
        card.innerHTML = `
            <img src="${cafe.images[0]}" alt="${cafe.name}" class="card-image">
            <div class="card-content">
                <h2 class="card-title">${cafe.name}</h2>
                <div class="card-tags">
                    ${cafe.categories.map(cat => `<span class="tag">${formatCategory(cat)}</span>`).join('')}
                </div>
                <p class="card-description">${cafe.description}</p>
                <button class="view-more-btn" onclick="openDetail(${cafe.id})">View More</button>
            </div>
        `;
        cardsGrid.appendChild(card);
    });
}

function formatCategory(category) {
    const categoryMap = {
        'affordable': 'Affordable',
        'wifi': 'Wi-Fi',
        'socket': 'Socket',
        'pastries': 'Pastries',
        'meals': 'Meals',
        'quiet': 'Quiet',
        'aesthetic': 'Aesthetic',
        'petfriendly': 'Pet Friendly',
        '24hrs': '24 Hours',
        'airconditioned': 'Air Conditioned'
    };
    return categoryMap[category] || category;
}

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCafes();
});

filtersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-pill')) {
        const category = e.target.dataset.category;
        e.target.classList.toggle('active');
        
        if (activeFilters.includes(category)) {
            activeFilters = activeFilters.filter(f => f !== category);
        } else {
            activeFilters.push(category);
        }
        
        renderCafes();
    }
});

function openDetail(cafeId) {
    const cafe = cafes.find(c => c.id === cafeId);
    if (!cafe) return;

    currentCarouselIndex = 0;

    const indicators = cafe.images.map((_, idx) => 
        `<div class="carousel-dot ${idx === 0 ? 'active' : ''}" onclick="goToSlide(${idx})"></div>`
    ).join('');

    detailContent.innerHTML = `
        <h2 class="detail-title">${cafe.name}</h2>
        <div class="detail-tags">
            ${cafe.categories.map(cat => `<span class="tag">${formatCategory(cat)}</span>`).join('')}
        </div>

        <div class="carousel">
            ${cafe.images.map((img, idx) => `
                <img src="${img}" alt="${cafe.name} - Image ${idx + 1}" 
                     class="carousel-image ${idx === 0 ? 'active' : ''}" 
                     data-index="${idx}">
            `).join('')}
            ${cafe.images.length > 1 ? `
                <button class="carousel-nav carousel-prev" onclick="changeCarousel(-1)">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="carousel-nav carousel-next" onclick="changeCarousel(1)">
                    <i class="fas fa-chevron-right"></i>
                </button>
                <div class="carousel-indicators">
                    ${indicators}
                </div>
            ` : ''}
        </div>

        <div class="detail-section">
            <h3>What They Offer</h3>
            <div class="offers-grid">
                ${cafe.offers.map(offer => {
                    const icon = getOfferIcon(offer);
                    return `
                        <div class="offer-item">
                            <i class="${icon} offer-icon"></i>
                            <span>${offer}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>

        <div class="detail-section">
            <h3>Menu Preview</h3>
            <img src="${cafe.menuImage}" alt="${cafe.name} Menu" class="menu-preview">
        </div>

        <div class="detail-section">
            <h3>Location & Hours</h3>
            <div class="info-row">
                <strong>Address:</strong> ${cafe.address}
            </div>
            <div class="info-row">
                <strong>City:</strong> ${cafe.city}
            </div>
            <div class="info-row">
                <strong>Opening Hours:</strong> ${cafe.hours}
            </div>
        </div>

        <div class="detail-section">
            <h3>How To Go There?</h3>
            <div class="location-selector">
                <label for="fromCity">Where are you coming from?</label>
                <select id="fromCity" class="location-select" onchange="updateDirections('${cafe.city}')">
                    <option value="">Select your city...</option>
                    <option value="Manila">Manila</option>
                    <option value="Quezon City">Quezon City</option>
                    <option value="Makati">Makati</option>
                    <option value="Taguig">Taguig</option>
                    <option value="Pasig">Pasig</option>
                </select>
            </div>
            <div id="directionsResult"></div>
        </div>

        <div class="detail-section">
            <h3>About</h3>
            <p class="info-text">${cafe.description}</p>
        </div>

        <div class="detail-section">
            <h3>Connect With Us</h3>
            <div class="social-links">
                <a href="${cafe.socials.facebook}" target="_blank" class="social-link facebook">
                    <i class="fab fa-facebook-f"></i>
                    <span>Facebook</span>
                </a>
                <a href="${cafe.socials.instagram}" target="_blank" class="social-link instagram">
                    <i class="fab fa-instagram"></i>
                    <span>Instagram</span>
                </a>
                <a href="${cafe.socials.twitter}" target="_blank" class="social-link twitter">
                    <i class="fab fa-twitter"></i>
                    <span>Twitter</span>
                </a>
            </div>
        </div>
    `;

    detailOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function changeCarousel(direction) {
    const images = detailContent.querySelectorAll('.carousel-image');
    const dots = detailContent.querySelectorAll('.carousel-dot');
    
    images[currentCarouselIndex].classList.remove('active');
    dots[currentCarouselIndex].classList.remove('active');
    
    currentCarouselIndex += direction;
    if (currentCarouselIndex < 0) currentCarouselIndex = images.length - 1;
    if (currentCarouselIndex >= images.length) currentCarouselIndex = 0;
    
    images[currentCarouselIndex].classList.add('active');
    dots[currentCarouselIndex].classList.add('active');
}

function goToSlide(index) {
    const images = detailContent.querySelectorAll('.carousel-image');
    const dots = detailContent.querySelectorAll('.carousel-dot');
    
    images[currentCarouselIndex].classList.remove('active');
    dots[currentCarouselIndex].classList.remove('active');
    
    currentCarouselIndex = index;
    
    images[currentCarouselIndex].classList.add('active');
    dots[currentCarouselIndex].classList.add('active');
}

function updateDirections(destinationCity) {
    const fromCity = document.getElementById('fromCity').value;
    const resultDiv = document.getElementById('directionsResult');
    
    if (!fromCity) {
        resultDiv.innerHTML = '';
        return;
    }
    
    if (fromCity === destinationCity) {
        resultDiv.innerHTML = `
            <div class="directions-content">
                <p>You're already in ${destinationCity}! Use local transportation or ride-hailing apps to reach the exact address.</p>
            </div>
        `;
        return;
    }
    
    const direction = directions[fromCity]?.[destinationCity];
    
    if (direction) {
        resultDiv.innerHTML = `
            <div class="directions-content">
                <p><strong>From ${fromCity} to ${destinationCity}:</strong></p>
                <p>${direction}</p>
            </div>
        `;
    }
}

function getOfferIcon(offer) {
    const iconMap = {
        'Wi-Fi': 'fas fa-wifi',
        'Power Sockets': 'fas fa-plug',
        'Pastries': 'fas fa-croissant',
        'Full Meals': 'fas fa-utensils',
        'Quiet Ambience': 'fas fa-volume-mute',
        'Aesthetic Interior': 'fas fa-palette',
        'Pet Friendly': 'fas fa-paw',
        'Affordable': 'fas fa-dollar-sign',
        '24 Hours': 'fas fa-clock',
        'Air Conditioned': 'fas fa-snowflake'
    };
    return iconMap[offer] || 'fas fa-check';
}

backBtn.addEventListener('click', () => {
    detailOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

detailOverlay.addEventListener('click', (e) => {
    if (e.target === detailOverlay) {
        detailOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

renderCafes();

window.openDetail = openDetail;
window.changeCarousel = changeCarousel;
window.goToSlide = goToSlide;
window.updateDirections = updateDirections;