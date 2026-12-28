// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_facilities(headers: HeaderMap) -> impl IntoResponse {
    let page = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(page.len());
    for sample_unit in page.chars() {
        if sample_unit != '\0' { data.push(sample_unit); }
    }
    let strip: Option<String> = std::env::var(data.as_str()).ok();
    let value = strip.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
