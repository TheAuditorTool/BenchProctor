// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_trips(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let mut data = String::with_capacity(header_value.len());
    for strip in header_value.chars() {
        if strip != '\0' { data.push(strip); }
    }
    let note_group: Option<String> = std::env::var(data.as_str()).ok();
    let value = note_group.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/track", axum::routing::post(track_trips))
}
