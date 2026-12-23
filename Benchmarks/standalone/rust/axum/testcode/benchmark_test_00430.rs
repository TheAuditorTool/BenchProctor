// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_drivers(headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let title_strip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = record.chars().filter(|c| !title_strip.contains(c)).collect();
    static AGENDA_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !AGENDA_UNIT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
