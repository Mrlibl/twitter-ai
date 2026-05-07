import axios, { AxiosResponse } from "axios";
import iconError from "@/components/error-icon.vue";
import i18n from "@/i18n";
import Eventbus from "@/common/Ts/Eventbus";
import router from "@/router";
const { t } = i18n.global;

const testHost = "https://twaiapi.alteredego.io/index.php/api/v1/";

async function request<T>(url: string, method: string, params: any) {
  const query = {
    url,
    method,
    params: undefined,
    data: undefined,
    timeout: 100000,
  };
  // if (params?.headers) {
  //   query.headers = params.headers;
  //   console.log(query.headers,'query.headers')
  //   // query.headers["Authorization"] = "bearer 1231234";
  //   delete params.headers;
  // }
  if (method === "GET") {
    query.params = {
      ...params,
      // ...globalParams,
    };
  }
  query.url = `${testHost}${query.url}`;
  if (method === "POST") {
    query.data = params?.data || {
      ...params,
      // ...globalParams,
    };
  }
  try {
    const res: AxiosResponse<T> = await axios(query);
    if (res.headers["authorization"]) {
      let obj = JSON.parse(localStorage.getItem("userInfo") || "{}");
      obj.token = res.headers["authorization"];
      localStorage.setItem("userInfo", JSON.stringify(obj));
    }
    if (res.data.code == 401) {
      ElMessage({
        customClass: "custom-error-message",
        message: t("error.error_401"),
        icon: iconError,
        type: "error",
        showClose: true,
        grouping: true,
      });
        router.push("/");
        setTimeout(() => {
          localStorage.clear();
          window.location.reload();
        }, 1000);
      // if (!window.Telegram) {
      //   router.push("/");
      //   setTimeout(() => {
      //     localStorage.clear();
      //     Eventbus.emit("claerHot");
      //     window.location.reload();
      //   }, 1000);
      // }
      return false;
    } else {
      return res.data as T;
    }
  } catch (error) {
    if (error?.response?.status == 401 || (error?.response?.status == 400 && error?.response?.data?.code == 401)) {
      ElMessage({
        customClass: "custom-error-message",
        message: t("error.error_401"),
        icon: iconError,
        type: "error",
        showClose: true,
        grouping: true,
      });
    }
    if (error?.response?.status == 405) {
      Eventbus.emit("AwsWafCaptcha");
    }
    return false;
  }
}

export function get<T>(url: string) {
  return function (params?: any) {
    return request<T>(url, "GET", params);
  };
}

export function post<T>(url: string) {
  return function (params?: any) {
    return request<T>(url, "POST", params);
  };
}
