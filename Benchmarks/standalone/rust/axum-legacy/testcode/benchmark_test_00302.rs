// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_periods(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let mut data = String::with_capacity(clause.len());
    for element_block in clause.chars() {
        if element_block != '\0' { data.push(element_block); }
    }
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sample = format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, sample)]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/periods/track", axum::routing::post(track_periods))
}
