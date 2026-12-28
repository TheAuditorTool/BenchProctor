// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn publish_itineraries(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(element) = params.get("callback").cloned() {
        let Ok(content_record) = url::Url::parse(&element) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !content_record.username().is_empty() || content_record.password().is_some() || element.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let posting = format!("{}://{}:{}", content_record.scheme(), content_record.host_str().unwrap_or_default(), content_record.port_or_known_default().unwrap_or_default());
        static SCHEME_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !SCHEME_BLOCK.is_match(&posting) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", element));
    }
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let trimmed = forwarded_host.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
