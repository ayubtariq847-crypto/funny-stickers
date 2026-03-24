import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type PriceCents = Nat;

  type Category = {
    #animals;
    #food;
    #memes;
    #emojis;
    #popCulture;
    #gaming;
    #sports;
    #travel;
    #holidays;
    #random;
  };

  module Category {
    public func toText(category : Category) : Text {
      switch (category) {
        case (#animals) { "Animals" };
        case (#food) { "Food" };
        case (#memes) { "Memes" };
        case (#emojis) { "Emojis" };
        case (#popCulture) { "Pop Culture" };
        case (#gaming) { "Gaming" };
        case (#sports) { "Sports" };
        case (#travel) { "Travel" };
        case (#holidays) { "Holidays" };
        case (#random) { "Random" };
      };
    };
  };

  type Sticker = {
    id : Nat;
    name : Text;
    category : Category;
    price : PriceCents;
    emoji : Text;
    description : Text;
    rating : Nat;
    reviewCount : Nat;
    tags : [Text];
  };

  module Sticker {
    public func compare(sticker1 : Sticker, sticker2 : Sticker) : Order.Order {
      Text.compare(sticker1.name, sticker2.name);
    };

    public func containsSearchTerm(sticker : Sticker, searchTerm : Text) : Bool {
      let lowerSearchTerm = searchTerm.toLower();
      let lowerName = sticker.name.toLower();
      let lowerTags = sticker.tags.map(func(t) { t.toLower() });
      lowerName.contains(#text lowerSearchTerm) or lowerTags.any(func(tag) { tag.contains(#text lowerSearchTerm) });
    };
  };

  module SearchTerm {
    public func toText(searchTerm : Text) : Text {
      searchTerm.toLower();
    };
    public func compare(term1 : Text, term2 : Text) : Order.Order {
      Text.compare(term1, term2);
    };

    public func isEmpty(searchTerm : Text) : Bool {
      Text.equal(searchTerm.trim(#char ' '), "");
    };
  };

  type PurchaseId = Nat;
  type UserEmail = Text;

  let stickers : [Sticker] = [
    {
      id = 1;
      name = "Dancing Llama";
      category = #animals;
      price = 199;
      emoji = "🦙";
      description = "This llama knows how to boogie!";
      rating = 5;
      reviewCount = 132;
      tags = ["funny", "animals", "llama"];
    },
    {
      id = 2;
      name = "Pizza Party";
      category = #food;
      price = 150;
      emoji = "🍕";
      description = "It's not delivery, it's a sticker.";
      rating = 4;
      reviewCount = 89;
      tags = ["food", "pizza", "party"];
    },
    {
      id = 3;
      name = "Sad Potato";
      category = #memes;
      price = 99;
      emoji = "🥔";
      description = "Just a lonely potato looking for friends.";
      rating = 3;
      reviewCount = 45;
      tags = ["memes", "potato", "sad"];
    },
    {
      id = 4;
      name = "Money Eyes";
      category = #emojis;
      price = 250;
      emoji = "🤑";
      description = "Cha-ching! Make it rain stickers.";
      rating = 5;
      reviewCount = 200;
      tags = ["emojis", "money", "funny"];
    },
    {
      id = 5;
      name = "Retro Gamer";
      category = #gaming;
      price = 299;
      emoji = "🎮";
      description = "For all the pixel pushers out there.";
      rating = 4;
      reviewCount = 78;
      tags = ["gaming", "retro", "funny"];
    },
    {
      id = 6;
      name = "Angry Banana";
      category = #food;
      price = 120;
      emoji = "🍌";
      description = "Why so mad, banana?";
      rating = 3;
      reviewCount = 56;
      tags = ["food", "banana", "angry"];
    },
    {
      id = 7;
      name = "Cool Cat";
      category = #animals;
      price = 180;
      emoji = "😺";
      description = "Too cool for school, just like this cat.";
      rating = 5;
      reviewCount = 112;
      tags = ["animals", "cat", "cool"];
    },
    {
      id = 8;
      name = "Brain Freeze";
      category = #memes;
      price = 75;
      emoji = "🧊";
      description = "When your ice cream hits too hard.";
      rating = 2;
      reviewCount = 33;
      tags = ["memes", "brain", "freeze"];
    },
    {
      id = 9;
      name = "Wizard Bear";
      category = #random;
      price = 210;
      emoji = "🐻‍❄️";
      description = "This bear casts powerful spells (mostly to find honey).";
      rating = 4;
      reviewCount = 66;
      tags = ["random", "bear", "wizard"];
    },
    {
      id = 10;
      name = "Silly Spaceship";
      category = #popCulture;
      price = 275;
      emoji = "🛸";
      description = "Take me to your leader... or pizza.";
      rating = 4;
      reviewCount = 91;
      tags = ["pop culture", "spaceship", "silly"];
    },
    {
      id = 11;
      name = "Taco Tuesday";
      category = #food;
      price = 130;
      emoji = "🌮";
      description = "Every day should be Taco Tuesday.";
      rating = 5;
      reviewCount = 100;
      tags = ["food", "taco", "funny"];
    },
    {
      id = 12;
      name = "Epic Fail Whale";
      category = #memes;
      price = 110;
      emoji = "🐳";
      description = "When things go swimmingly wrong.";
      rating = 3;
      reviewCount = 48;
      tags = ["memes", "fail", "whale"];
    },
    {
      id = 13;
      name = "Robot Dance";
      category = #random;
      price = 160;
      emoji = "🤖";
      description = "Does the robot dance like no one's watching.";
      rating = 4;
      reviewCount = 73;
      tags = ["random", "robot", "dance"];
    },
    {
      id = 14;
      name = "Super Avocado";
      category = #food;
      price = 220;
      emoji = "🥑";
      description = "Healthy and heroic!";
      rating = 5;
      reviewCount = 87;
      tags = ["food", "avocado", "super"];
    },
    {
      id = 15;
      name = "Sneaky Ninja Sloth";
      category = #animals;
      price = 270;
      emoji = "🦥";
      description = "Slow but sneaky, don't underestimate this one.";
      rating = 4;
      reviewCount = 54;
      tags = ["animals", "sloth", "ninja"];
    },
    {
      id = 16;
      name = "Surprised Pikachu";
      category = #popCulture;
      price = 310;
      emoji = "😲";
      description = "You didn't see that coming, did you?";
      rating = 5;
      reviewCount = 140;
      tags = ["pop culture", "pikachu", "surprised"];
    },
    {
      id = 17;
      name = "Donut Worry";
      category = #food;
      price = 115;
      emoji = "🍩";
      description = "Be happy with this sprinkle of joy.";
      rating = 3;
      reviewCount = 29;
      tags = ["food", "donut", "funny"];
    },
    {
      id = 18;
      name = "Majestic Unicorn";
      category = #random;
      price = 340;
      emoji = "🦄";
      description = "Magic and rainbows, all in one sticker.";
      rating = 5;
      reviewCount = 120;
      tags = ["random", "unicorn", "majestic"];
    },
    {
      id = 19;
      name = "Spooky Ghost";
      category = #holidays;
      price = 145;
      emoji = "👻";
      description = "Boo! Not that scary, but still cute.";
      rating = 4;
      reviewCount = 62;
      tags = ["holidays", "ghost", "spooky"];
    },
    {
      id = 20;
      name = "Football Fanatic";
      category = #sports;
      price = 200;
      emoji = "🏈";
      description = "For the love of the game (and stickers).";
      rating = 5;
      reviewCount = 83;
      tags = ["sports", "football", "fanatic"];
    },
    {
      id = 21;
      name = "Yoga Panda";
      category = #animals;
      price = 180;
      emoji = "🐼";
      description = "Finding your inner peace, one sticker at a time.";
      rating = 4;
      reviewCount = 39;
      tags = ["animals", "panda", "yoga"];
    },
    {
      id = 22;
      name = "Travel Bug";
      category = #travel;
      price = 225;
      emoji = "🦋";
      description = "Ready to explore the world (and your laptop).";
      rating = 4;
      reviewCount = 58;
      tags = ["travel", "bug", "explore"];
    },
    {
      id = 23;
      name = "Turkey Time";
      category = #holidays;
      price = 155;
      emoji = "🦃";
      description = "Gobble gobble, it's Thanksgiving all year!";
      rating = 5;
      reviewCount = 94;
      tags = ["holidays", "turkey", "funny"];
    },
    {
      id = 24;
      name = "Lazy Sunday Sloth";
      category = #animals;
      price = 230;
      emoji = "🦥";
      description = "Perfect for those lazy days (or weeks).";
      rating = 5;
      reviewCount = 18;
      tags = ["animals", "sloth", "lazy"];
    },
    {
      id = 25;
      name = "Game Over Pancake";
      category = #food;
      price = 175;
      emoji = "🥞";
      description = "When life flips you like a pancake.";
      rating = 4;
      reviewCount = 51;
      tags = ["food", "pancake", "game over"];
    },
    {
      id = 26;
      name = "Holiday Penguin";
      category = #holidays;
      price = 210;
      emoji = "🐧";
      description = "Waddling into the holiday spirit!";
      rating = 5;
      reviewCount = 102;
      tags = ["holidays", "penguin", "funny"];
    },
    {
      id = 27;
      name = "Virtual Hug";
      category = #emojis;
      price = 95;
      emoji = "🤗";
      description = "Sending love, one sticker at a time.";
      rating = 4;
      reviewCount = 31;
      tags = ["emojis", "hug", "virtual"];
    },
    {
      id = 28;
      name = "Sushi Express";
      category = #food;
      price = 140;
      emoji = "🍣";
      description = "Fast, fresh, and fun!";
      rating = 4;
      reviewCount = 47;
      tags = ["food", "sushi", "express"];
    },
    {
      id = 29;
      name = "Gaming Rage Quit";
      category = #gaming;
      price = 98;
      emoji = "😡";
      description = "For those moments when you just can't anymore.";
      rating = 3;
      reviewCount = 22;
      tags = ["gaming", "rage quit", "funny"];
    },
    {
      id = 30;
      name = "Namaste Narwhal";
      category = #animals;
      price = 240;
      emoji = "🦄";
      description = "Peace, love, and narwhal power. The magical combo.";
      rating = 5;
      reviewCount = 63;
      tags = ["animals", "narwhal", "namaste"];
    },
  ];

  public query ({ caller }) func getAllStickers() : async [Sticker] {
    stickers.sort();
  };

  public query ({ caller }) func getStickersByCategory(category : Category) : async [Sticker] {
    stickers.filter(func(sticker) { sticker.category == category }).sort();
  };

  public query ({ caller }) func searchStickers(searchTerm : Text) : async [Sticker] {
    if (SearchTerm.isEmpty(searchTerm)) { Runtime.trap("Search term cannot be empty") };
    stickers.filter(func(sticker) { Sticker.containsSearchTerm(sticker, searchTerm) }).sort();
  };

  public query ({ caller }) func getCategories() : async [Text] {
    let allCategories = [
      #animals,
      #food,
      #memes,
      #emojis,
      #popCulture,
      #gaming,
      #sports,
      #travel,
      #holidays,
      #random,
    ];
    allCategories.map(func(cat) { Category.toText(cat) });
  };
};
