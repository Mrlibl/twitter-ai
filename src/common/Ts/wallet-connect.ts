import { ref, watch } from "vue";
import {
  createAppKit,
  useAppKit,
  useAppKitEvents,
  useAppKitAccount,
  useAppKitNetwork,
} from "@reown/appkit/vue";
import { bsc } from "@reown/appkit/networks";
import { loginAPI } from "@/common/Api/index";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { CreateConnectorFn } from "wagmi";
import { coinbaseWallet, injected } from "wagmi/connectors";
import { signMessage } from "@wagmi/core";
import Eventbus from "@/common/Ts/Eventbus";
import { walletConnect } from "wagmi/connectors";

const projectId = "3b751da4e877783d62380a84c4108ab2";

const metadata = {
  name: "AlterEgo",
  description: "AlterEgo",
  url: "https://app.alteredego.io/app",
  icons: ["https://app.alteredego.io/logo-new.png"],
};

const connectors: CreateConnectorFn[] = [];
connectors.push(injected({ shimDisconnect: true }));
connectors.push(
  coinbaseWallet({
    appName: metadata.name,
    appLogoUrl: metadata.icons[0],
  }),
);
const networks = [bsc];

const wagmiAdapter = new WagmiAdapter({
  connectors,
  projectId,
  networks,
});
const config = wagmiAdapter.wagmiConfig;

// 创建 Web3Modal 实例
const modal = createAppKit({
  adapters: [wagmiAdapter],
  networks: [bsc],
  metadata,
  projectId,
  showWallets: true,
  features: {
    analytics: true,
  },
});

const { open, close } = useAppKit();
const accountData = useAppKitAccount();
const events = useAppKitEvents();
const networkData = useAppKitNetwork();

const walletAddress = ref("");
const platform = ref("");
const signature = ref("");
const isSigning = ref(false);
// networkData.value.switchNetwork(bsc)
console.log("当前网络的chainid", networkData.value.chainId);

export const connectWallet = async () => {
  open();
};

watch(
  events,
  async (newValue, oldValue) => {
    if (accountData.value.address) {
      walletAddress.value = accountData.value.address;
    }
    if (newValue.data.properties.platform) {
      platform.value = newValue.data.properties.platform;
    }
    if (newValue.data.event === "CONNECT_SUCCESS") {
      if (walletAddress.value) {
        await getWebTokenF();
      }

    } else if (newValue.data.event === "MODAL_CLOSE") {
      if (newValue.data.properties.connected && platform.value === "mobile") {
        if (!localStorage.getItem("userName")) {
          if (walletAddress.value) {
            await getWebTokenF();
          }
        }
      }
    } else if (newValue.data.event === "SELECT_WALLET") {
      isSigning.value = false;
    }else if (newValue.data.event === "DISCONNECT_SUCCESS") {
      walletAddress.value = "";
    }
  },
  { deep: true }
);

const getWebTokenF = async () => {
  console.log("执行getWebTokenF", 111);
  if (isSigning.value) return;
  isSigning.value = true;
  console.log("walletAddress为", walletAddress.value);
  let res = await loginAPI.getWebToken({
    wallet: walletAddress.value,
  });
  console.log("执行完成getWebTokenF", res);
  const singStr =
    "verifywallet" + "wallet:" + walletAddress.value + "token:" + res;
  localStorage.setItem("walletAddress", walletAddress.value);
  const signStr = singStr.toLocaleLowerCase();
  await signMessageF(signStr);
};

// 签名
const signMessageF = async (signer: string) => {
  // let flag = navigator.userAgent.match(
  //   /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
  // );
  // if(flag) {
  //     //如果flag不为空，说明可以匹配到，是手机端
  //     ElMessage.success("Please return to the app to sign")
  // }
  console.log("开始签名", signer);
  signature.value = await signMessage(config, {
    message: signer,
  });
  isSigning.value = false;
  const inviteCode = localStorage.getItem("invite_code");
  console.log("签名完成登陆钱包", 11);
  let loginRes = await loginAPI.loginWallet({
    wallet: walletAddress.value,
    signature: signature.value,
    platform: 2,
    check: 1,
    invite_code: inviteCode,
  });
  await userLogin(loginRes);
};

const userLogin = async (res: any) => {
  localStorage.setItem("userInfo", JSON.stringify(res.data));
  let r = await loginAPI.getUserInfo({
    member_id: res.data.id
  });
  if (r.code === 200) {
    localStorage.setItem("userData", JSON.stringify(res.data));
    localStorage.setItem("userName", r.data.wallet);
    localStorage.setItem("userNameAll", r.data.wallet);
    Eventbus.emit("userName", r.data.wallet);
    Eventbus.emit("loginSuccess");
  }
  close();
  signature.value = "";
};