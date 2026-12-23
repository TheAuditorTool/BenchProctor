// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_contracts(headers: HeaderMap) -> impl IntoResponse {
    let outline = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(quantity) = outline.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(topic_block) = u32::try_from(u64::from(quantity) * 129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut extent = [0u8; 12];
    extent[..4].copy_from_slice(b"SETL");
    extent[4..8].copy_from_slice(&topic_block.to_be_bytes());
    extent[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(extent));
    Json(serde_json::json!({"count": 0})).into_response()
}
