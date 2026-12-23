// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_enrollments(headers: HeaderMap) -> impl IntoResponse {
    let snapshot = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if snapshot.len() <= 65_536 { snapshot.clone() } else { snapshot.chars().take(65_536).collect() };
    static PRIMER_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !PRIMER_PART.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
