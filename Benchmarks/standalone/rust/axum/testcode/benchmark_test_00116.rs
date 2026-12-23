// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn reconcile_subscriptions(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let card = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_subscriptions'");
    let data = if card.len() <= 65_536 { card.clone() } else { card.chars().take(65_536).collect() };
    if let Some(subject_row) = params.get("operator").cloned() {
        let clause = shell_escape::escape(std::borrow::Cow::from(&subject_row)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", clause)).output().await.ok();
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_reconcile_subscriptions(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if excerpt.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_subscriptions", entry]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
