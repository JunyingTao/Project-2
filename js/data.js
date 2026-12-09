
const recipes = [
    {
        id: 1,
        title: "Classic Carbonara",
        image: "images/classic-carbonara.png",
        time: 25,
        difficulty: "Medium",
        category: "Main Dish",
        description: "A creamy Italian pasta with crispy bacon and Parmesan cheese.",
        servings: 2,

        ingredients: [
            "Spaghetti",
            "Eggs",
            "Bacon",
            "Black Pepper",
            "Salt",
            "Parmesan"
        ],

        overview: "A creamy Italian pasta with crispy bacon and Parmesan cheese. A delicious recipe to enjoy at home.",

        readMore: "Cook the spaghetti and fry the bacon until crispy. Combine the pasta with the egg and Parmesan mixture off the heat. Add a little pasta water and black pepper to create a smooth and creamy sauce.",

        faq: [
            {
                question: "Can I prepare this recipe ahead?",
                answer: "You can prepare the ingredients ahead of time, but Carbonara is best served immediately after cooking."
            },
            {
                question: "Do I need to add cream?",
                answer: "No. The creamy texture comes from the eggs, Parmesan cheese and pasta water."
            }
        ]
    },

    {
        id: 2,
        title: "Garlic Butter Salmon",
        image: "images/garlic-butter-salmon.png",
        time: 20,
        difficulty: "Easy",
        category: "Main Dish",
        description: "Tender salmon cooked in a rich garlic butter sauce.",
        servings: 2,

        ingredients: [
            "Salmon",
            "Butter",
            "Garlic",
            "Lemon",
            "Parsley",
            "Black Pepper"
        ],

        overview: "Tender and juicy salmon cooked in a flavorful garlic butter sauce. A simple and satisfying dish for an everyday dinner.",

        readMore: "Season the salmon with black pepper and cook it in a pan with butter and garlic until the internal temperature reaches 145°F (63°C). Finish with fresh lemon juice and parsley. Serve with rice or roasted vegetables.",

        faq: [
            {
                question: "Can I use frozen salmon?",
                answer: "Yes. Thaw the salmon in the refrigerator before cooking."
            },
            {
                question: "What can I serve with salmon?",
                answer: "Rice, roasted potatoes and steamed vegetables are great options."
            }
        ]
    },

    {
        id: 3,
        title: "Fluffy Pancakes",
        image: "images/fluffy-pancakes.png",
        time: 15,
        difficulty: "Easy",
        category: "Dessert",
        description: "Soft and fluffy pancakes topped with fresh berries.",
        servings: 2,

        ingredients: [
            "Flour",
            "Milk",
            "Eggs",
            "Butter",
            "Baking Powder",
            "Fresh Berries"
        ],

        overview: "Soft and fluffy pancakes with a golden surface and fresh berries. Perfect for a relaxing breakfast or a sweet weekend treat.",

        readMore: "Mix the flour and baking powder before adding milk, eggs and melted butter. Avoid overmixing the batter. Cook the pancakes on a warm pan until golden on both sides and serve with fresh berries.",

        faq: [
            {
                question: "How can I make my pancakes fluffier?",
                answer: "Avoid overmixing the batter and use fresh baking powder for a lighter texture."
            },
            {
                question: "Can I use different fruits?",
                answer: "Yes. Strawberries, blueberries and bananas all work well."
            }
        ]
    },

    {
        id: 4,
        title: "Creamy Tomato Soup",
        image: "images/creamy-tomato-soup.png",
        time: 30,
        difficulty: "Easy",
        category: "Soup",
        description: "A warm and creamy soup made with fresh tomatoes.",
        servings: 2,

        ingredients: [
            "Tomatoes",
            "Onion",
            "Garlic",
            "Heavy Cream",
            "Vegetable Stock",
            "Basil"
        ],

        overview: "A smooth and comforting tomato soup with a rich and creamy texture. This warm and flavorful dish is especially enjoyable on a cold day.",

        readMore: "Cook the onion and garlic until soft, then add chopped tomatoes and vegetable stock. Let the soup simmer before blending until smooth. Stir in the cream and finish with fresh basil. Serve with toasted bread.",

        faq: [
            {
                question: "Can I use canned tomatoes?",
                answer: "Yes. Canned tomatoes are a convenient alternative to fresh tomatoes."
            },
            {
                question: "Can I make this soup dairy-free?",
                answer: "Yes. Replace the heavy cream with a suitable plant-based cream."
            }
        ]
    },

    {
        id: 5,
        title: "Chocolate Lava Cake",
        image: "images/chocolate-lava-cake.png",
        time: 30,
        difficulty: "Medium",
        category: "Dessert",
        description: "A rich chocolate cake with a warm, melted center.",
        servings: 2,

        ingredients: [
            "Dark Chocolate",
            "Butter",
            "Eggs",
            "Sugar",
            "Flour",
            "Cocoa Powder"
        ],

        overview: "A rich chocolate dessert with a soft cake exterior and a warm chocolate center. A perfect treat for chocolate lovers and special occasions.",

        readMore: "Melt the chocolate and butter together before mixing with the eggs, sugar and flour. Pour the mixture into prepared ramekins and follow a tested lava cake baking method. Serve warm with fresh berries or vanilla ice cream.",

        faq: [
            {
                question: "Can I use milk chocolate?",
                answer: "Yes, but the cake will have a sweeter and less intense chocolate flavor."
            },
            {
                question: "Can I serve the cake cold?",
                answer: "It is best served warm to enjoy the melted chocolate center."
            }
        ]
    },

    {
        id: 6,
        title: "Veggie Fried Rice",
        image: "images/veggie-fried-rice.png",
        time: 20,
        difficulty: "Easy",
        category: "Vegetarian",
        description: "Flavorful fried rice with colorful vegetables and eggs.",
        servings: 2,

        ingredients: [
            "Cooked Rice",
            "Carrots",
            "Green Peas",
            "Eggs",
            "Soy Sauce",
            "Cooking Oil"
        ],

        overview: "A colorful and satisfying fried rice dish filled with vegetables and eggs. A quick and easy way to turn leftover rice into a delicious meal.",

        readMore: "Heat some oil in a pan and cook the vegetables until tender. Add the eggs and stir until cooked, then mix in the rice and soy sauce. Stir-fry until everything is thoroughly heated and evenly combined.",

        faq: [
            {
                question: "Can I use leftover rice?",
                answer: "Yes. Properly refrigerated leftover rice works well for fried rice. Make sure to reheat it thoroughly."
            },
            {
                question: "Can I make this recipe vegan?",
                answer: "Yes. Leave out the eggs or replace them with tofu."
            }
        ]
    },

    {
        id: 7,
        title: "Grilled Chicken Salad",
        image: "images/grilled-chicken-salad.png",
        time: 10,
        difficulty: "Easy",
        category: "Quick & Easy",
        description: "A fresh salad with grilled chicken and crisp vegetables.",
        servings: 2,

        ingredients: [
            "Grilled Chicken",
            "Lettuce",
            "Cherry Tomatoes",
            "Cucumber",
            "Olive Oil",
            "Lemon Juice"
        ],

        overview: "A light and refreshing salad with tender grilled chicken and crisp vegetables. A balanced choice for a quick lunch or a light dinner.",

        readMore: "Slice the cooked grilled chicken and wash the vegetables. Combine lettuce, cherry tomatoes and cucumber in a large bowl. Add the chicken and finish with olive oil and fresh lemon juice. Toss gently before serving.",

        faq: [
            {
                question: "Can I prepare this salad ahead?",
                answer: "Yes. Prepare the ingredients ahead and keep the dressing separate until you are ready to eat."
            },
            {
                question: "Can I use leftover chicken?",
                answer: "Yes. Properly refrigerated cooked chicken is a convenient option."
            }
        ]
    },

    {
        id: 8,
        title: "Teriyaki Tofu Stir-fry",
        image: "images/teriyaki-tofu-stir-fry.png",
        time: 15,
        difficulty: "Medium",
        category: "Main Dish",
        description: "Crispy tofu and vegetables tossed in a sweet teriyaki sauce.",
        servings: 2,

        ingredients: [
            "Firm Tofu",
            "Broccoli",
            "Bell Peppers",
            "Carrots",
            "Teriyaki Sauce",
            "Cooking Oil"
        ],

        overview: "A flavorful tofu stir-fry with colorful vegetables and a sweet and savory teriyaki sauce. A satisfying plant-based meal for everyday cooking.",

        readMore: "Drain the tofu and cut it into small cubes. Pan-fry until golden, then add broccoli, bell peppers and carrots. Pour in the teriyaki sauce and stir until everything is evenly coated. Serve warm with steamed rice.",

        faq: [
            {
                question: "How can I make the tofu crispy?",
                answer: "Use firm tofu and remove excess moisture before pan-frying."
            },
            {
                question: "Can I use different vegetables?",
                answer: "Yes. Mushrooms, green beans and zucchini also work well."
            }
        ]
    },

    {
        id: 9,
        title: "Cheesecake",
        image: "images/cheesecake.png",
        time: 20,
        difficulty: "Easy",
        category: "Dessert",
        description: "A smooth and creamy cheesecake topped with fresh berries.",
        servings: 2,

        ingredients: [
            "Cream Cheese",
            "Graham Crackers",
            "Butter",
            "Sugar",
            "Whipping Cream",
            "Fresh Berries"
        ],

        overview: "A smooth and creamy no-bake cheesecake with a buttery biscuit base and fresh berries. A delicious dessert to share with friends and family.",

        readMore: "Crush the crackers and combine them with melted butter to create the base. Mix cream cheese and sugar, then fold in whipped cream. Spread the filling over the base and refrigerate until set. Top with fresh berries before serving.",

        faq: [
            {
                question: "Does this cheesecake need to be baked?",
                answer: "No. This is a no-bake cheesecake that needs to chill in the refrigerator."
            },
            {
                question: "Does the preparation time include chilling?",
                answer: "No. The 20 minutes refers to preparation. Allow several additional hours for chilling."
            }
        ]
    }
];
