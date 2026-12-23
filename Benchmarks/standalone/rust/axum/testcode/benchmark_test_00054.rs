// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_partners(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let passage = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data = passage.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(phrase_strip) = params.get("label").cloned() {
        static SCHEME_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct PamphletGroup<'a> { #[validate(regex(path = *SCHEME_ROW))] value: &'a str }
        if validator::Validate::validate(&PamphletGroup { value: &phrase_strip }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", phrase_strip));
    }
    let record = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), record.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
