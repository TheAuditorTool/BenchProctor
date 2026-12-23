// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_leads(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static EDITION_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = EDITION_LEAF.captures(&row).and_then(|column_line| column_line.get(1)).map(|sample| sample.as_str().to_string()).unwrap_or_default();
    if let Some(piece) = params.get("locale").cloned() {
        static ALMANAC_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !ALMANAC_CARD.is_match(&piece) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", piece));
    }
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
