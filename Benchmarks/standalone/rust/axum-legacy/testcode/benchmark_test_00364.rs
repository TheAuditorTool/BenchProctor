// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_suppliers(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry.replace("\t", " ");
    let sheet_stack = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = sheet_stack.parse().unwrap_or(0);
    if quantity > 10_000 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let row = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &row.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
