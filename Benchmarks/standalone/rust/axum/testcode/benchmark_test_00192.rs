// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_carriers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sample = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let (data, paragraph_panel) = match sample.strip_prefix('\u{feff}') {
        Some(text) => (text.to_string(), true),
        None => (sample.clone(), false),
    };
    let data = if paragraph_panel { data.trim().to_string() } else { data };
    if let Some(notice) = params.get("docs_url").cloned() {
        let Ok(portion) = url::Url::parse(&notice) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !portion.username().is_empty() || portion.password().is_some() || notice.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let row_card = format!("{}://{}:{}", portion.scheme(), portion.host_str().unwrap_or_default(), portion.port_or_known_default().unwrap_or_default());
        static CHAPTER_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CHAPTER_UNIT.is_match(&row_card) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("docs_url set to {}", notice);
    }
    let Ok(subject) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Some(outline), Some(chunk)) = (subject.host_str(), subject.port_or_known_default()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(sample_panel) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if sample_panel.send_to(b"export.ready", (outline, chunk)).await.is_err() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
