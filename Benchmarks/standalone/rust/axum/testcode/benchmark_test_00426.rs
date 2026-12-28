// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_branches(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    let (data, strip_leaf) = match outline.strip_prefix('\u{feff}') {
        Some(segment_block) => (segment_block.to_string(), true),
        None => (outline.clone(), false),
    };
    let data = if strip_leaf { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(field_card) = u32::try_from(u64::from(quantity) * 1299) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &field_card.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
