// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn lock_appointments(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", cookie_value.clone())]);
    let data = options["value"].clone();
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
