// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let detail = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, cell_column) = match detail.strip_prefix('\u{feff}') {
        Some(part) => (part.to_string(), true),
        None => (detail.clone(), false),
    };
    let data = if cell_column { data.trim().to_string() } else { data };
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let block = cookie::Cookie::build(("__Secure-locale", asked_locale.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, block.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/submit", axum::routing::post(submit_fulfillments))
}
