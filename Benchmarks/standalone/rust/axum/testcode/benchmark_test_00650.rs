// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_categories(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let mut data = origin_value.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
