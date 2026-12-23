// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let chunk = std::collections::HashMap::from([("value", header_value.clone())]);
    let data = chunk.get("value").cloned().unwrap_or_default();
    let listing_piece = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let Ok(quantity) = listing_piece.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if quantity > 30_000 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    Json(serde_json::json!({"count": 0})).into_response()
}
