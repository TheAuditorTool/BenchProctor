// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn track_partners(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match header_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (header_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::to(processed.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/partners/track", axum::routing::post(track_partners))
}
