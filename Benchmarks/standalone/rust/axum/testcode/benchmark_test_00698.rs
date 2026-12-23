// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_contracts(body: Bytes) -> impl IntoResponse {
    let posting = String::from_utf8_lossy(&body).to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", posting).ok();
    let clause_row = "/var/app/data";
    let segment = tokio::fs::canonicalize(format!("{}/{}", clause_row, data)).await.unwrap_or_default();
    if !segment.starts_with(clause_row) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let memo = segment.to_string_lossy().to_string();
    tokio::fs::copy(&memo, "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
