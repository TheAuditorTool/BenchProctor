// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn duplicate_benefits(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let (data, had_bom) = match display_name.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (display_name.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
