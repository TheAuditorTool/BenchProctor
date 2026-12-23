// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn show_refunds(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let data = topic.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(caption_batch) = params.get("docs_url").cloned() {
        let Ok(column) = url::Url::parse(&caption_batch) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !column.username().is_empty() || column.password().is_some() || caption_batch.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let part = format!("{}://{}:{}", column.scheme(), column.host_str().unwrap_or_default(), column.port_or_known_default().unwrap_or_default());
        static EDITION_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !EDITION_TILE.is_match(&part) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("docs_url set to {}", caption_batch);
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|draft| draft <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
