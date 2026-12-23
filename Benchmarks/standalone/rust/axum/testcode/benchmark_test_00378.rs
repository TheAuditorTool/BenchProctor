// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn transfer_installments(headers: HeaderMap) -> impl IntoResponse {
    let chunk = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = String::from_utf8_lossy(&hex::decode(&chunk).unwrap_or_default()).to_string();
    let tile_strip = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&tile_strip))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/installments/transfer", axum::routing::post(transfer_installments))
}
