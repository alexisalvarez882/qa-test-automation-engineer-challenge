import { APIRequestContext, APIResponse } from "@playwright/test";

// ── Client ───────────────────────────────────────────────────────────────────
export class LoginClient {
  private readonly BASE = "/api";

  constructor(private readonly request: APIRequestContext) {}

  /** GET User Details*/
  getUserDetails(email:string): Promise<APIResponse> {
    if(email === undefined) throw new Error("Email is undefined")
    return this.request.get(`${this.BASE}/getUserDetailByEmail`,{
      params: {
        email,
      }
    });
  }

  /** POST Login */
  login(email:string, password:string): Promise<APIResponse> {
    if(email === undefined || password === undefined) throw new Error("Email or Password is undefined")
    return this.request.post(`${this.BASE}/verifyLogin`,{
      form: {
        email,
        password
      }
    });
  }
}
