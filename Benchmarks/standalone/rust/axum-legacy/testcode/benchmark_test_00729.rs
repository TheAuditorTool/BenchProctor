// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_payments(body: Bytes) -> impl IntoResponse {
    let strip = String::from_utf8_lossy(&body).to_string();
    let data: String = strip.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| strip.clone());
    let item_line = "/var/app/data";
    let entry = tokio::fs::canonicalize(format!("{}/{}", item_line, data)).await.unwrap_or_default();
    if !entry.starts_with(item_line) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let column = entry.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&column).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
