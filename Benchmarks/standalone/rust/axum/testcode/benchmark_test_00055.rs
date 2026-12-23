// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_contacts(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn convert_page(remark_part: String) -> String { remark_part.trim().to_string() }
    let data = convert_page(subject.clone());
    let _cookie = cookie::Cookie::build(("__Secure-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
