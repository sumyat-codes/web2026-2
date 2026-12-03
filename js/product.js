const products = [
  {
    "id": 1,
    "imagesSrc": [
      "images/generated-images/dogcatFood/001-dry-dog-food-chicken-and-brown-rice-main.jpg",
      "images/generated-images/dogcatFood/001-dry-dog-food-chicken&brown-rice-back.jpg",
      "images/generated-images/dogcatFood/001-dry-dog-food-chicken&brown-rice-side.jpg"
    ],
    "name": "Chicken And Brown Rice",
    "origin": "The USA",
    "category": "Premimum Dry Dog Food",
    "proteinSource": "Chicken",
    "price": 18.50,
    "rating": 4.9,
    "keyIngredients": ["Chicken", "Brown Rice", "Vegetables"],
    "feedingGuide": "Serve according to your dog's age, weight,and activity level, always provide fresh drinking water.",
    "description": "A delicious and nutritious dry dog food made with chicken and brown rice. Specially formulated to provide balanced daily nutrition for your beloved dog.",
    "benefits": ["Support muscle development", "Provides balanced daily nutrition", "Supports healthy digestion", "Helps maintain energy levels"]
  },
  {
    "id": 2,
    "imagesSrc": [
      "images/generated-images/dogcatFood/002-DryDogFoodBeef&SweetPotatoMain.jpg",
      "images/generated-images/dogcatFood/002-DryDogFoodBeef&SweetPotatoside.jpg",
      "images/generated-images/dogcatFood/002-DryDogFoodBeef&SweetPotatoBack.jpg"
    ],
    "name": "Beef And Sweet Potato",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Beef",
    "price": 16.00,
    "rating": 4.8,
    "keyIngredients": ["Beef", "Sweet Potato", "Peas", "Carrots", "Natural Vitamins"],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Divide the daily portion into two meals and always provide fresh drinking water.",
    "description": "A nutritious and delicious dry dog food made with beed and sweet potato. This balanced receipe provides essential nutritients to support your dog's overall health, energy and well-being.",
    "benefits": ["Supports healthy muscle development", "Provides high-quality protein" ,"Supports healthy digestion"]
  },
  {
    "id": 3,
    "imagesSrc": [
      "images/generated-images/dogcatFood/003DryDogFoodSalmon&OatmealMain.jpg",
      "images/generated-images/dogcatFood/003DryDogFoodSalmon&OatmealSide.jpg",
      "images/generated-images/dogcatFood/003DryDogFoodSalmon&OatmealBack.jpgg"
    ],
    "name": "Salmon And Oatmeal",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Salmon",
    "price": 28.00,
    "rating": 5.0,
    "keyIngredients": ["Salmon", "Oatmeal", "Brown Rice", "Flexseed", "Natural Vitamins"],
    "feedingGuide": "Serve according to your dog's age, weight and activity level. Divide the daily portion into two meals and always provide fresh drinking water.",
    "description": "A nutritious dry dog food made with delicious salmon and wholesome oatmeal. This carefully balanced receipe provides essential nutrients to support your dog's overall health while offering a tasty and satisfying meal.",
    "benefits": [ "Provides high-quality protein", 
                  "Supports healthy skin and shiny coat",
                  "Contain omega-3 fatty acids",
                  "Supports healthy digestion",
                  "Helps maintain overall health and energy"
    ]
  },
  {
    "id": 4,
    "imagesSrc": [
      "images/generated-images/dogcatFood/004-DryDogFoodLamb&PumpkinMain.jpg",
      "images/generated-images/dogcatFood/004-DryDogFoodLamb&PumpkinSide.jpg",
      "images/generated-images/dogcatFood/004-DryDogFoodLamb&PumpkinBack.jpg"
    ],
    "name": "Lamb And Pumpkin",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Lamb",
    "price": 17.50,
    "rating": 4.7,
    "keyIngredients": [
      "Lamb",
      "Pumpkin",
      "Vegetables",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A wholesome dry dog food made with lamb and pumpkin. A balanced recipe designed to provide everyday nutrition and support your dog's overall well-being.",
    "benefits": [
      "Provides high-quality protein",
      "Supports healthy digestion",
      "Provides essential nutrients"
    ]
  },
  {
    "id": 5,
    "imagesSrc": [
      "images/generated-images/dogcatFood/005-DryDogFoodTurkey&PumpkinMain.jpg",
      "images/generated-images/dogcatFood/005-DryDogFoodTurkey&PumpkinSide.jpg",
      "images/generated-images/dogcatFood/005-DryDogFoodTurkey&PumpkinBack.jpg"
    ],
    "name": "Turkey And Pumpkin",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Turkey",
    "price": 17.00,
    "rating": 4.6,
    "keyIngredients": [
      "Turkey",
      "Pumpkin",
      "Vegetables",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A tasty dry dog food made with turkey and pumpkin. This balanced recipe provides essential nutrients to support your dog's daily health and well-being.",
    "benefits": [
      "Provides high-quality protein",
      "Supports healthy digestion",
      "Helps maintain daily energy"
    ]
  },
  {
    "id": 6,
    "imagesSrc": [
      "images/generated-images/dogcatFood/006-DryDogFoodDuck&QuinoaMain.jpg",
      "images/generated-images/dogcatFood/006-DryDogFoodDuck&QuinoaSide.jpg",
      "images/generated-images/dogcatFood/006-DryDogFoodDuck&QuinoaBack.jpg"
    ],
    "name": "Duck And Quinoa",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Duck",
    "price": 16.50,
    "rating": 4.5,
    "keyIngredients": [
      "Duck",
      "Quinoa",
      "Vegetables",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A nutritious dry dog food featuring duck and quinoa. Made to provide balanced daily nourishment for your dog's active lifestyle.",
    "benefits": [
      "Provides quality protein",
      "Offers a source of essential nutrients",
      "Supports overall health"
    ]
  },
  {
    "id": 7,
    "imagesSrc": [
      "images/generated-images/dogcatFood/007-DryDogFoodSensitiveSkinFishMain.jpg",
      "images/generated-images/dogcatFood/007-DryDogFoodSensitiveSkinFishSide.jpg",
      "images/generated-images/dogcatFood/007-DryDogFoodSensitiveSkinFishBack.jpg"
    ],
    "name": "Sensitive Skin Fish",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Fish",
    "price": 19.0,
    "rating": 4.9,
    "keyIngredients": [
      "Fish",
      "Omega Fatty Acids",
      "Vegetables",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A fish-based dry dog food formulated for dogs needing a skin-conscious diet. Its nutrient-rich recipe helps support skin and coat health.",
    "benefits": [
      "Supports healthy skin and coat",
      "Provides high-quality protein",
      "Supports overall nutrition"
    ]
  },
  {
    "id": 8,
    "imagesSrc": [
      "images/generated-images/dogcatFood/008-DryDogFoodSeniorCareChickenMain.jpg",
      "images/generated-images/dogcatFood/008-DryDogFoodSeniorCareChickenSide.jpg",
      "images/generated-images/dogcatFood/008-DryDogFoodSeniorCareChickenBack.jpg"
    ],
    "name": "Senior Care Chicken",
    "origin": "The USA",
    "category": "Premium Dry Dog Food",
    "proteinSource": "Chicken",
    "price": 18.5,
    "rating": 4.8,
    "keyIngredients": [
      "Chicken",
      "Whole Grains",
      "Vegetables",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A dry dog food made with chicken and selected nutrients for senior dogs. Designed to provide balanced nourishment as dogs age.",
    "benefits": [
      "Provides balanced daily nutrition",
      "Supports healthy digestion",
      "Helps maintain vitality"
    ]
  },
  {
    "id": 9,
    "imagesSrc": [
      "images/generated-images/dogcatFood/009-WetDogFoodChicken&SalmonStewMain.jpg",
      "images/generated-images/dogcatFood/009-WetDogFoodChicken&SalmonStewSide.jpg",
      "images/generated-images/dogcatFood/009-WetDogFoodChicken&SalmonStewBack.jpg"
    ],
    "name": "Chicken And Salmon Stew",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Chicken and Salmon",
    "price": 18.0,
    "rating": 4.7,
    "keyIngredients": [
      "Chicken",
      "Salmon",
      "Broth",
      "Vegetables"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A savory wet dog food combining chicken and salmon in a tasty stew. A moist meal option that adds variety to your dog's feeding routine.",
    "benefits": [
      "Provides animal-based protein",
      "Adds moisture to mealtime",
      "Offers a tasty meal option"
    ]
  },
  {
    "id": 10,
    "imagesSrc": [
      "images/generated-images/dogcatFood/010-WetDogFoodBeef&PotRoastMain.jpg",
      "images/generated-images/dogcatFood/010-WetDogFoodBeef&PotRoastSide.jpg",
      "images/generated-images/dogcatFood/010-WetDogFoodBeef&PotRoastBack.jpg"
    ],
    "name": "Beef Pot Roast",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Beef",
    "price": 19.0,
    "rating": 4.8,
    "keyIngredients": [
      "Beef",
      "Broth",
      "Vegetables"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A hearty wet dog food inspired by beef pot roast. Made with a savory texture and ingredients to make mealtime enjoyable.",
    "benefits": [
      "Provides animal-based protein",
      "Adds moisture to meals",
      "Offers a satisfying taste"
    ]
  },
  {
    "id": 11,
    "imagesSrc": [
      "images/generated-images/dogcatFood/011-WetDogFoodSalmon&VeggieMain.jpg",
      "images/generated-images/dogcatFood/011-WetDogFoodSalmon&VeggieSide.jpg.png",
      "images/generated-images/dogcatFood/011-WetDogFoodSalmon&VeggieBack.jpg.png"
    ],
    "name": "Salmon And Veggie",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Salmon",
    "price": 17.5,
    "rating": 4.6,
    "keyIngredients": [
      "Salmon",
      "Vegetables",
      "Broth"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A flavorful wet dog food made with salmon and vegetables. A moist, tasty option to add variety to your dog's daily meals.",
    "benefits": [
      "Provides fish-based protein",
      "Adds moisture to mealtime",
      "Offers a source of nutrients"
    ]
  },
  {
    "id": 12,
    "imagesSrc": [
      "images/generated-images/dogcatFood/012-WetDogFoodLambCasseroleMain.jpg",
      "images/generated-images/dogcatFood/012-WetDogFoodLambCasseroleSide.jpg",
      "images/generated-images/dogcatFood/012-WetDogFoodLambCasseroleBack.jpg"
    ],
    "name": "Lamb Casserole",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Lamb",
    "price": 18.0,
    "rating": 4.7,
    "keyIngredients": [
      "Lamb",
      "Vegetables",
      "Broth"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A savory wet dog food featuring lamb in a casserole-style recipe. Its moist texture makes it a delicious option for your dog's mealtime.",
    "benefits": [
      "Provides animal-based protein",
      "Adds moisture to meals",
      "Offers mealtime variety"
    ]
  },
  {
    "id": 13,
    "imagesSrc": [
      "images/generated-images/dogcatFood/013-WetDogFoodTurkey&VeggieMain.jpg",
      "images/generated-images/dogcatFood/013-WetDogFoodTurkey&VeggieSide.jpg",
      "images/generated-images/dogcatFood/013-WetDogFoodTurkey&VeggieBack.jpg"
    ],
    "name": "Turkey And Veggie",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Turkey",
    "price": 17.0,
    "rating": 4.6,
    "keyIngredients": [
      "Turkey",
      "Vegetables",
      "Broth"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A tasty wet dog food made with turkey and vegetables. This moist recipe offers a satisfying meal option for your dog.",
    "benefits": [
      "Provides animal-based protein",
      "Adds moisture to mealtime",
      "Offers a tasty meal option"
    ]
  },
  {
    "id": 14,
    "imagesSrc": [
      "images/generated-images/dogcatFood/014-WetDogFoodMixedGrillMain.jpg",
      "images/generated-images/dogcatFood/014-WetDogFoodMixedGrillSide.jpg",
      "images/generated-images/dogcatFood/014-WetDogFoodMixedGrillBack.jpg"
    ],
    "name": "Mixed Grill",
    "origin": "The USA",
    "category": "Premium Wet Dog Food",
    "proteinSource": "Mixed Proteins",
    "price": 18.5,
    "rating": 4.8,
    "keyIngredients": [
      "Mixed Meats",
      "Vegetables",
      "Broth"
    ],
    "feedingGuide": "Serve according to your dog's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A mixed-grill style wet dog food offering a variety of savory flavors. A moist meal option to bring variety to your dog's feeding routine.",
    "benefits": [
      "Offers a variety of protein sources",
      "Adds moisture to meals",
      "Provides mealtime variety"
    ]
  },
  {
    "id": 15,
    "imagesSrc": [
      "images/generated-images/dogcatFood/015-DogTreatsDentalSticksMain.jpg",
      "images/generated-images/dogcatFood/015-DogTreatsDentalSticksSide.jpg",
      "images/generated-images/dogcatFood/015-DogTreatsDentalSticksBack.jpg"
    ],
    "name": "Dental Sticks",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Dental Sticks",
      "Natural Ingredients"
    ],
    "price": 16.5,
    "rating": 4.7,
    "suitableFor": "Dogs of suitable size and life stage; supervise your dog while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Dental treats designed to make treat time enjoyable while supporting your dog's daily oral-care routine.",
    "benefits": [
      "Supports a daily dental-care routine",
      "Convenient treat format",
      "Great as an occasional reward"
    ]
  },
  {
    "id": 16,
    "imagesSrc": [
      "images/generated-images/dogcatFood/016-DogTreatsTrainingBitesMain.jpg",
      "images/generated-images/dogcatFood/016-DogTreatsTrainingBitesSide.jpg",
      "images/generated-images/dogcatFood/016-DogTreatsTrainingBitesBack.jpgg"
    ],
    "name": "Training Bites",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Meat",
      "Natural Ingredients"
    ],
    "price": 18.5,
    "rating": 4.6,
    "suitableFor": "Dogs of suitable size and life stage; supervise your dog while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Small, tasty training bites that are easy to give as rewards during training sessions or everyday positive reinforcement.",
    "benefits": [
      "Convenient reward size",
      "Useful for training sessions",
      "Easy to portion"
    ]
  },
  {
    "id": 17,
    "imagesSrc": [
      "images/generated-images/dogcatFood/017-DogTreatsJerkyStripsMain.jpg.jpg",
      "images/generated-images/dogcatFood/017-DogTreatsJerkyStripsMain.jpg.jpg",
      "images/generated-images/dogcatFood/017-DogTreatsJerkyStripsMain.jpg.jpg"
    ],
    "name": "Jerky Strips",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Meat",
      "Natural Ingredients"
    ],
    "price": 17.5,
    "rating": 4.5,
    "suitableFor": "Dogs of suitable size and life stage; supervise your dog while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Chewy jerky-style treats made for dogs to enjoy as a tasty snack between meals.",
    "benefits": [
      "Tasty protein-based snack",
      "Great for treating and rewarding",
      "Chewy texture"
    ]
  },
  {
    "id": 18,
    "imagesSrc": [
      "images/generated-images/dogcatFood/018-DogTreatsBiscuitMixMain.jpg",
      "images/generated-images/dogcatFood/018-DogTreatsBiscuitMixSide.jpg",
      "images/generated-images/dogcatFood/018-DogTreatsBiscuitMixBack.jpg"
    ],
    "name": "Biscuit Mix",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Biscuit Ingredients"
    ],
    "price": 17.0,
    "rating": 4.6,
    "suitableFor": "Dogs of suitable size and life stage; supervise your dog while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "A crunchy assortment of dog biscuits offering a fun treat option for rewarding your furry friend.",
    "benefits": [
      "Crunchy texture",
      "Suitable as an occasional treat",
      "Great for rewarding"
    ]
  },
  {
    "id": 19,
    "imagesSrc": [
      "images/generated-images/dogcatFood/019DogTreatsSoftChewsMain.jpg",
      "images/generated-images/dogcatFood/019DogTreatsSoftChewsSide.jpg",
      "images/generated-images/dogcatFood/019DogTreatsSoftChewsBack.jpg"
    ],
    "name": "Soft Chews",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Meat",
      "Natural Ingredients"
    ],
    "price": 32.0,
    "rating": 5.0,
    "suitableFor": "Dogs of suitable size and life stage; supervise your dog while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Soft and chewy dog treats that are easy to serve as a snack or reward during the day.",
    "benefits": [
      "Soft texture",
      "Easy to serve",
      "Great for everyday rewarding"
    ]
  },
  {
    "id": 20,
    "imagesSrc": [
      "images/generated-images/dogcatFood/020-DryCatFoodChicken&TunaMain.jpg",
      "images/generated-images/dogcatFood/020-DryCatFoodChicken&TunaSide.jpg",
      "images/generated-images/dogcatFood/020-DryCatFoodChicken&TunaBack.jpg"
    ],
    "name": "Chicken And Tuna",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Chicken and Tuna",
    "price": 18.0,
    "rating": 4.7,
    "keyIngredients": [
      "Chicken",
      "Tuna",
      "Grains",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A tasty dry cat food combining chicken and tuna to provide balanced everyday nutrition for your cat.",
    "benefits": [
      "Provides animal-based protein",
      "Supports daily nutrition",
      "Offers a flavorful meal"
    ]
  },
  {
    "id": 21,
    "imagesSrc": [
      "images/generated-images/dogcatFood/021-DryCatFoodSalmonRecipeMain.jpg",
      "images/generated-images/dogcatFood/021-DryCatFoodSalmonRecipeSide.jpg",
      "images/generated-images/dogcatFood/021-DryCatFoodSalmonRecipeBack.jpg"
    ],
    "name": "Salmon Recipe",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Salmon",
    "price": 16.5,
    "rating": 4.6,
    "keyIngredients": [
      "Salmon",
      "Grains",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A salmon-based dry cat food made to provide essential nutrients and a delicious flavor cats can enjoy.",
    "benefits": [
      "Provides fish-based protein",
      "Supports healthy skin and coat",
      "Provides balanced nutrition"
    ]
  },
  {
    "id": 22,
    "imagesSrc": [
      "images/generated-images/dogcatFood/022-DryCatFoodTurkey&RiceMain.jpg",
      "images/generated-images/dogcatFood/022-DryCatFoodTurkey&RiceSide.jpg",
      "images/generated-images/dogcatFood/022-DryCatFoodTurkey&RiceBack.jpg"
    ],
    "name": "Turkey And Rice",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Turkey",
    "price": 19.0,
    "rating": 4.8,
    "keyIngredients": [
      "Turkey",
      "Rice",
      "Vegetables",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A balanced dry cat food made with turkey and rice for a satisfying everyday meal.",
    "benefits": [
      "Provides animal-based protein",
      "Supports daily nutrition",
      "Offers a tasty recipe"
    ]
  },
  {
    "id": 23,
    "imagesSrc": [
      "images/generated-images/dogcatFood/023-DryCatFoodOceanFishMain.jpg",
      "images/generated-images/dogcatFood/023-DryCatFoodOceanFishSide.jpg",
      "images/generated-images/dogcatFood/023-DryCatFoodOceanFishBack.jpg"
    ],
    "name": "Ocean Fish",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Ocean Fish",
    "price": 19.5,
    "rating": 4.9,
    "keyIngredients": [
      "Ocean Fish",
      "Grains",
      "Natural Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A fish-based dry cat food with a savory ocean-fish flavor and nutrients for everyday feeding.",
    "benefits": [
      "Provides fish-based protein",
      "Offers a flavorful meal",
      "Supports overall nutrition"
    ]
  },
  {
    "id": 24,
    "imagesSrc": [
      "images/generated-images/dogcatFood/024-DryCatFoodDuck&PeasMain.jpg",
      "images/generated-images/dogcatFood/024-DryCatFoodDuck&PeasSide.jpg",
      "images/generated-images/dogcatFood/024-DryCatFoodDuck&PeasBack.jpg"
    ],
    "name": "Duck And Peas",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Duck",
    "price": 17.0,
    "rating": 4.5,
    "keyIngredients": [
      "Duck",
      "Peas",
      "Vegetables",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A nutritious dry cat food featuring duck and peas, offering a tasty option for your cat's daily meals.",
    "benefits": [
      "Provides animal-based protein",
      "Offers ingredient variety",
      "Supports daily nutrition"
    ]
  },
  {
    "id": 25,
    "imagesSrc": [
      "images/generated-images/dogcatFood/025-DryCatFoodIndoorCareMain.jpg",
      "images/generated-images/dogcatFood/025-DryCatFoodIndoorCareSide.jpg",
      "images/generated-images/dogcatFood/025-DryCatFoodIndoorCareBack.jpg"
    ],
    "name": "Indoor Care",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Chicken",
    "price": 16.0,
    "rating": 4.6,
    "keyIngredients": [
      "Chicken",
      "Fiber Sources",
      "Grains",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A dry cat food designed for indoor cats, with a balanced recipe to support everyday feeding.",
    "benefits": [
      "Supports balanced daily nutrition",
      "Includes fiber sources",
      "Suitable for indoor-cat feeding"
    ]
  },
  {
    "id": 26,
    "imagesSrc": [
      "images/generated-images/dogcatFood/026-DryCatFoodHairballControlMain.jpg",
      "images/generated-images/dogcatFood/026-DryCatFoodHairballControlSide.jpg",
      "images/generated-images/dogcatFood/026-DryCatFoodHairballControlBack.jpg"
    ],
    "name": "Hairball Control",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Chicken",
    "price": 25.0,
    "rating": 4.9,
    "keyIngredients": [
      "Chicken",
      "Fiber Sources",
      "Grains",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A dry cat food with selected fiber sources, designed for cats whose diet is focused on hairball-care support.",
    "benefits": [
      "Includes dietary fiber",
      "Supports digestive function",
      "Provides daily nutrition"
    ]
  },
  {
    "id": 27,
    "imagesSrc": [
      "images/generated-images/dogcatFood/027-DryCatFoodSensitiveStomachMain.jpg",
      "images/generated-images/dogcatFood/027-DryCatFoodSensitiveStomachSide.jpg",
      "images/generated-images/dogcatFood/027-DryCatFoodSensitiveStomachBack.jpg"
    ],
    "name": "Sensitive Stomach",
    "origin": "The USA",
    "category": "Premium Dry Cat Food",
    "proteinSource": "Chicken",
    "price": 18.0,
    "rating": 4.7,
    "keyIngredients": [
      "Chicken",
      "Rice",
      "Gentle Digestive Ingredients",
      "Vitamins"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Follow the package directions and always provide fresh drinking water.",
    "description": "A dry cat food with a carefully selected recipe for cats needing a gentle-feeding option.",
    "benefits": [
      "Provides balanced nutrition",
      "Uses selected ingredients",
      "Supports digestive wellness"
    ]
  },
  {
    "id": 28,
    "imagesSrc": [
      "images/generated-images/dogcatFood/028-WetCatFoodTunaDelightMain.jpg",
      "images/generated-images/dogcatFood/028-WetCatFoodTunaDelightSide.jpg",
      "images/generated-images/dogcatFood/028-WetCatFoodTunaDelightBack.jpg"
    ],
    "name": "Tuna Delight",
    "origin": "The USA",
    "category": "Premium Wet Cat Food",
    "proteinSource": "Tuna",
    "price": 19.5,
    "rating": 4.8,
    "keyIngredients": [
      "Tuna",
      "Broth"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Refrigerate unused portions as directed on the package and provide fresh drinking water.",
    "description": "A moist wet cat food featuring tuna in a savory recipe. A tasty way to add variety and moisture to your cat's meals.",
    "benefits": [
      "Provides fish-based protein",
      "Adds moisture to meals",
      "Offers a savory flavor"
    ]
  },
  {
    "id": 29,
    "imagesSrc": [
      "images/generated-images/dogcatFood/029-WetCatFoodSalmonFeastMain.jpg",
      "images/generated-images/dogcatFood/029-WetCatFoodSalmonFeastSide.jpg",
      "images/generated-images/dogcatFood/029-WetCatFoodSalmonFeastBack.jpg"
    ],
    "name": "Salmon Feast",
    "origin": "The USA",
    "category": "Premium Wet Cat Food",
    "proteinSource": "Salmon",
    "price": 15.0,
    "rating": 4.5,
    "keyIngredients": [
      "Salmon",
      "Broth"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Refrigerate unused portions as directed on the package and provide fresh drinking water.",
    "description": "A salmon-based wet cat food with a moist texture and delicious fish flavor for your cat to enjoy.",
    "benefits": [
      "Provides fish-based protein",
      "Adds moisture to mealtime",
      "Offers a flavorful meal"
    ]
  },
  {
    "id": 30,
    "imagesSrc": [
      "images/generated-images/dogcatFood/030-WetCatFoodChickenMousseMain.jpg",
      "images/generated-images/dogcatFood/030-WetCatFoodChickenMousseMain.jpg",
      "images/generated-images/dogcatFood/030-WetCatFoodChickenMousseMain.jpg"
    ],
    "name": "Chicken Mousse",
    "origin": "The USA",
    "category": "Premium Wet Cat Food",
    "proteinSource": "Chicken",
    "price": 17.5,
    "rating": 4.6,
    "keyIngredients": [
      "Chicken",
      "Broth"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Refrigerate unused portions as directed on the package and provide fresh drinking water.",
    "description": "A smooth chicken mousse wet cat food with a soft texture that makes mealtime enjoyable.",
    "benefits": [
      "Soft mousse texture",
      "Provides animal-based protein",
      "Adds moisture to meals"
    ]
  },
  {
    "id": 31,
    "imagesSrc": [
      "images/generated-images/dogcatFood/031-WetCatFoodTuna&ShrimpMain.jpg",
      "images/generated-images/dogcatFood/031-WetCatFoodTuna&ShrimpSide.jpg",
      "images/generated-images/dogcatFood/031-WetCatFoodTuna&ShrimpBack.jpg"
    ],
    "name": "Tuna And Shrimp",
    "origin": "The USA",
    "category": "Premium Wet Cat Food",
    "proteinSource": "Tuna",
    "price": 29.0,
    "rating": 5.0,
    "keyIngredients": [
      "Tuna",
      "Shrimp",
      "Broth"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Refrigerate unused portions as directed on the package and provide fresh drinking water.",
    "description": "A seafood-inspired wet cat food combining tuna and shrimp in a moist, savory recipe.",
    "benefits": [
      "Provides seafood protein",
      "Adds moisture to mealtime",
      "Offers flavor variety"
    ]
  },
  {
    "id": 32,
    "imagesSrc": [
      "images/generated-images/dogcatFood/032-WetCatFoodSalmonPateMain.jpg",
      "images/generated-images/dogcatFood/032-WetCatFoodSalmonPateSide.jpg",
      "images/generated-images/dogcatFood/032-WetCatFoodSalmonPateBack.jpg"
    ],
    "name": "Salmon Pate",
    "origin": "The USA",
    "category": "Premium Wet Cat Food",
    "proteinSource": "Salmon",
    "price": 18.0,
    "rating": 4.7,
    "keyIngredients": [
      "Salmon",
      "Broth"
    ],
    "feedingGuide": "Serve according to your cat's age, weight, and activity level. Refrigerate unused portions as directed on the package and provide fresh drinking water.",
    "description": "A smooth salmon pâté wet cat food offering a savory fish flavor and moisture-rich texture.",
    "benefits": [
      "Smooth pâté texture",
      "Provides fish-based protein",
      "Adds moisture to meals"
    ]
  },
  {
    "id": 33,
    "imagesSrc": [
      "images/generated-images/dogcatFood/033-CatTreatsChicken&VeggieBitesMain.jpg",
      "images/generated-images/dogcatFood/033-CatTreatsChicken&VeggieBitesSide.jpg",
      "images/generated-images/dogcatFood/033-CatTreatsChicken&VeggieBitesBack.jpg"
    ],
    "name": "Chicken And Veggie Bites",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Chicken",
      "Vegetables"
    ],
    "price": 18.5,
    "rating": 4.6,
    "suitableFor": "Cats of suitable size and life stage; supervise your cat while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Crunchy or bite-sized cat treats made with chicken and vegetables, suitable for rewarding your cat between meals.",
    "benefits": [
      "Tasty reward option",
      "Provides animal-based ingredients",
      "Easy to serve in small portions"
    ]
  },
  {
    "id": 34,
    "imagesSrc": [
      "images/generated-images/dogcatFood/034-CatTreatsFreeze-DriedChickenMain.jpg",
      "images/generated-images/dogcatFood/034-CatTreatsFreeze-DriedChickenSide.jpg",
      "images/generated-images/dogcatFood/034-CatTreatsFreeze-DriedChickenBack.jpg"
    ],
    "name": "Freeze-Dried Chicken",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Chicken"
    ],
    "price": 16.0,
    "rating": 4.5,
    "suitableFor": "Cats of suitable size and life stage; supervise your cat while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Freeze-dried chicken cat treats offering a simple, meat-focused snack for rewarding your feline friend.",
    "benefits": [
      "Single-protein style treat",
      "Convenient snack",
      "Great as an occasional reward"
    ]
  },
  {
    "id": 35,
    "imagesSrc": [
      "images/generated-images/dogcatFood/035-CatTreatsTunaBitesMain.jpg",
      "images/generated-images/dogcatFood/035-CatTreatsTunaBitesMain.jpg",
      "images/generated-images/dogcatFood/035-CatTreatsTunaBitesMain.jpg"
    ],
   "name": "Tuna Bites",
    "origin": "The USA",
    "category": "Treats",
    "mainIngredients": [
      "Tuna"
    ],
    "price": 31.0,
    "rating": 5.0,
    "suitableFor": "Cats of suitable size and life stage; supervise your cat while treating.",
    "usageInstructions": "Give as an occasional treat or reward. Treats should be fed in moderation and should not replace a complete, balanced diet.",
    "description": "Tuna-flavored cat treats made for a tasty snack or reward between your cat's regular meals.",
    "benefits": [
      "Fish-based flavor",
      "Convenient bite-sized treat",
      "Great for rewarding"
    ]
  }
]

// ===== Big-category grouping + card status (edit these values to reclassify) =====
// group:  "Premium Dry Dog Food" | "Premium Wet Dog Food" | "Premium Dry Cat Food" | "Premium Wet Cat Food" | "Treats"
// status: "new" | "hot" | "normal"   (new / hot render a badge on the card)
const productMeta = {
    1:  { group: "Premium Dry Dog Food",  status: "hot" },
    2:  { group: "Premium Dry Dog Food",  status: "hot" },
    3:  { group: "Premium Dry Dog Food",  status: "new" },
    4:  { group: "Premium Dry Dog Food",  status: "normal" },
    5:  { group: "Premium Dry Dog Food",  status: "normal" },
    6:  { group: "Premium Dry Dog Food",  status: "normal" },
    7:  { group: "Premium Dry Dog Food",  status: "hot" },
    8:  { group: "Premium Dry Dog Food",  status: "normal" },
    9:  { group: "Premium Wet Dog Food",  status: "normal" },
    10: { group: "Premium Wet Dog Food",  status: "normal" },
    11: { group: "Premium Wet Dog Food",  status: "hot" },
    12: { group: "Premium Wet Dog Food",  status: "new" },
    13: { group: "Premium Wet Dog Food",  status: "hot" },
    14: { group: "Premium Wet Dog Food",  status: "normal" },
    15: { group: "Treats",                status: "hot" },
    16: { group: "Treats",                status: "normal" },
    17: { group: "Treats",                status: "normal" },
    18: { group: "Treats",                status: "normal" },
    19: { group: "Treats",                status: "new" },
    20: { group: "Premium Dry Cat Food",  status: "normal" },
    21: { group: "Premium Dry Cat Food",  status: "normal" },
    22: { group: "Premium Dry Cat Food",  status: "normal" },
    23: { group: "Premium Dry Cat Food",  status: "new" },
    24: { group: "Premium Dry Cat Food",  status: "normal" },
    25: { group: "Premium Dry Cat Food",  status: "normal" },
    26: { group: "Premium Dry Cat Food",  status: "hot" },
    27: { group: "Premium Dry Cat Food",  status: "normal" },
    28: { group: "Premium Wet Cat Food",  status: "normal" },
    29: { group: "Premium Wet Cat Food",  status: "normal" },
    30: { group: "Premium Wet Cat Food",  status: "normal" },
    31: { group: "Premium Wet Cat Food",  status: "new" },
    32: { group: "Premium Wet Cat Food",  status: "new" },
    33: { group: "Treats",                status: "new" },
    34: { group: "Treats",                status: "normal" },
    35: { group: "Treats",                status: "hot" }
};

products.forEach(function (p) {
    const meta = productMeta[p.id] || { group: "Premium Dry Dog Food", status: "normal" };
    p.group = meta.group;
    p.status = meta.status;
});
