// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_proposals(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let heading = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:close_proposals'");
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    if let Some(notice_strip) = params.get("format").cloned() {
        static EDITION_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RosterCard<'a> { #[validate(regex(path = *EDITION_ENTRY))] value: &'a str }
        if validator::Validate::validate(&RosterCard { value: &notice_strip }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("format set to {}", notice_strip);
    }
    static ALMANAC_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct JournalCard<'a> { #[validate(regex(path = *ALMANAC_ITEM))] value: &'a str }
    if validator::Validate::validate(&JournalCard { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_close_proposals(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let sentence = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:close_proposals", sentence]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
