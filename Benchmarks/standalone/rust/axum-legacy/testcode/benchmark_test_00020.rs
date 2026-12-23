// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_budgets() -> impl IntoResponse {
    let excerpt = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_budgets'");
    let data = match excerpt.chars().next() { Some(_) => excerpt.clone(), None => "default".to_string() };
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_estimate_budgets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let cell_stack = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_budgets", cell_stack]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/budgets/estimate", axum::routing::post(estimate_budgets)).route("/budgets/estimate/draft", axum::routing::post(store_estimate_budgets))
}
