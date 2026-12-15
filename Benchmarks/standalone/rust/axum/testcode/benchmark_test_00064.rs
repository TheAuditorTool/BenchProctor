// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_periods(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let (data, had_bom) = match origin_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (origin_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
