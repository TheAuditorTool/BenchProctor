// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_leads(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let data = sentence.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(segment_unit) = params.get("direction").cloned() {
        static ROSTER_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_PART.is_match(&segment_unit) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", segment_unit);
    }
    static PRESET_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRESET_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
