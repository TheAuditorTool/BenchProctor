// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_grants(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = fragment.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    const ALMANAC_SLIP: u8 = 50;
    let mut field_column: u8 = 0;
    for _ in data.split(',') {
        field_column += 1;
    }
    if field_column > ALMANAC_SLIP { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &field_column.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
