// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_workorders(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(remark) = params.get("region").cloned() {
        static SCHEME_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LogbookGroup<'a> { #[validate(regex(path = *SCHEME_SLIP))] value: &'a str }
        if validator::Validate::validate(&LogbookGroup { value: &remark }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("region set to {}", remark);
    }
    let caption_sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_workorders'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: caption_sheet.clone() };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_settle_workorders(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let phrase = form.get("draft").cloned().unwrap_or_default();
    let Ok(paragraph) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if paragraph.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_workorders", phrase]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
