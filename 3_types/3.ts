// 基本类型
const userName: string = "linbudu";
const userAge: number = 18;
const userMarried: boolean = false;

// 数组
const userNames1: string[] = [];
const userNames2: Array<string> = [];

// 对象类型
interface User {
  userName: string;
  userAge: number;
  userMarried: boolean;
}

const user: User = {
  userName: "test",
  userAge: 20,
  userMarried: false,
};

// 接口复用
interface JobModal {
  //...
}

interface Job {
  currentModel: JobModal;
}

interface User2 {
  userJob: Job;
}

// 对象数组
const userList: User[] = [
  {
    userName: "test",
    userAge: 20,
    userMarried: false,
  },
  {
    userName: "test",
    userAge: 20,
    userMarried: false,
  },
  {
    userName: "test",
    userAge: 20,
    userMarried: false,
  },
];

// 类型 "{ userName: string; userAge: number; }" 中缺少属性 "userMarried"
const user1: User = {
  userName: "test",
  userAge: 20,
};

const user2: User = {
  userName: "test",
  userAge: 20,
  userMarried: false,
  // 对象字面量只能指定已知属性，并且“userJob”不在类型“User”中。
  userJob: "fe",
};

// 可选属性
interface User3 {
  userName: string;
  userAge: number;
  userMarried: boolean;
  userJob?: string;
}

// 对象来存放常量
const userLevelCode = {
  Visitor: 10001,
  NonVIPUser: 10002,
  VIPUser: 10003,
  Admin: 10010,
  // ...
};

fetchUserInfo({
  // ...
  // 后续维护者：这到底是个啥？？
  userCode: 10001,
});

fetchUserInfo2({
  // ...
  // 后续维护者：哦，这里要给访客用户啊
  userCode: userLevelCode.Visitor,
});

// 枚举(首字母大写)
enum UserLevelCode {
  Visitor = 10001,
  NonVIPUser = 10002,
  VIPUser = 10003,
  Admin = 10010,
  // ...
}

// 枚举支持多种类型

function generate() {
  return Math.random() * 10000;
}

enum UserLevelCode2 {
  Visitor = 10001,
  NonVIPUser = 10002,
  VIPUser,
  Admin,
  Mixed = "Mixed",
  Random = generate(),
  // ...
}

// set和map
const set = new Set<number>();

set.add(1);
set.add("2"); // X 类型“string”的参数不能赋给类型“number”的参数。

const map = new Map<number, string>();

map.set(1, "1");
map.set("2", "2"); // X 类型“string”的参数不能赋给类型“number”的参数。
