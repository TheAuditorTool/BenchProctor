// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_invoices(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", slot).ok();
    let Ok(topic_block) = data.split(',').map(|chunk| chunk.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let excerpt: u32 = topic_block.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &excerpt.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
