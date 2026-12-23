// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_batches(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(quantity) = part.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut posting_row = [0u8; 12];
    posting_row[..4].copy_from_slice(b"SETL");
    posting_row[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    posting_row[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(posting_row));
    Json(serde_json::json!({"count": 0})).into_response()
}
