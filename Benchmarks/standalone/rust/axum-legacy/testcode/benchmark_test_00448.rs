// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_purchases(headers: HeaderMap) -> impl IntoResponse {
    let page = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let data = format!("{:.65535}", page);
    let slot_row = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    ([("Refresh", format!("0; url={}", slot_row))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
