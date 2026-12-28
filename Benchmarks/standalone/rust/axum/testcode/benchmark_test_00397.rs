// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn settle_contracts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let note = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    fn convert_item(portion_piece: String) -> String { portion_piece.trim().to_string() }
    let data = convert_item(note.clone());
    if let Some(block) = params.get("mirror").cloned() {
        let Ok(element) = url::Url::parse(&block) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !element.username().is_empty() || element.password().is_some() || block.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let posting = format!("{}://{}:{}", element.scheme(), element.host_str().unwrap_or_default(), element.port_or_known_default().unwrap_or_default());
        static CHAPTER_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CHAPTER_COLUMN.is_match(&posting) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", block));
    }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
