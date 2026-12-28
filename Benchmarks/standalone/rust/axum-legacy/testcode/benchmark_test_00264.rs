// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_tenants(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(posting) = params.get("group").cloned() {
        static EDITION_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !EDITION_ENTRY.is_match(&posting) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", posting));
    }
    let entry_stack = url::form_urlencoded::parse(&body).filter(|(notice, _)| notice == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    static MOTIF_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct TabletRow<'a> { #[validate(regex(path = *MOTIF_STACK))] value: &'a str }
    if validator::Validate::validate(&TabletRow { value: &entry_stack }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", entry_stack)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
