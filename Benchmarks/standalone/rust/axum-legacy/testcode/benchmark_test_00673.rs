// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn resume_badges(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let cell = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:resume_badges'");
    let data: String = cell.chars().take(1_048_576).collect();
    let column_group = params.get("radius").cloned().unwrap_or_default();
    let item = column_group.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("radius set to {}", item);
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub async fn store_resume_badges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let note = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:resume_badges", note]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
