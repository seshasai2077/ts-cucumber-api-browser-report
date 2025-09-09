import axios from "axios";

export class ApiService {
  static async sendRequest(data: any) {
    if (data.type === "oauth") {
      return axios.post(
        "https://dm-uk.informaticacloud.com/authz-service/oauth/token",
        new URLSearchParams({
          client_id: data.client_id,
          client_secret: data.client_secret,
          grant_type: "client_credentials",
        }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
    }

    if (data.type === "search") {
      return axios.post(
        "https://uk1-gw.dm-uk.informaticacloud.com/admiral.dev/search/v1/source-search/12345",
        {
          sourceKey: data.sourceKey,
          sourceSystem: data.sourceSystem,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "authorization": `Bearer ${data.token}`,
            "x_adm_correlation_id": "12345",
          },
        }
      );
    }

    throw new Error("Unknown request type");
  }
}
