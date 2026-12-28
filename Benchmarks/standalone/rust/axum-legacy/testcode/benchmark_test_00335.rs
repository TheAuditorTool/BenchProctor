// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_periods(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(page) = params.get("docs_url").cloned() {
        let Ok(item_group) = url::Url::parse(&page) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !item_group.username().is_empty() || item_group.password().is_some() || page.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let row = format!("{}://{}:{}", item_group.scheme(), item_group.host_str().unwrap_or_default(), item_group.port_or_known_default().unwrap_or_default());
        static EDITION_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !EDITION_FIELD.is_match(&row) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", page));
    }
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    fn present_sheet(topic_row: String) -> String { topic_row.trim().to_string() }
    let data = present_sheet(referer_value.clone());
    let column_page = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&column_page).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
