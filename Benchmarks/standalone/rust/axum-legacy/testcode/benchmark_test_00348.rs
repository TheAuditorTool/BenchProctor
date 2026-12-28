// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn detail_invoices() -> impl IntoResponse {
    let topic = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:detail_invoices'");
    let data = topic.replace("\t", " ");
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_detail_invoices(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let remark_sheet = form.get("draft").cloned().unwrap_or_default();
    let Ok(remark) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if remark.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:detail_invoices", remark_sheet]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
