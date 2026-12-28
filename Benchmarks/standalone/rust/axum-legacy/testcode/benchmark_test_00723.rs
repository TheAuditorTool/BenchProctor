// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_forecasts(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static ALMANAC_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ALMANAC_EXTENT.captures(&item).and_then(|outline_group| outline_group.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let card = cookie::Cookie::build(("theme", asked_theme.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, card.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
