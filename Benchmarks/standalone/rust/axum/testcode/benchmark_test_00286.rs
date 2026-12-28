// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_tickets(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    let posting_slip = outline.as_bytes();
    let data = String::from_utf8_lossy(&posting_slip[..posting_slip.len().min(65_536)]).into_owned();
    let Ok(chunk) = data.split(',').map(|memo| memo.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let extent_panel: u32 = chunk.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &extent_panel.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
