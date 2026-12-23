// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn unlock_trainings(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let data: String = row.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| row.clone());
    let page_piece = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    (StatusCode::FOUND, [(axum::http::header::LOCATION, page_piece.clone())]).into_response()
}
