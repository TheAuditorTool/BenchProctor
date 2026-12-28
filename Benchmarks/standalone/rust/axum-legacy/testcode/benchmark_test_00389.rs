// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_inspections(body: Bytes) -> impl IntoResponse {
    let excerpt = String::from_utf8_lossy(&body).to_string();
    let entry_tile = excerpt.as_bytes();
    let data = String::from_utf8_lossy(&entry_tile[..entry_tile.len().min(65_536)]).into_owned();
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
