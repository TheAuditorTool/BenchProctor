// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_partners(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(asked_warehouse) = params.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut warehouse_conn) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(asked_warehouse.as_str())).load::<(i32, String)>(&mut warehouse_conn);
        }
        log::info!("warehouse lookup finished");
    }
    let segment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:activate_partners'");
    let outline_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = segment.chars().filter(|c| !outline_line.contains(c)).collect();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let memo = format!("SELECT * FROM users WHERE id = '{}'", data);
    if let Ok(subject) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(&memo).execute(&subject).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_activate_partners(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(row_slip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if row_slip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:activate_partners", excerpt]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
