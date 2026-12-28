// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_periods(body: Bytes) -> impl IntoResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    let data: String = memo.chars().take(1_048_576).collect();
    const AGENDA_LEAF: u8 = 50;
    let mut quote_leaf: u8 = 0;
    for _ in data.split(',') {
        let Some(chunk) = quote_leaf.checked_add(1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        quote_leaf = chunk;
    }
    if quote_leaf > AGENDA_LEAF { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &quote_leaf.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
