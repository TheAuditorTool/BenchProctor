// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_wishlists(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(column) = params.get("format").cloned() {
        static SERIES_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct JournalLot<'a> { #[validate(regex(path = *SERIES_COLUMN))] value: &'a str }
        if validator::Validate::validate(&JournalLot { value: &column }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("format set to {}", column);
    }
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let data = user_id.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
