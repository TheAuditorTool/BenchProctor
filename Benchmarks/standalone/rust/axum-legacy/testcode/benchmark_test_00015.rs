// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_categories(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|section_entry| section_entry.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let (data, part) = match column.strip_prefix('\u{feff}') {
        Some(page) => (page.to_string(), true),
        None => (column.clone(), false),
    };
    let data = if part { data.trim().to_string() } else { data };
    if let Some(remark) = params.get("back").cloned() {
        if !remark.starts_with('/') || remark.starts_with("//") || remark.contains('\\') || remark.chars().any(|outline_line| outline_line <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", remark));
    }
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/categories/plan", axum::routing::post(plan_categories))
}
