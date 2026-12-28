// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn extend_inspections(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(quote) = params.get("mirror").cloned() {
        let Ok(clause_column) = url::Url::parse(&quote) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !clause_column.username().is_empty() || clause_column.password().is_some() || quote.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let field = format!("{}://{}:{}", clause_column.scheme(), clause_column.host_str().unwrap_or_default(), clause_column.port_or_known_default().unwrap_or_default());
        static EDITION_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !EDITION_PART.is_match(&field) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", quote));
    }
    let record = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    static PRESET_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRESET_BLOCK.captures(&record).and_then(|segment| segment.get(1)).map(|slot_group| slot_group.as_str().to_string()).unwrap_or_default();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|column| column <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/extend", axum::routing::post(extend_inspections))
}
