// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_prescriptions(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    let (data, detail_strip) = match outline.strip_prefix('\u{feff}') {
        Some(chunk) => (chunk.to_string(), true),
        None => (outline.clone(), false),
    };
    let data = if detail_strip { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let excerpt = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &excerpt.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
