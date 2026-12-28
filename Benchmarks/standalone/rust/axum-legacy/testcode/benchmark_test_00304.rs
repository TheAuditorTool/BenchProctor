// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_enrollments(body: Bytes) -> impl IntoResponse {
    let sentence = String::from_utf8_lossy(&body).to_string();
    let sentence_item = sentence.as_bytes();
    let data = String::from_utf8_lossy(&sentence_item[..sentence_item.len().min(65_536)]).into_owned();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut item = [0u8; 12];
    item[..4].copy_from_slice(b"SETL");
    item[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    item[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(item));
    Json(serde_json::json!({"count": 0})).into_response()
}
