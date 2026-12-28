// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_locations(headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = sentence.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    const SERIES_ITEM: u8 = 50;
    let mut record_row: u8 = 0;
    for _ in data.split(',') {
        if record_row == SERIES_ITEM { return (StatusCode::BAD_REQUEST, "").into_response(); }
        record_row += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &record_row.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
