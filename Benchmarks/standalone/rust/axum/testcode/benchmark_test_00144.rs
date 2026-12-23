// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn prioritize_plans(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let clause = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:prioritize_plans'");
    let data = if clause.len() <= 65_536 { clause.clone() } else { clause.chars().take(65_536).collect() };
    if let Some(draft_field) = params.get("operator").cloned() {
        let excerpt = shell_escape::escape(std::borrow::Cow::from(&draft_field)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", excerpt)).output().await.ok();
    }
    let entry = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", entry)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_prioritize_plans(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let card = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion_line) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if portion_line.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:prioritize_plans", card]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/plans/prioritize", axum::routing::post(prioritize_plans)).route("/plans/prioritize/draft", axum::routing::post(store_prioritize_plans))
}
