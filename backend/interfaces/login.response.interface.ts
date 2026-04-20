export interface LoginResponse {
    id: number;
    name: string;
    email: string;
    title: string;
    birth_day: string;
    birth_month: string;
    birth_year: string;
    first_name: string;
    last_name: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipCode: string;
}

export type NewLoginResponse = LoginResponse;

export interface ApiResponse {
    responseCode: number;
    message: string;
}

export interface GetUserDetailsResponse extends ApiResponse {
    user: LoginResponse;
}