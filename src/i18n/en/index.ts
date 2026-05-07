import LOGIN from "./login";
import HOME from "./home";
import GUIDE from "./guide";
import ASSISTANT from "./assistant";
import RECHARGE from "./recharge";
import INVITE from "./invite";


export default {
  ...HOME,
  ...LOGIN,
  ...GUIDE,
  ...ASSISTANT,
  ...RECHARGE,
  ...INVITE,
};
