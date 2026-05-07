import { post, get } from "./request";

export const homeAPI = {
  // 模版查询接口
  getTemplateData: post("getTemplateData"),
  // 添加任务
  createAiTask: post("createAiTask"),
  // 修改任务
  updateTaskParams: post("updateTaskParams"),
  // 添加模仿模版
  createTemplateInfo: post("createTemplateInfo"),
  // 我的任务列表
  getMyTaskList: post("getMyTaskList"),
  // 修改开关
  updateSwitch: post("updateSwitch"),
  // 删除任务
  getMyTaskdel: post("getMyTaskdel"),
  // 充值
  createOrder: post("createOrder"),
  // 充值计划
  getPlans: post("getPlans"),
  // 充值天数
  rechargeDays: post("rechargeDays"),
  // 热点列表
  getHotList: post("getHotList"),
  // 模仿模版列表接口
  getUserTemplateList: post("getUserTemplateList"),
  // 修改模版
  saveUserTemplate: post("saveUserTemplate"),
  // 任务列表
  getTaskList: post("getTaskList"),
  // 提交任务
  submitTask: post("submitTask"),
  // 检查任务
  completeTask: post("completeTask"),
  // 邀请列表
  getInvitationRecords: post("getInvitationRecords"),
  // 推特授权
  getusertoken: post("getusertoken"),
  // 获取推特提醒-回复
  getUserMentionse: post("getUserMentionse"),
  // 获取推特时间线-留言
  getUserHomeTimeline: post("getUserHomeTimeline"),
  // 生成文章
  createUserTwitterArticle: post("createUserTwitterArticle"),
  // 推荐账号
  getUserTwitterAccount: post("getUserTwitterAccount"),
};
export const loginAPI = {
  getCode: post("send_r_email"),
  getEmailLogin: post("email_login"),
  getUserInfo: post("getUserInfo"),
  getWebToken: post("getWebToken"),
  loginWallet: post("wallet_login"),
  // getGoogleLogin: post("google_login"),
};
