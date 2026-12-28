// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_tenants(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let slot_batch = cookie::Cookie::build(("__Secure-timezone", entry.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let heading = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: heading.clone() };
    let _cookie = cookie::Cookie::build(("session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, slot_batch.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
