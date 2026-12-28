// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn suspend_allocations(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(item) = params.get("tab").cloned() {
        static PRIMER_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !PRIMER_LOT.is_match(&item) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("tab={}", item));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let portion_group = raw_body.trim();
    let data = match portion_group.len() {
        0 => String::new(),
        n if n > 65_536 => portion_group.chars().take(65_536).collect(),
        _ => portion_group.to_string(),
    };
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}
