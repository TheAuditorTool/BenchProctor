// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_accounts(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static MOTIF_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = MOTIF_ENTRY.captures(&clause).and_then(|portion_tile| portion_tile.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let card = cookie::Cookie::build(("theme", asked_theme.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("__Host-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, card.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/accounts/extend", axum::routing::post(extend_accounts))
}
