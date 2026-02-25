export interface CheckoutEntry {
  checkout: string[];
  note?: string;
  note2?: string;
}

export interface TargetData {
  target: number;
  twoDarts: CheckoutEntry[];
  threeDarts: CheckoutEntry[];
}

const data: TargetData[] = [
  {
    target: 0,
    twoDarts: [],
    threeDarts: [],
  },
  {
    target: 2,
    twoDarts: [{ checkout: ["D1"] }],
    threeDarts: [{ checkout: ["D1"] }],
  },
  {
    target: 3,
    twoDarts: [{ checkout: ["1", "D1"] }],
    threeDarts: [{ checkout: ["1", "D1"] }],
  },
  {
    target: 4,
    twoDarts: [{ checkout: ["D2"] }],
    threeDarts: [{ checkout: ["D2"] }],
  },
  {
    target: 5,
    twoDarts: [{ checkout: ["1", "D2"] }],
    threeDarts: [{ checkout: ["1", "D2"] }],
  },
  {
    target: 6,
    twoDarts: [{ checkout: ["D3"] }],
    threeDarts: [{ checkout: ["D3"] }, { checkout: ["2", "D2"] }],
  },
  {
    target: 7,
    twoDarts: [{ checkout: ["3", "D2"] }],
    threeDarts: [{ checkout: ["3", "D2"] }],
  },
  {
    target: 8,
    twoDarts: [{ checkout: ["D4"] }],
    threeDarts: [{ checkout: ["D4"] }],
  },
  {
    target: 9,
    twoDarts: [{ checkout: ["1", "D4"] }],
    threeDarts: [{ checkout: ["1", "D4"] }],
  },
  {
    target: 10,
    twoDarts: [{ checkout: ["D5"] }],
    threeDarts: [{ checkout: ["D5"] }],
  },
  {
    target: 11,
    twoDarts: [{ checkout: ["3", "D4"] }],
    threeDarts: [{ checkout: ["3", "D4"] }],
  },
  {
    target: 12,
    twoDarts: [{ checkout: ["D6"] }],
    threeDarts: [{ checkout: ["D6"] }],
  },
  {
    target: 13,
    twoDarts: [{ checkout: ["5", "D4"] }],
    threeDarts: [{ checkout: ["5", "D4"] }],
  },
  {
    target: 14,
    twoDarts: [{ checkout: ["D7"] }],
    threeDarts: [{ checkout: ["D7"] }],
  },
  {
    target: 15,
    twoDarts: [{ checkout: ["7", "D4"] }],
    threeDarts: [{ checkout: ["7", "D4"] }],
  },
  {
    target: 16,
    twoDarts: [{ checkout: ["D8"] }],
    threeDarts: [{ checkout: ["D8"] }],
  },
  {
    target: 17,
    twoDarts: [{ checkout: ["9", "D4"] }],
    threeDarts: [{ checkout: ["9", "D4"] }],
  },
  {
    target: 18,
    twoDarts: [{ checkout: ["D9"] }],
    threeDarts: [{ checkout: ["D9"] }],
  },
  {
    target: 19,
    twoDarts: [{ checkout: ["3", "D8"] }],
    threeDarts: [{ checkout: ["3", "D8"] }],
  },
  {
    target: 20,
    twoDarts: [{ checkout: ["D10"] }],
    threeDarts: [{ checkout: ["D10"] }],
  },
  {
    target: 21,
    twoDarts: [{ checkout: ["5", "D8"] }],
    threeDarts: [{ checkout: ["5", "D8"] }],
  },
  {
    target: 22,
    twoDarts: [{ checkout: ["D11"] }],
    threeDarts: [{ checkout: ["D11"] }, { checkout: ["6", "D8"] }],
  },
  {
    target: 23,
    twoDarts: [{ checkout: ["7", "D8"] }],
    threeDarts: [{ checkout: ["7", "D8"] }],
  },
  {
    target: 24,
    twoDarts: [{ checkout: ["D12"] }],
    threeDarts: [{ checkout: ["D12"] }],
  },
  {
    target: 25,
    twoDarts: [{ checkout: ["9", "D8"] }],
    threeDarts: [{ checkout: ["9", "D8"] }],
  },
  {
    target: 26,
    twoDarts: [{ checkout: ["D13"] }],
    threeDarts: [{ checkout: ["D13"] }, { checkout: ["10", "D8"] }],
  },
  {
    target: 27,
    twoDarts: [{ checkout: ["11", "D8"] }],
    threeDarts: [{ checkout: ["11", "D8"] }],
  },
  {
    target: 28,
    twoDarts: [{ checkout: ["D14"] }],
    threeDarts: [{ checkout: ["D14"] }],
  },
  {
    target: 29,
    twoDarts: [{ checkout: ["13", "D8"] }],
    threeDarts: [{ checkout: ["13", "D8"] }],
  },
  {
    target: 30,
    twoDarts: [{ checkout: ["D15"] }],
    threeDarts: [{ checkout: ["D15"] }, { checkout: ["14", "D8"] }],
  },
  {
    target: 31,
    twoDarts: [{ checkout: ["15", "D8"] }],
    threeDarts: [{ checkout: ["15", "D8"] }],
  },
  {
    target: 32,
    twoDarts: [{ checkout: ["D16"] }],
    threeDarts: [{ checkout: ["D16"] }],
  },
  {
    target: 33,
    twoDarts: [{ checkout: ["1", "D16"] }],
    threeDarts: [{ checkout: ["1", "D16"] }],
  },
  {
    target: 34,
    twoDarts: [{ checkout: ["D17"] }],
    threeDarts: [{ checkout: ["2", "D16"] }],
  },
  {
    target: 35,
    twoDarts: [{ checkout: ["3", "D16"] }],
    threeDarts: [{ checkout: ["3", "D16"] }],
  },
  {
    target: 36,
    twoDarts: [{ checkout: ["D18"] }],
    threeDarts: [{ checkout: ["D18"] }],
  },
  {
    target: 37,
    twoDarts: [{ checkout: ["5", "D16"] }],
    threeDarts: [{ checkout: ["5", "D16"] }],
  },
  {
    target: 38,
    twoDarts: [{ checkout: ["6", "D16"] }],
    threeDarts: [{ checkout: ["6", "D16"] }],
  },
  {
    target: 39,
    twoDarts: [{ checkout: ["7", "D16"] }],
    threeDarts: [{ checkout: ["7", "D16"] }],
  },
  {
    target: 40,
    twoDarts: [{ checkout: ["D20"] }],
    threeDarts: [{ checkout: ["D20"] }],
  },
  {
    target: 41,
    twoDarts: [{ checkout: ["9", "D16"] }, { checkout: ["1", "D20"] }],
    threeDarts: [{ checkout: ["9", "D16"] }, { checkout: ["1", "D20"] }],
  },
  {
    target: 42,
    twoDarts: [{ checkout: ["10", "D16"] }, { checkout: ["2", "D20"] }],
    threeDarts: [{ checkout: ["10", "D16"] }, { checkout: ["2", "D20"] }],
  },
  {
    target: 43,
    twoDarts: [{ checkout: ["3", "D20"] }, { checkout: ["11", "D16"] }],
    threeDarts: [{ checkout: ["3", "D20"] }, { checkout: ["11", "D16"] }],
  },
  {
    target: 44,
    twoDarts: [{ checkout: ["4", "D20"] }, { checkout: ["12", "D16"] }],
    threeDarts: [{ checkout: ["4", "D20"] }, { checkout: ["12", "D16"] }],
  },
  {
    target: 45,
    twoDarts: [{ checkout: ["5", "D20"] }, { checkout: ["13", "D16"] }],
    threeDarts: [{ checkout: ["5", "D20"] }, { checkout: ["13", "D16"] }],
  },
  {
    target: 46,
    twoDarts: [
      { checkout: ["14", "D16"] },
      { checkout: ["10", "D18"] },
      { checkout: ["6", "D20"] },
    ],
    threeDarts: [
      { checkout: ["14", "D16"] },
      { checkout: ["10", "D18"] },
      { checkout: ["6", "D20"] },
    ],
  },
  {
    target: 47,
    twoDarts: [{ checkout: ["7", "D20"] }, { checkout: ["15", "D16"] }],
    threeDarts: [{ checkout: ["7", "D20"] }, { checkout: ["15", "D16"] }],
  },
  {
    target: 48,
    twoDarts: [{ checkout: ["16", "D16"] }, { checkout: ["8", "D20"] }],
    threeDarts: [{ checkout: ["16", "D16"] }, { checkout: ["8", "D20"] }],
  },
  {
    target: 49,
    twoDarts: [{ checkout: ["17", "D16"] }, { checkout: ["9", "D20"] }],
    threeDarts: [{ checkout: ["17", "D16"] }, { checkout: ["9", "D20"] }],
  },
  {
    target: 50,
    twoDarts: [
      { checkout: ["18", "D16"] },
      { checkout: ["T10", "D10"] },
      { checkout: ["10", "D20"] },
    ],
    threeDarts: [
      { checkout: ["18", "D16"] },
      { checkout: ["T10", "D10"] },
      { checkout: ["10", "D20"] },
    ],
  },
  {
    target: 51,
    twoDarts: [
      { checkout: ["19", "D16"], note: "" },
      { checkout: ["15", "D18"], note: "" },
      { checkout: ["11", "D20"], note: "" },
    ],
    threeDarts: [
      { checkout: ["19", "D16"], note: "" },
      { checkout: ["15", "D18"], note: "" },
      { checkout: ["11", "D20"], note: "" },
    ],
  },
  {
    target: 52,
    twoDarts: [
      { checkout: ["20", "D16"], note: "" },
      { checkout: ["12", "D20"], note: "" },
    ],
    threeDarts: [
      { checkout: ["20", "D16"], note: "" },
      { checkout: ["12", "D20"], note: "" },
    ],
  },
  {
    target: 53,
    twoDarts: [
      { checkout: ["17", "D18"], note: "" },
      { checkout: ["13", "D20"], note: "" },
    ],
    threeDarts: [
      { checkout: ["17", "D18"], note: "" },
      { checkout: ["13", "D20"], note: "" },
    ],
  },
  {
    target: 54,
    twoDarts: [
      { checkout: ["18", "D18"], note: "" },
      { checkout: ["14", "D20"], note: "" },
    ],
    threeDarts: [
      { checkout: ["18", "D18"], note: "" },
      { checkout: ["14", "D20"], note: "" },
    ],
  },
  {
    target: 55,
    twoDarts: [{ checkout: ["15", "D20"], note: "" }],
    threeDarts: [{ checkout: ["15", "D20"], note: "" }],
  },

  {
    target: 56,
    twoDarts: [{ checkout: ["16", "D20"], note: "" }],
    threeDarts: [{ checkout: ["16", "D20"], note: "" }],
  },
  {
    target: 57,
    twoDarts: [{ checkout: ["17", "D20"], note: "" }],
    threeDarts: [{ checkout: ["17", "D20"], note: "" }],
  },
  {
    target: 58,
    twoDarts: [{ checkout: ["18", "D20"], note: "" }],
    threeDarts: [{ checkout: ["18", "D20"], note: "" }],
  },
  {
    target: 59,
    twoDarts: [{ checkout: ["19", "D20"], note: "" }],
    threeDarts: [{ checkout: ["19", "D20"], note: "" }],
  },
  {
    target: 60,
    twoDarts: [{ checkout: ["20", "D20"], note: "" }],
    threeDarts: [{ checkout: ["20", "D20"], note: "" }],
  },
  {
    target: 61,
    twoDarts: [
      {
        checkout: ["T11", "D14"],
        note: "If Single 11 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T15", "D8"],
        note: "If Single 15 is hit → Go 6 then D20",
      },
      {
        checkout: ["25", "D18"],
        note: "Any miss surrounding the 25, will leave a 2 dart finish.",
      },
    ],
  },
  {
    target: 62,
    twoDarts: [
      {
        checkout: ["T12", "D13"],
        note: "If Single 12 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T10", "D16"],
        note: "If Single 10 is hit → Go 12 then D20",
      },
    ],
  },
  {
    target: 63,
    twoDarts: [
      {
        checkout: ["T13", "D12"],
        note: "If Single 13 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T17", "D6"],
        note: "If Single 17 is hit → Go 6 then D20",
      },
    ],
  },
  {
    target: 64,
    twoDarts: [
      {
        checkout: ["T14", "D11"],
        note: "If Single 14 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T16", "D8"],
        note: "If Single 16 is hit → Go 16 then D16",
      },
    ],
  },
  {
    target: 65,
    twoDarts: [
      {
        checkout: ["T15", "D10"],
        note: "If Single 15 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["25", "D20"],
        note: "Hitting the 25 leaves 2 throws at a double, whilst missing the 25 has a very high likelihood of still leaving a 2 dart finish",
      },
      {
        checkout: ["T11", "D16"],
        note: "If Single 11 is hit → Go 14 then D20",
      },
    ],
  },
  {
    target: 66,
    twoDarts: [
      {
        checkout: ["T16", "D9"],
        note: "If Single 16 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T10", "D18"],
        note: "If Single 10 is hit → Go 16 then D20",
      },
    ],
  },
  {
    target: 67,
    twoDarts: [
      {
        checkout: ["T17", "D8"],
        note: "If Single 17 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T9", "D20"],
        note: "Any miss surrounding T9 (9, 12, 14, T12, T14) leaves a Single-Double finish.",
      },
    ],
  },
  {
    target: 68,
    twoDarts: [
      {
        checkout: ["T18", "D7"],
        note: "If Single 18 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T12", "D16"],
        note: "If Single 12 is hit → Go 16 then D20",
      },
    ],
  },
  {
    target: 69,
    twoDarts: [
      {
        checkout: ["T19", "D6"],
        note: "If Single 19 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D6"],
        note: "If Single 19 is hit → Go 10 then D20",
      },
    ],
  },
  {
    target: 70,
    twoDarts: [
      {
        checkout: ["T20", "D5"],
        note: "If Single 20 is hit → Go for Bull",
      },
    ],
    threeDarts: [
      {
        checkout: ["T18", "D8"],
        note: "If Single 18 is hit → Go 12 then D20",
      },
    ],
  },
  {
    target: 71,
    twoDarts: [
      {
        checkout: ["T13", "D16"],
        note: "",
      },
      {
        checkout: ["T17", "D10"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T13", "D16"],
        note: "If Single 13 is hit → Go 18 then D20",
      },
      {
        checkout: ["T17", "D10"],
        note: "If Single 17 is hit → Go 14 then D20",
      },
    ],
  },
  {
    target: 72,
    twoDarts: [
      {
        checkout: ["T16", "D12"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T16", "D12"],
        note: "If Single 16 is hit → Go 16 then D20",
      },
    ],
  },
  {
    target: 73,
    twoDarts: [
      {
        checkout: ["T19", "D8"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D8"],
        note: "If Single 19 is hit → Go 14 then D20",
      },
    ],
  },
  {
    target: 74,
    twoDarts: [
      {
        checkout: ["T14", "D16"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T14", "D16"],
        note: "If Single 14 is hit → Go 20 then D20",
      },
    ],
  },
  {
    target: 75,
    twoDarts: [
      {
        checkout: ["T17", "D12"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T17", "D12"],
        note: "If Single 17 is hit → Go 18 then D20",
      },
    ],
  },
  {
    target: 76,
    twoDarts: [{ checkout: ["T20", "D8"], note: "" }],
    threeDarts: [
      {
        checkout: ["T16", "D14"],
        note: "If Single 16 is hit → Go 20 then D20",
      },
    ],
  },
  {
    target: 77,
    twoDarts: [
      {
        checkout: ["T19", "D10"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D10"],
        note: "If Single 19 is hit → Go 18 then D20",
      },
    ],
  },
  {
    target: 78,
    twoDarts: [
      {
        checkout: ["T18", "D12"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T18", "D12"],
        note: "If Single 18 is hit → Go 20 then D20",
      },
    ],
  },
  {
    target: 79,
    twoDarts: [
      {
        checkout: ["T19", "D11"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D11"],
        note: "If Single 19 is hit → Go 20 then D20",
      },
    ],
  },
  {
    target: 80,
    twoDarts: [
      { checkout: ["D20", "D20"], note: "" },
      {
        checkout: ["T20", "D10"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D10"],
        note: "If Single 20 is hit → Go 20 then D20",
      },
    ],
  },
  {
    target: 81,
    twoDarts: [
      {
        checkout: ["T19", "D12"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D12"],
        note: "If Single 19 is hit → Go T12 then D13",
      },
    ],
  },
  {
    target: 82,
    twoDarts: [
      {
        checkout: ["T14", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T14", "D20"],
        note: "If Single 14 is hit → Go T18 then D7",
      },
    ],
  },
  {
    target: 83,
    twoDarts: [
      {
        checkout: ["T17", "D16"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T17", "D16"],
        note: "If Single 17 is hit → Go T16 then D9",
      },
    ],
  },
  {
    target: 84,
    twoDarts: [
      {
        checkout: ["T20", "D12"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D12"],
        note: "If Single 20 is hit → Go T14 then D11",
      },
    ],
  },
  {
    target: 85,
    twoDarts: [
      {
        checkout: ["T15", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T15", "D20"],
        note: "If Single 15 is hit → Go T20 then D5",
      },
    ],
  },
  {
    target: 86,
    twoDarts: [
      {
        checkout: ["T18", "D16"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T18", "D16"],
        note: "If Single 18 is hit → Go T18 then D7",
      },
    ],
  },
  {
    target: 87,
    twoDarts: [
      {
        checkout: ["T17", "D18"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T17", "D18"],
        note: "If Single 17 is hit → Go T20 then D5",
      },
    ],
  },
  {
    target: 88,
    twoDarts: [
      {
        checkout: ["T20", "D14"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D14"],
        note: "If Single 20 is hit → Go T18 then D7",
      },
    ],
  },
  {
    target: 89,
    twoDarts: [
      {
        checkout: ["T19", "D16"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D16"],
        note: "If Single 19 is hit → Go T20 then D5",
      },
    ],
  },
  {
    target: 90,
    twoDarts: [{ checkout: ["T18", "D18"], note: "" }],
    threeDarts: [
      {
        checkout: ["T20", "D15"],
        note: "If Single 20 is hit → Go T20 then D5",
      },
    ],
  },
  {
    target: 91,
    twoDarts: [
      {
        checkout: ["T17", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T17", "D20"],
        note: "If Single 17 is hit → Go T14 then D16",
      },
    ],
  },
  {
    target: 92,
    twoDarts: [
      {
        checkout: ["T20", "D16"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D16"],
        note: "If Single 20 is hit → Go T16 then D12",
      },
    ],
  },
  {
    target: 93,
    twoDarts: [
      {
        checkout: ["T19", "D18"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D18"],
        note: "If Single 19 is hit → Go T14 then D16",
      },
    ],
  },
  {
    target: 94,
    twoDarts: [
      {
        checkout: ["T18", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T18", "D20"],
        note: "If Single 18 is hit → Go T16 then D14",
      },
    ],
  },
  {
    target: 95,
    twoDarts: [
      {
        checkout: ["T19", "D19"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D19"],
        note: "If Single 19 is hit → Go T16 then D14 or D19,D19",
      },
    ],
  },
  {
    target: 96,
    twoDarts: [
      {
        checkout: ["T20", "D18"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D18"],
        note: "If Single 20 is hit → Go T16 then D14 or D19,D19",
      },
    ],
  },
  {
    target: 97,
    twoDarts: [
      {
        checkout: ["T19", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T19", "D20"],
        note: "If Single 19 is hit → Go T18 then D12",
      },
    ],
  },
  {
    target: 98,
    twoDarts: [
      {
        checkout: ["T20", "D19"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D19"],
        note: "If Single 20 is hit → Go T18 then D12",
      },
    ],
  },
  {
    target: 99,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "10", "D16"],
        note: "If Single 19 is hit → Go T20 then D10 or D20,D20",
      },
    ],
  },
  {
    target: 100,
    twoDarts: [
      {
        checkout: ["T20", "D20"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "D20"],
        note: "If Single 20 is hit → Go T20 then D10 or D20,D20",
      },
    ],
  },
  {
    target: 101,
    twoDarts: [{ checkout: ["T17", "Bull"], note: "" }],
    threeDarts: [
      {
        checkout: ["T20", "9", "D16"],
        note: "If Single 20 is hit → Go T19 then D12",
      },
    ],
  },
  {
    target: 102,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "10", "D16"],
        note: "If Single 20 is hit → Go T14 then D20",
      },
      {
        checkout: ["T16", "14", "D20"],
        note: "If Single 16 is hit → Go T18 then D16",
      },
    ],
  },
  {
    target: 103,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "11", "D16"],
        note: "If Single 20 is hit → Go T17 then D16",
      },
      {
        checkout: ["T17", "12", "D20"],
        note: "If Single 17 is hit → Go T18 then D16",
      },
    ],
  },
  {
    target: 104,
    twoDarts: [{ checkout: ["T18", "Bull"], note: "" }],
    threeDarts: [
      {
        checkout: ["T18", "10", "D20"],
        note: "If Single 18 is hit → Go T18 then D16",
      },
      {
        checkout: ["T16", "16", "D20"],
        note: "If Single 16 is hit → Go T20 then D14",
      },
    ],
  },
  {
    target: 105,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "5", "D20"],
        note: "If Single 20 is hit → Go T15 then D20",
      },
      {
        checkout: ["T20", "13", "D16"],
        note: "If Single 20 is hit → Go T15 then D20",
      },
      {
        checkout: ["T19", "8", "D20"],
        note: "If Single 19 is hit → Go T18 then D16",
      },
      {
        checkout: ["T19", "16", "D16"],
        note: "If Single 19 is hit → Go T18 then D16",
      },
    ],
  },
  {
    target: 106,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "6", "D20"],
        note: "If Single 20 is hit → Go T18 then D16",
      },
      {
        checkout: ["T20", "10", "D18"],
        note: "If Single 20 is hit → Go T18 then D16",
      },
    ],
  },
  {
    target: 107,
    twoDarts: [{ checkout: ["T19", "Bull"], note: "" }],
    threeDarts: [
      {
        checkout: ["T20", "15", "D16"],
        note: "If Single 20 is hit → Go T17 then D18",
      },
      {
        checkout: ["T19", "10", "D20"],
        note: "If Single 19 is hit → Go T20 then D14",
      },
    ],
  },
  {
    target: 108,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "8", "D20"],
        note: "If Single 20 is hit → Go T20 then D14",
      },
      {
        checkout: ["T20", "16", "D16"],
        note: "If Single 20 is hit → Go T20 then D14",
      },
      {
        checkout: ["T19", "19", "D16"],
        note: "If Single 19 is hit → Go T19 then D16",
      },
      {
        checkout: ["T18", "18", "D18"],
        note: "If Single 18 is hit → Go T18 then D18",
      },
    ],
  },
  {
    target: 109,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "9", "D20"],
        note: "If Single 20 is hit → Go T19 then D16",
      },
      {
        checkout: ["T19", "20", "D16"],
        note: "If Single 19 is hit → Go T18 then D18",
      },
      {
        checkout: ["T19", "12", "D20"],
        note: "If Single 19 is hit → Go T18 then D18",
      },
    ],
  },
  {
    target: 110,
    twoDarts: [
      {
        checkout: ["T20", "Bull"],
        note: "",
      },
    ],
    threeDarts: [
      {
        checkout: ["T20", "10", "D20"],
        note: "If Single 20 is hit → Go T18 then D18",
      },
      {
        checkout: ["T20", "18", "D16"],
        note: "If Single 20 is hit → Go T18 then D18",
      },
    ],
  },
  {
    target: 111,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "11", "D20"],
        note: "If Single 20 is hit → Go T17 then D20",
      },
      {
        checkout: ["T20", "19", "D16"],
        note: "If Single 20 is hit → Go T17 then D20",
      },
      {
        checkout: ["T19", "14", "D20"],
        note: "If Single 19 is hit → Go T20 then D16",
      },
    ],
  },
  {
    target: 112,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "12", "D20"],
        note: "If Single 20 is hit → Go T20 then D16",
      },
      {
        checkout: ["T20", "20", "D16"],
        note: "If Single 20 is hit → Go T20 then D16",
      },
    ],
  },
  {
    target: 113,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "16", "D20"],
        note: "If Single 19 is hit → Go T18 then D20",
      },
      {
        checkout: ["T20", "13", "D20"],
        note: "If Single 20 is hit → Go T19 then D18",
      },
    ],
  },
  {
    target: 114,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "14", "D20"],
        note: "If Single 20 is hit → Go T18 then D20",
      },
    ],
  },
  {
    target: 115,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "18", "D20"],
        note: "If Single 19 is hit → Go T20 then D18",
      },
      {
        checkout: ["T20", "15", "D20"],
        note: "If Single 20 is hit → Go T19 then D19",
      },
    ],
  },
  {
    target: 116,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "19", "D20"],
        note: "If Single 19 is hit → Go T19 then D20",
      },
      {
        checkout: ["T20", "16", "D20"],
        note: "If Single 20 is hit → Go T20 then D18",
      },
    ],
  },
  {
    target: 117,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "17", "D20"],
        note: "If Single 20 is hit → Go T19 then D20",
      },
      {
        checkout: ["T19", "20", "D20"],
        note: "If Single 19 is hit → Go T20 then D18",
      },
    ],
  },
  {
    target: 118,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "18", "D20"],
        note: "If Single 20 is hit → Go T20 then D19",
      },
    ],
  },
  {
    target: 119,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T12", "D13"],
        note: "If Single 19 is hit → Go T20 then D20",
      },
    ],
  },
  {
    target: 120,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "20", "D20"],
        note: "If Single 20 is hit → Go T20 then D20",
      },
    ],
  },
  {
    target: 121,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T11", "D14"],
        note: "If Single 20 is hit → Go T17 then Bull",
        note2: "If Single 11 is hit → Go Bull",
      },
      {
        checkout: ["T17", "T20", "D5"],
        note: "If Single 17 is hit → Go T18 then Bull",
        note2: "If Single 20 is hit → Go Bull",
      },
    ],
  },
  {
    target: 122,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T18", "T18", "D7"],
        note: "If Single a 18 is hit → Go Bull",
      },
      {
        checkout: ["Bull", "T16", "D12"],
        note: "If 25 is hit → Go T19 then D20",
      },
      {
        checkout: ["T18", "T20", "D4"],
        note: "You MUST go T18 first because going T20 first does not leave a 2 darts finish",
        note2: "If Single a 18 is hit → Go Bull",
      },
    ],
  },
  {
    target: 123,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T16", "D9"],
        note: "If Single a 19 is hit → Go T18 then Bull",
        note2: "If Single a 16 is hit → Go Bull",
      },
    ],
  },
  {
    target: 124,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T14", "D11"],
        note: "If Single a 20 is hit → Go T18 then Bull",
      },
      {
        checkout: ["T20", "D16", "D16"],
        note: "If Single a 20 is hit → Go T18 then Bull",
      },
    ],
  },
  {
    target: 125,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["Bull", "25", "Bull"],
        note: "If 25 is hit → Go T20 then D20",
      },
      {
        checkout: ["T18", "T13", "D16"],
        note: "If Single 18 is hit → Go T19 then Bull",
      },
      {
        checkout: ["T15", "D20", "D20"],
        note: "If Single 15 is hit → Go T20 then Bull",
      },
    ],
  },
  {
    target: 126,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T19", "D6"],
        note: "If Single 19 is hit → Go T19 then Bull",
      },
    ],
  },
  {
    target: 127,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T17", "D8"],
        note: "If Single 20 is hit → Go T19 then Bull",
        note2: "If Single 17 is hit → Go Bull",
      },
    ],
  },
  {
    target: 128,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T18", "T14", "D16"],
        note: "If Single 18 is hit → Go T20 then Bull",
      },
      {
        checkout: ["T18", "T18", "D10"],
        note: "If Single 18 is hit → Go T20 then Bull",
      },
    ],
  },
  {
    target: 129,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T16", "D12"],
        note: "If Single 19 is hit → Go T20 then Bull",
      },
      {
        checkout: ["T19", "T12", "D18"],
        note: "If Single 19 is hit → Go T20 then Bull",
      },
    ],
  },
  {
    target: 130,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D5"],
        note: "If Single 20 is hit → Go T20 then Bull",
      },
    ],
  },
  {
    target: 131,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T14", "D16"],
        note: "T19 is the safer choice for the first dart because a miss into T7 leaves you 110",
      },
      {
        checkout: ["T20", "T13", "D16"],
        note: "",
      },
      {
        checkout: ["T17", "D20", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 132,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["Bull", "Bull", "D16"],
        note: "If 25 is hit → Go T19 then Bull",
      },
      {
        checkout: ["T20", "T16", "D12"],
        note: "",
      },
    ],
  },
  {
    target: 133,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D8"],
        note: "",
      },
    ],
  },
  {
    target: 134,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T14", "D16"],
        note: "",
      },
      {
        checkout: ["T17", "T17", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 135,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["Bull", "T15", "D20"],
        note: "If 25 is hit → Go T20 then Bull",
      },
    ],
  },
  {
    target: 136,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T16", "D14"],
        note: "",
      },
      {
        checkout: ["T20", "T20", "D8"],
        note: "",
      },
    ],
  },
  {
    target: 137,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D10"],
        note: "",
      },
      {
        checkout: ["T20", "T15", "D16"],
        note: "",
      },
      {
        checkout: ["T19", "T16", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 138,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T18", "D12"],
        note: "",
      },
      {
        checkout: ["T19", "T19", "D12"],
        note: "",
      },
    ],
  },
  {
    target: 139,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T19", "T14", "D20"],
        note: "",
      },
      {
        checkout: ["T20", "T13", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 140,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D10"],
        note: "",
      },
      {
        checkout: ["T20", "D20", "D20"],
        note: "",
      },
      {
        checkout: ["T20", "T16", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 141,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D12"],
        note: "",
      },
      {
        checkout: ["T20", "T15", "D18"],
        note: "",
      },
    ],
  },
  {
    target: 142,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T14", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 143,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T17", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 144,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D12"],
        note: "",
      },
    ],
  },
  {
    target: 145,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T15", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 146,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T18", "D16"],
        note: "",
      },
      {
        checkout: ["T19", "T19", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 147,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T17", "D18"],
        note: "",
      },
    ],
  },
  {
    target: 148,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D14"],
        note: "",
      },
      {
        checkout: ["T20", "T16", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 149,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 150,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T18", "D18"],
        note: "",
      },
      {
        checkout: ["T19", "T19", "D18"],
        note: "",
      },
    ],
  },
  {
    target: 151,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T17", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 152,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D16"],
        note: "",
      },
    ],
  },
  {
    target: 153,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D18"],
        note: "",
      },
    ],
  },
  {
    target: 154,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T18", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 155,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D19"],
        note: "",
      },
    ],
  },
  {
    target: 156,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D18"],
        note: "",
      },
    ],
  },
  {
    target: 157,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 158,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D19"],
        note: "",
      },
    ],
  },
  {
    target: 160,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T20", "D20"],
        note: "",
      },
    ],
  },
  {
    target: 161,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T17", "Bull"],
        note: "",
      },
    ],
  },
  {
    target: 164,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T18", "Bull"],
        note: "",
      },
    ],
  },
  {
    target: 167,
    twoDarts: [],
    threeDarts: [
      {
        checkout: ["T20", "T19", "Bull"],
        note: "",
      },
    ],
  },
  {
    target: 170,
    twoDarts: [],
    threeDarts: [{ checkout: ["T20", "T20", "Bull"] }],
  },
];

export default data;
