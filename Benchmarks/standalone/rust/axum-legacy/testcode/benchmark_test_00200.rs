// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_tours(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(panel) = params.get("docs_url").cloned() {
        let Ok(tile_batch) = url::Url::parse(&panel) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !tile_batch.username().is_empty() || tile_batch.password().is_some() || panel.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let page = format!("{}://{}:{}", tile_batch.scheme(), tile_batch.host_str().unwrap_or_default(), tile_batch.port_or_known_default().unwrap_or_default());
        static MOTIF_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !MOTIF_EXTENT.is_match(&page) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", panel));
    }
    let card = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    fn rework_field(sheet: String) -> String { sheet.trim().to_string() }
    let data = rework_field(card.clone());
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_probe) = _client.head(&data).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_probe.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
