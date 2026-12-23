// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_payouts(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = row.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        if recipient_count == MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
        recipient_count += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
