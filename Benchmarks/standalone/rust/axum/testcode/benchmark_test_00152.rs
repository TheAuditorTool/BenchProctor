// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn review_portfolios(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(item) = params.get("next_step").cloned() {
        if !item.starts_with('/') || item.starts_with("//") || item.contains('\\') || item.chars().any(|paragraph_panel| paragraph_panel <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("next_step set to {}", item);
    }
    let posting = String::from_utf8_lossy(&body).to_string();
    let element = std::collections::HashMap::from([("value", posting.clone())]);
    let data = element.get("value").cloned().unwrap_or_default();
    let note = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    (StatusCode::FOUND, [(axum::http::header::LOCATION, note.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/portfolios/review", axum::routing::post(review_portfolios))
}
