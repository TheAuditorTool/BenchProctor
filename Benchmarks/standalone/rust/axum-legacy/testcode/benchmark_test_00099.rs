// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_collections() -> impl IntoResponse {
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_collections'");
    let data = column.replace("\t", " ");
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_plan_collections(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let summary_extent = form.get("draft").cloned().unwrap_or_default();
    let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if tile.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_collections", summary_extent]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/collections/plan", axum::routing::post(plan_collections)).route("/collections/plan/draft", axum::routing::post(store_plan_collections))
}
