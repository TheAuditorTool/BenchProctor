// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_invoices(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    const SCHEME_BLOCK: u8 = 50;
    let mut content_part: u8 = 0;
    for _ in slot.split(',') {
        content_part += 1;
    }
    if content_part > SCHEME_BLOCK { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &content_part.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
