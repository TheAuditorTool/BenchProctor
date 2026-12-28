// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_parcels(body: Bytes) -> impl IntoResponse {
    let quote = String::from_utf8_lossy(&body).to_string();
    let cell_piece = quote.as_bytes();
    let data = String::from_utf8_lossy(&cell_piece[..cell_piece.len().min(65_536)]).into_owned();
    let item = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let Ok(quantity) = item.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if quantity > 30_000 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut quote_page = [0u8; 12];
    quote_page[..4].copy_from_slice(b"SETL");
    quote_page[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    quote_page[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(quote_page));
    Json(serde_json::json!({"count": 0})).into_response()
}
