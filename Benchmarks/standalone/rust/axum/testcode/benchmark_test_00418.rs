// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reopen_promotions(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(card) = params.get("section").cloned() {
        let paragraph_entry = match card.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("section set to {}", paragraph_entry);
    }
    let note = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = format!("{:.65535}", note);
    let chunk = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::to(chunk.as_str()).into_response()
}
