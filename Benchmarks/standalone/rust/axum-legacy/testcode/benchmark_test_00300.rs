// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_timesheets(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let remark = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:close_timesheets'");
    let data: String = remark.chars().take(1_048_576).collect();
    let tile_leaf = params.get("radius").cloned().unwrap_or_default();
    let cell = tile_leaf.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("radius set to {}", cell);
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub async fn store_close_timesheets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let sample = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:close_timesheets", sample]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
