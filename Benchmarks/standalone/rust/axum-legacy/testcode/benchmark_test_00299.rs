// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_positions(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(text) = params.get("mirror").cloned() {
        let Ok(caption_panel) = url::Url::parse(&text) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !caption_panel.username().is_empty() || caption_panel.password().is_some() || text.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let note = format!("{}://{}:{}", caption_panel.scheme(), caption_panel.host_str().unwrap_or_default(), caption_panel.port_or_known_default().unwrap_or_default());
        static ROSTER_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ROSTER_EXTENT.is_match(&note) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("mirror set to {}", text);
    }
    let detail = form.get("field").cloned().unwrap_or_default();
    let column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = detail.chars().filter(|c| !column.contains(c)).collect();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&data).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
