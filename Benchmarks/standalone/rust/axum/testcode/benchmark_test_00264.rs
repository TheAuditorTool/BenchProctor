// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_drivers(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let sentence = path_id.clone();
    let data = if sentence.len() <= 65_536 { sentence.clone() } else { sentence.chars().take(65_536).collect() };
    if let Some(slot_page) = params.get("ticket").cloned() {
        static SCHEME_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let section = SCHEME_SHEET.replace_all(&slot_page, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("ticket={}", section));
    }
    static THEME_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct VolumeLine<'a> { #[validate(regex(path = *THEME_COLUMN))] value: &'a str }
    if validator::Validate::validate(&VolumeLine { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
