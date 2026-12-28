// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_transfers(body: Bytes) -> impl IntoResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    let data: String = memo.chars().take(1_048_576).collect();
    const PRIMER_SLIP: u8 = 50;
    let mut column_item: u8 = 0;
    for _ in data.split(',') {
        column_item += 1;
    }
    if column_item > PRIMER_SLIP { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &column_item.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
