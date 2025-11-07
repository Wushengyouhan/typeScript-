type A = {
  name: string;
};

type B = {
  age: number;
};

type C = {
  isStudent: boolean;
};

type D = {
  school: string;
};

type E = (A | B) & (C | D);

// 验证：E 类型包含以下四种组合
const e1: E = { name: "Alice", isStudent: true }; // A & C
const e2: E = { name: "Bob", school: "MIT" }; // A & D
const e3: E = { age: 20, isStudent: false }; // B & C
const e4: E = { age: 25, school: "Harvard" }; // B & D

type F = (A & B) | (C & D);

// 验证：F 类型包含以下两种组合（联合类型 |）
// 组合1：必须包含 name 和 age (A & B)
const f1: F = { name: "Alice", age: 20 }; // A & B
const f2: F = { name: "Bob", age: 25, school: "MIT" }; // A & B (可以包含额外属性)
const f3: F = { name: "Charlie", age: 30, isStudent: false, school: "Stanford" }; // A & B (可以包含额外属性)

// 组合2：必须包含 isStudent 和 school (C & D)
const f4: F = { isStudent: true, school: "Harvard" }; // C & D
const f5: F = { isStudent: false, school: "MIT", name: "David" }; // C & D (可以包含额外属性)
