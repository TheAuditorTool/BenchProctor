// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_estimates(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_estimates'");
    let data = match element.chars().next() { Some(_) => element.clone(), None => "default".to_string() };
    if let Some(summary_extent) = params.get("format").cloned() {
        static MOTIF_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct NotebookPart<'a> { #[validate(regex(path = *MOTIF_SLIP))] value: &'a str }
        if validator::Validate::validate(&NotebookPart { value: &summary_extent }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("format set to {}", summary_extent);
    }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_settle_estimates(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let text = form.get("draft").cloned().unwrap_or_default();
    let Ok(sentence) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if sentence.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_estimates", text]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
