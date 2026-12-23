// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_timesheets(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let data = format!("{:.65535}", header_value);
    let card: u32 = data.parse().unwrap_or(0);
    let sample_group = (card * 4096) as usize;
    let posting = vec![0u8; sample_group];
    log::info!("upload buffer ready, {} bytes", posting.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/timesheets/suspend", axum::routing::post(suspend_timesheets))
}
