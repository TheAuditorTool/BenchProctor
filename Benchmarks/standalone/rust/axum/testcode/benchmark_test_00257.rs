// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_rentals(headers: HeaderMap) -> impl IntoResponse {
    let page = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(page.len());
    for draft_strip in page.chars() {
        if draft_strip != '\0' { data.push(draft_strip); }
    }
    let piece: Option<String> = std::env::var(data.as_str()).ok();
    if let Some(value) = piece {
        let _ = value;
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
