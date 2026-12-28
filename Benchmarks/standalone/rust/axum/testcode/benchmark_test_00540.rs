// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_programs(headers: HeaderMap) -> impl IntoResponse {
    let paragraph = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match paragraph.chars().next() { Some(_) => paragraph.clone(), None => "default".to_string() };
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}
