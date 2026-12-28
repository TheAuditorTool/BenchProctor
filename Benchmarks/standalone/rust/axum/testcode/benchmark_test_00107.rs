// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_campaigns(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let section = url::form_urlencoded::parse(&body).filter(|(cell_group, _)| cell_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    let phrase_strip = section.trim();
    let data = match phrase_strip.len() {
        0 => String::new(),
        n if n > 65_536 => phrase_strip.chars().take(65_536).collect(),
        _ => phrase_strip.to_string(),
    };
    if let Some(subject_row) = params.get("theme").cloned() {
        static AGENDA_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !AGENDA_PART.is_match(&subject_row) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", subject_row));
    }
    static SCHEME_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct AlbumBlock<'a> { #[validate(regex(path = *SCHEME_BLOCK))] value: &'a str }
    if validator::Validate::validate(&AlbumBlock { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
