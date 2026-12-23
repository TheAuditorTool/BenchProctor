// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_proposals(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    if let Some(segment_batch) = params.get("label").cloned() {
        static PRESET_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct RegisterBlock<'a> { #[validate(regex(path = *PRESET_LEAF))] value: &'a str }
        if validator::Validate::validate(&RegisterBlock { value: &segment_batch }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", segment_batch));
    }
    static SERIES_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SERIES_STRIP.is_match(&posting) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let contact_row = [posting.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
