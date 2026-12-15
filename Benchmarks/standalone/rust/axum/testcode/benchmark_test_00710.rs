// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_purchases(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if auth_header.len() <= 65_536 { auth_header.clone() } else { auth_header.chars().take(65_536).collect() };
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
