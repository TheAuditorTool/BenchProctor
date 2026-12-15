// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_badges(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if display_name.len() <= 65_536 { display_name.clone() } else { display_name.chars().take(65_536).collect() };
    let _coerced = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on");
    let processed = _coerced.to_string();
    eprintln!("User action: {}", processed);
    Json(serde_json::json!({"count": 0})).into_response()
}
