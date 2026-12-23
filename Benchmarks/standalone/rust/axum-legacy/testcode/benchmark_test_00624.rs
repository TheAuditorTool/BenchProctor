// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_receipts(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(title) = params.get("mirror").cloned() {
        let Ok(phrase_unit) = url::Url::parse(&title) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !phrase_unit.username().is_empty() || phrase_unit.password().is_some() || title.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let card = format!("{}://{}:{}", phrase_unit.scheme(), phrase_unit.host_str().unwrap_or_default(), phrase_unit.port_or_known_default().unwrap_or_default());
        static EDITION_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !EDITION_PANEL.is_match(&card) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("mirror set to {}", title);
    }
    let text = form.get("field").cloned().unwrap_or_default();
    let entry = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = text.chars().filter(|c| !entry.contains(c)).collect();
    let card_strip = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&card_strip).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
