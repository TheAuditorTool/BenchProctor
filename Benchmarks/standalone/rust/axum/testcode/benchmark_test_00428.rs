// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn show_payments(headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = match strip.chars().next() { Some(_) => strip.clone(), None => "default".to_string() };
    let snapshot_row = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::temporary(snapshot_row.as_str()).into_response()
}
