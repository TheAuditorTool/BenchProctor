// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_shifts(headers: HeaderMap) -> impl IntoResponse {
    let outline_card = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let quote_entry = outline_card.trim();
    let data = match quote_entry.len() {
        0 => String::new(),
        n if n > 65_536 => quote_entry.chars().take(65_536).collect(),
        _ => quote_entry.to_string(),
    };
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
