// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn rate_leases(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    fn adapt_entry(item_leaf: String) -> String { item_leaf.trim().to_string() }
    let data = adapt_entry(posting.clone());
    if let Some(item) = params.get("mirror").cloned() {
        let Ok(element) = url::Url::parse(&item) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !element.username().is_empty() || element.password().is_some() || item.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let posting_row = format!("{}://{}:{}", element.scheme(), element.host_str().unwrap_or_default(), element.port_or_known_default().unwrap_or_default());
        static VARIANT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !VARIANT_SLIP.is_match(&posting_row) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", item));
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|piece_stack| piece_stack <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
