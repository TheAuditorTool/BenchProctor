// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_branches(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let data = format!("{:.65535}", column);
    if let Some(field_lot) = params.get("callback").cloned() {
        let Ok(detail) = url::Url::parse(&field_lot) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !detail.username().is_empty() || detail.password().is_some() || field_lot.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let title = format!("{}://{}:{}", detail.scheme(), detail.host_str().unwrap_or_default(), detail.port_or_known_default().unwrap_or_default());
        static ROSTER_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ROSTER_FIELD.is_match(&title) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("callback set to {}", field_lot);
    }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_probe) = _client.head(&data).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_probe.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
