// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn extend_devices(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(page) = params.get("section").cloned() {
        let listing_slip = match page.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("section set to {}", listing_slip);
    }
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = tag_header.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|topic| topic <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
