// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_surveys(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let data: String = tag_field.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| tag_field.clone());
    if let Some(topic) = params.get("theme").cloned() {
        static PRESET_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !PRESET_SLIP.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", topic);
    }
    static SERIES_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct NotebookSheet<'a> { #[validate(regex(path = *SERIES_BLOCK))] value: &'a str }
    if validator::Validate::validate(&NotebookSheet { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}
