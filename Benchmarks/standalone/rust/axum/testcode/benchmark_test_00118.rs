// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn notify_forecasts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(note) = params.get("callback").cloned() {
        let Ok(field_entry) = url::Url::parse(&note) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !field_entry.username().is_empty() || field_entry.password().is_some() || note.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let paragraph = format!("{}://{}:{}", field_entry.scheme(), field_entry.host_str().unwrap_or_default(), field_entry.port_or_known_default().unwrap_or_default());
        static THEME_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !THEME_PAGE.is_match(&paragraph) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", note));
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
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|posting| posting <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
