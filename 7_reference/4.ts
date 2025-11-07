interface UserBasicInfo {
  name: string;
}
interface UserJobInfo {
  age: number;
}
interface UserFamilyInfo {}

type UserInfo = UserBasicInfo & UserJobInfo & UserFamilyInfo;

let user: UserInfo = {
  name: "aa",
  age: 12,
};
