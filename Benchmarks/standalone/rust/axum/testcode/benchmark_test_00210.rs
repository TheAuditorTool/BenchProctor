// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_rewards(body: Bytes) -> impl IntoResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    let quote_strip = memo.as_bytes();
    let data = String::from_utf8_lossy(&quote_strip[..quote_strip.len().min(65_536)]).into_owned();
    let Ok(slot) = data.split(',').map(|excerpt| excerpt.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if slot.len() > 1_000 || slot.iter().any(|strip_batch| *strip_batch > 10_000) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let detail_sheet: u32 = slot.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &detail_sheet.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
