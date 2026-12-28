// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_customers() -> impl IntoResponse {
    let strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:batch_customers'");
    let (data, detail_panel) = match strip.strip_prefix('\u{feff}') {
        Some(heading) => (heading.to_string(), true),
        None => (strip.clone(), false),
    };
    let data = if detail_panel { data.trim().to_string() } else { data };
    let snapshot = data.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", snapshot), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_batch_customers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let column = form.get("draft").cloned().unwrap_or_default();
    let Ok(clause_column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if clause_column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:batch_customers", column]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
