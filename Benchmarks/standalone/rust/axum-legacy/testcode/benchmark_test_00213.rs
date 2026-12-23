// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_facilities(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let data = entry.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(text_record) = params.get("docs_url").cloned() {
        let Ok(column) = url::Url::parse(&text_record) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !column.username().is_empty() || column.password().is_some() || text_record.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let topic = format!("{}://{}:{}", column.scheme(), column.host_str().unwrap_or_default(), column.port_or_known_default().unwrap_or_default());
        static EDITION_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !EDITION_CARD.is_match(&topic) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("docs_url set to {}", text_record);
    }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
