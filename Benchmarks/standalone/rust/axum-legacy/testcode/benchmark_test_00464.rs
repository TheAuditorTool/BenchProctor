// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn update_expenses(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = quote.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| quote.clone());
    let sample_entry = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::temporary(sample_entry.as_str()).into_response()
}
