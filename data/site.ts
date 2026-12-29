// All the words, prices and contact details. Everything here is sample content.
export const site = {
  name: "Kesari Grove",
  title: "Alphonso mangoes, picked the week you order",
  intro:
    "We cut each fruit by hand when it is mature but still firm, pack it in hay, and send it to ripen on your kitchen counter.",
  description: "Alphonso mangoes by the box, sent straight from the orchard.",
  email: "orders@example.com",
  phone: "+91 555 010 0178",
};

export const boxes = [
  { id: "small", name: "1 dozen", note: "For a household of two", price: 1100 },
  { id: "family", name: "2 dozen", note: "A week of breakfasts", price: 2000 },
  { id: "crate", name: "5 dozen", note: "Wooden crate, good for sharing", price: 4600 },
];

// Months are counted from November = 0. "to" is the month it ends before.
export const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
export const season = [
  { name: "Trees in flower", from: 0, to: 3 },
  { name: "Fruit filling out", from: 2, to: 5.5 },
  { name: "Picking and sending", from: 4.5, to: 7.3, main: true },
];

export const ripening = [
  { day: "Day 1", name: "Unpack", text: "Lay the fruit in one layer on hay or newspaper, away from sun.", colour: "#7fa63a" },
  { day: "Days 2 to 4", name: "Turn", text: "Turn each mango once a day. The skin starts to go yellow.", colour: "#d9b62c" },
  { day: "Days 5 to 7", name: "Smell", text: "Ready when the scent is strong and the fruit gives slightly.", colour: "#ffb01f" },
  { day: "Once ripe", name: "Chill", text: "Move ripe fruit to the fridge and eat it within about three days.", colour: "#f58a1c" },
];

export const questions = [
  { q: "Why does my box arrive green?", a: "Mangoes ripen after picking. Firm fruit travels without bruising, then ripens at home in about a week." },
  { q: "Do you use carbide?", a: "No. The fruit ripens in hay at its own pace. Calcium carbide is banned for ripening fruit in India." },
  { q: "What if some are damaged?", a: "Send a photo within two days of delivery and we replace or refund those fruit." },
  { q: "Can I order before the season?", a: "Yes. We confirm your week when picking starts and take payment then." },
];
