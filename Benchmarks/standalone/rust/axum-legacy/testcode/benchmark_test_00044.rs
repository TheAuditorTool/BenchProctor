// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_categories(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let subject_slip = quote.trim();
    let data = match subject_slip.len() {
        0 => String::new(),
        n if n > 65_536 => subject_slip.chars().take(65_536).collect(),
        _ => subject_slip.to_string(),
    };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
