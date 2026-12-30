window.GRAMMAR_DATA.comprehensive = [
  {
    id: "comp-1",
    label: "Exercise 1",
    topicTag: "Hạn định từ",
    title: "Bức thư gửi Lana (Bài mẫu gốc)",
    instruction: "Đọc bức thư sau đây. Viết câu trả lời các câu hỏi KHÔNG QUÁ HAI TỪ.",
    maxWords: 2,
    passage: `Dear Lana,

Every Saturday, we usually have a small party at our house with just a few friends. There’s always a lot of talking and laughing, a bit of dancing, and even a few party games. Of course, we eat too much food - and I always feel a little ill the next day!

But things are about to change. In only some days, we’ll be moving to the USA. There’s not enough time left, and there are still too many things to do - from packing and cleaning the house to saying goodbye to everyone here.

We’ll really miss having these small parties with friends. That’s why I hope you’ll come and visit us sometime - we will have few friends in the States at first, and it would mean so much to see you there.

Love,
Anna.`,
    questions: [
      {
        id: "c1-q1",
        type: "fill",
        prompt: "Câu 1: How many friends do they have at the house every Saturday?",
        answers: ["a few", "few"],
        displayAnswer: "A few",
        explanation: "Trong thư có câu: \"...with just a few friends.\" Vì giới hạn KHÔNG QUÁ HAI TỪ, đáp án là \"A few\" (chỉ một vài người bạn — mang sắc thái đủ vui)."
      },
      {
        id: "c1-q2",
        type: "fill",
        prompt: "Câu 2: How many days do they have before moving?",
        answers: ["some days", "some"],
        displayAnswer: "Some days",
        explanation: "Trong thư có câu: \"In only some days, we’ll be moving to the USA.\" Đáp án ngắn gọn không quá 2 từ là \"Some days\"."
      },
      {
        id: "c1-q3",
        type: "fill",
        prompt: "Câu 3: How many friends will they have in the USA?",
        answers: ["few friends", "few"],
        displayAnswer: "few friends",
        explanation: "Trong thư có câu: \"we will have few friends in the States at first\". Dùng \"few\" (không có \"a\") vì mang nghĩa rất ít bạn khi mới chuyển tới."
      },
      {
        id: "c1-q4",
        type: "fill",
        prompt: "Câu 4: How much talking and laughing is there at the party?",
        answers: ["a lot", "lots"],
        displayAnswer: "a lot",
        explanation: "Trong thư có cụm \"a lot of talking and laughing\". Giới hạn không quá 2 từ → \"a lot\"."
      },
      {
        id: "c1-q5",
        type: "fill",
        prompt: "Câu 5: How many party games do they play?",
        answers: ["a few"],
        displayAnswer: "a few",
        explanation: "Trong thư có câu: \"and even a few party games.\" Vì \"party games\" là danh từ đếm được số nhiều nên đi với \"a few\"."
      },
      {
        id: "c1-q6",
        type: "fill",
        prompt: "Câu 6: How much food do they eat at the party?",
        answers: ["too much"],
        displayAnswer: "too much",
        explanation: "Trong thư có câu: \"Of course, we eat too much food\". \"food\" không đếm được nên đi với \"too much\"."
      }
    ]
  },
  {
    id: "comp-2",
    label: "Exercise 2",
    topicTag: "Danh từ 1",
    title: "Chuyến dã ngoại cuối tuần",
    instruction: "Đọc đoạn văn sau và viết câu trả lời KHÔNG QUÁ HAI TỪ (lấy từ bài đọc).",
    maxWords: 2,
    passage: `Last Saturday in March, Tom and Mary invited their family to a picnic near a tall tree. Tom carried a picnic mat and his small dog followed him everywhere. Meanwhile, Mary played songs with her school band, and everyone felt great happiness and gratitude.

Next Monday, they are flying to Japan to see Mount Everest in the distance — wait, their guide joked about traveling to many countries after Halloween and Mother's Day! Tom also wants to learn Japanese and Vietnamese before the trip, and Mary says her favorite singer will join the crew for a short show.`,
    questions: [
      {
        id: "c2-q1",
        type: "fill",
        prompt: "Câu 1: Danh từ riêng chỉ tháng trong đoạn văn là từ nào?",
        answers: ["march"],
        displayAnswer: "March",
        explanation: "\"March\" (Tháng Ba) là danh từ riêng chỉ tháng trong năm, luôn viết hoa."
      },
      {
        id: "c2-q2",
        type: "fill",
        prompt: "Câu 2: Danh từ chung chỉ đồ vật dùng để ngồi dã ngoại là cụm từ nào?",
        answers: ["picnic mat", "a picnic mat"],
        displayAnswer: "picnic mat",
        explanation: "\"picnic mat\" (thảm dã ngoại) là danh từ chung chỉ đồ vật."
      },
      {
        id: "c2-q3",
        type: "fill",
        prompt: "Câu 3: Danh từ tập hợp chỉ nhóm người có quan hệ ruột thịt trong bài là từ nào?",
        answers: ["family"],
        displayAnswer: "family",
        explanation: "\"family\" (gia đình) là danh từ tập hợp chỉ một nhóm người."
      },
      {
        id: "c2-q4",
        type: "fill",
        prompt: "Câu 4: Danh từ trừu tượng chỉ lòng biết ơn trong đoạn văn là từ nào?",
        answers: ["gratitude"],
        displayAnswer: "gratitude",
        explanation: "\"gratitude\" (lòng biết ơn) là danh từ trừu tượng chỉ cảm xúc."
      },
      {
        id: "c2-q5",
        type: "fill",
        prompt: "Câu 5: Danh từ tập hợp chỉ nhóm chơi nhạc trong đoạn văn là từ nào?",
        answers: ["band", "school band"],
        displayAnswer: "band",
        explanation: "\"band\" (ban nhạc) là danh từ tập hợp chỉ một nhóm nhạc công."
      },
      {
        id: "c2-q6",
        type: "fill",
        prompt: "Câu 6: Danh từ riêng chỉ một quốc gia được nhắc tới là từ nào?",
        answers: ["japan"],
        displayAnswer: "Japan",
        explanation: "\"Japan\" (Nhật Bản) là danh từ riêng chỉ tên địa danh / quốc gia."
      }
    ]
  },
  {
    id: "comp-3",
    label: "Exercise 3",
    topicTag: "Danh từ 2",
    title: "Chuẩn bị chuyển nhà và nấu ăn",
    instruction: "Đọc đoạn văn sau và trả lời các câu hỏi KHÔNG QUÁ HAI TỪ (lấy từ bài đọc hoặc đổi sang đúng dạng số nhiều).",
    maxWords: 2,
    passage: `Our family is moving to a new house next week. We already packed all the furniture, luggage, and kitchen equipment in big boxes. In the kitchen, there are sharp knives, two watches on the table, and a tray of clean dishes ready to move.

Outside in the garden, a group of children is playing while two men and three women help carry heavy bags. Near the forest fence, we even saw two deer this morning! Suddenly, heavy rain and bright lightning arrived, so we went inside to drink warm coffee with a bit of sugar and ice. Even though moving is tiring, good luck and happiness are waiting for us in the new home.`,
    questions: [
      {
        id: "c3-q1",
        type: "fill",
        prompt: "Câu 1: Danh từ không đếm được chỉ đồ nội thất trong nhà là từ nào?",
        answers: ["furniture"],
        displayAnswer: "furniture",
        explanation: "\"furniture\" là danh từ không đếm được chỉ tập hợp nhiều thứ giống nhau (không thêm -s)."
      },
      {
        id: "c3-q2",
        type: "fill",
        prompt: "Câu 2: Dạng số nhiều của \"knife\" xuất hiện trong bài là từ nào?",
        answers: ["knives"],
        displayAnswer: "knives",
        explanation: "Danh từ tận cùng bằng F/FE đổi thành VES → \"knife\" thành \"knives\"."
      },
      {
        id: "c3-q3",
        type: "fill",
        prompt: "Câu 3: Danh từ có dạng số ít và số nhiều giống nhau trong đoạn văn là từ nào?",
        answers: ["deer"],
        displayAnswer: "deer",
        explanation: "\"deer\" (con hươu) giữ nguyên dạng ở cả số ít và số nhiều (\"two deer\")."
      },
      {
        id: "c3-q4",
        type: "fill",
        prompt: "Câu 4: Dạng số nhiều bất quy tắc của \"child\" trong bài là từ nào?",
        answers: ["children"],
        displayAnswer: "children",
        explanation: "\"children\" là dạng số nhiều bất quy tắc của \"child\" (thuộc 9 trường hợp bất quy tắc)."
      },
      {
        id: "c3-q5",
        type: "fill",
        prompt: "Câu 5: Hai danh từ không đếm được chỉ hiện tượng tự nhiên là rain và từ nào?",
        answers: ["lightning"],
        displayAnswer: "lightning",
        explanation: "\"lightning\" (tia chớp/sét) là danh từ không đếm được chỉ hiện tượng tự nhiên."
      },
      {
        id: "c3-q6",
        type: "fill",
        prompt: "Câu 6: Dạng số nhiều bất quy tắc của \"woman\" trong đoạn văn là từ nào?",
        answers: ["women"],
        displayAnswer: "women",
        explanation: "\"woman\" → \"women\" là một trong 9 trường hợp bất quy tắc."
      }
    ]
  },
  {
    id: "comp-4",
    label: "Exercise 4",
    topicTag: "Sở hữu cách",
    title: "Một buổi sáng quanh khu phố",
    instruction: "Đọc đoạn văn và viết câu trả lời KHÔNG QUÁ HAI TỪ theo đúng cấu trúc sở hữu cách trong bài.",
    maxWords: 2,
    passage: `Yesterday morning, my father's car stopped near the corner of the street, so we walked to the butcher's to buy fresh meat. On the way, we greeted my neighbor's son who was carrying two cats' toys. The cats' fur looked so clean and soft!

At noon, everyone listened to the government's announcement on the radio and observed a minute's silence for the city's heroes. Before going home, I fixed the cover of the book I borrowed from Trang. This is my notebook, and the blue one on the table is Trang's.`,
    questions: [
      {
        id: "c4-q1",
        type: "fill",
        prompt: "Câu 1: Xe hơi màu đỏ / xe của bố được viết dạng sở hữu cách trong bài là gì?",
        answers: ["father's car"],
        displayAnswer: "father's car",
        explanation: "Danh từ chỉ người số ít dùng N1's N2 → \"father's car\"."
      },
      {
        id: "c4-q2",
        type: "fill",
        prompt: "Câu 2: Cụm từ chỉ tiệm thịt (chỗ làm nghề nghiệp) trong bài là gì?",
        answers: ["the butcher's", "butcher's"],
        displayAnswer: "the butcher's",
        explanation: "Dùng sở hữu cách để chỉ chỗ làm của một số nghề nghiệp → \"the butcher's\"."
      },
      {
        id: "c4-q3",
        type: "fill",
        prompt: "Câu 3: Bộ lông của những con mèo trong bài viết là gì?",
        answers: ["cats' fur"],
        displayAnswer: "cats' fur",
        explanation: "\"cats\" là danh từ số nhiều tận cùng bằng s nên áp dụng quy tắc N1s' N2 → \"cats' fur\"."
      },
      {
        id: "c4-q4",
        type: "fill",
        prompt: "Câu 4: Thông báo của chính phủ (tổ chức) dùng cụm từ hai từ nào?",
        answers: ["government's announcement"],
        displayAnswer: "government's announcement",
        explanation: "Danh từ chỉ tổ chức (government) dùng sở hữu cách N1's N2."
      },
      {
        id: "c4-q5",
        type: "fill",
        prompt: "Câu 5: Quyển vở của Trang được viết tắt để tránh lặp danh từ là từ nào?",
        answers: ["trang's"],
        displayAnswer: "Trang's",
        explanation: "Để tránh lặp lại từ \"notebook\", ta dùng \"Trang's\"."
      },
      {
        id: "c4-q6",
        type: "fill",
        prompt: "Câu 6: Điền giới từ đúng cho danh từ chỉ vật: \"the cover ___ the book\".",
        answers: ["of"],
        displayAnswer: "of",
        explanation: "\"book\" là danh từ chỉ vật nên không dùng 's mà dùng cấu trúc N1 of N2 → \"the cover of the book\"."
      }
    ]
  },
  {
    id: "comp-5",
    label: "Exercise 5",
    topicTag: "Tổng hợp 4 chuyên đề",
    title: "Bữa tiệc sinh nhật tháng Chín",
    instruction: "Đọc đoạn văn sau và chọn hoặc điền đáp án đúng (tối đa 2 từ cho câu tự luận).",
    maxWords: 2,
    passage: `This book on the desk is my gift for Anna's birthday in September. Look at those pens next to the window — they belong to my neighbor's son, Tom. Today, our family and Anna's school band are preparing a small party in the living room.

We bought a few potatoes, some apples, and a lot of water. There isn't any sugar left on the shelf, and we have little cream for the cake, so Tom is going to the baker's in a minute's walk. Many people are coming tonight, so the children's laughter and happiness will fill the house. Remember not to scratch the windows of the car when parking outside!`,
    questions: [
      {
        id: "c5-q1",
        type: "mcq",
        prompt: "Câu 1: Trong câu \"This book on the desk\", từ \"This\" được dùng vì sao?",
        options: [
          "Chỉ vật ở gần, danh từ số ít",
          "Chỉ vật ở xa, danh từ số ít",
          "Chỉ vật ở gần, danh từ số nhiều",
          "Chỉ vật ở xa, danh từ số nhiều"
        ],
        answer: "Chỉ vật ở gần, danh từ số ít",
        explanation: "\"book\" là danh từ số ít và ở gần người nói → dùng \"This\"."
      },
      {
        id: "c5-q2",
        type: "fill",
        prompt: "Câu 2: Trong bài có bao nhiêu kem tươi cho chiếc bánh? (viết lượng từ trong bài)",
        answers: ["little cream", "little"],
        displayAnswer: "little cream",
        explanation: "\"cream\" là danh từ không đếm được và \"little\" mang nghĩa rất ít, gần như không đủ."
      },
      {
        id: "c5-q3",
        type: "mcq",
        prompt: "Câu 3: Từ \"September\" thuộc loại danh từ nào?",
        options: ["Danh từ chung", "Danh từ riêng", "Danh từ trừu tượng", "Danh từ tập hợp"],
        answer: "Danh từ riêng",
        explanation: "Tên tháng trong năm luôn là danh từ riêng và phải viết hoa."
      },
      {
        id: "c5-q4",
        type: "mcq",
        prompt: "Câu 4: Tại sao bài viết dùng \"the windows of the car\" thay vì \"the car's windows\"?",
        options: [
          "Vì car là danh từ chỉ vật, dùng N1 of N2",
          "Vì windows là danh từ riêng",
          "Vì car là danh từ không đếm được",
          "Vì windows là danh từ tập hợp"
        ],
        answer: "Vì car là danh từ chỉ vật, dùng N1 of N2",
        explanation: "Với danh từ chỉ vật, sự vật ta không dùng sở hữu cách 's mà dùng cấu trúc N1 of N2."
      },
      {
        id: "c5-q5",
        type: "fill",
        prompt: "Câu 5: Viết lại cụm từ trong bài chỉ cửa tiệm bánh mì:",
        answers: ["the baker's", "baker's"],
        displayAnswer: "the baker's",
        explanation: "\"the baker's\" là sở hữu cách chỉ chỗ làm / cửa tiệm của người làm bánh."
      },
      {
        id: "c5-q6",
        type: "mcq",
        prompt: "Câu 6: Từ \"potatoes\" và \"children\" đều là:",
        options: [
          "Danh từ không đếm được",
          "Danh từ đếm được số nhiều",
          "Danh từ riêng",
          "Danh từ trừu tượng"
        ],
        answer: "Danh từ đếm được số nhiều",
        explanation: "\"potatoes\" (số nhiều thêm -es) và \"children\" (số nhiều bất quy tắc của child) đều là danh từ đếm được số nhiều."
      }
    ]
  },
  {
    id: "comp-6",
    label: "Exercise 6",
    topicTag: "Tổng hợp 4 chuyên đề",
    title: "Lá thư từ đội tình nguyện (Điền từ & Đọc hiểu)",
    instruction: "Hoàn thành các câu sau dựa vào đoạn thư bên trái (mỗi câu điền KHÔNG QUÁ HAI TỪ).",
    maxWords: 2,
    passage: `Hi Tùng V,

On Wednesday, our volunteer crew arrived in a quiet village in Vietnam. We brought lots of equipment and a few boxes of warm clothes for the local people. Because there is little money left in the fund, we carefully plan every meal with some rice and a little coffee for the teachers.

Look at that building across the road — it is the school's library! The children's desks were old, so we repaired the legs of the tables and cleaned the door of the room. Many students came to help us, and their joy and gratitude made us forget the rain outside. Have you seen any photos from our last trip on Halloween?

Best,
Mary`,
    questions: [
      {
        id: "c6-q1",
        type: "fill",
        prompt: "Câu 1: Đội tình nguyện mang đến một vài thùng quần áo ấm. Cụm lượng từ dùng cho \"boxes\" là:",
        answers: ["a few"],
        displayAnswer: "a few",
        explanation: "\"boxes\" là danh từ đếm được số nhiều → trong thư dùng \"a few\"."
      },
      {
        id: "c6-q2",
        type: "fill",
        prompt: "Câu 2: Danh từ không đếm được chỉ trang thiết bị trong đoạn thư là:",
        answers: ["equipment"],
        displayAnswer: "equipment",
        explanation: "\"equipment\" là danh từ không đếm được chỉ tập hợp nhiều thứ giống nhau."
      },
      {
        id: "c6-q3",
        type: "fill",
        prompt: "Câu 3: Danh từ tập hợp chỉ nhóm tình nguyện viên trong thư là:",
        answers: ["crew", "volunteer crew"],
        displayAnswer: "crew",
        explanation: "\"crew\" (đội/ê-kíp) là danh từ tập hợp."
      },
      {
        id: "c6-q4",
        type: "fill",
        prompt: "Câu 4: Từ chỉ định dùng cho \"building\" ở bên kia đường (ở xa, số ít) là:",
        answers: ["that"],
        displayAnswer: "that",
        explanation: "\"building\" là danh từ số ít ở xa (\"across the road\") → dùng \"that\"."
      },
      {
        id: "c6-q5",
        type: "fill",
        prompt: "Câu 5: Trong câu hỏi \"Have you seen ___ photos...?\", lượng từ nào được dùng?",
        answers: ["any"],
        displayAnswer: "any",
        explanation: "Trong câu hỏi, dùng \"any\" trước cả danh từ đếm được số nhiều (\"photos\") và không đếm được."
      },
      {
        id: "c6-q6",
        type: "fill",
        prompt: "Câu 6: Điền sở hữu cách đúng trong thư cho \"library\" thuộc về trường học:",
        answers: ["school's library"],
        displayAnswer: "school's library",
        explanation: "\"school\" là danh từ chỉ tổ chức nên dùng sở hữu cách N1's N2 → \"school's library\"."
      }
    ]
  }
];
