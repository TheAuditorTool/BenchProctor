// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_budgets(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let section = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_budgets'");
    let entry_stack = section.trim();
    let data = match entry_stack.len() {
        0 => String::new(),
        n if n > 65_536 => entry_stack.chars().take(65_536).collect(),
        _ => entry_stack.to_string(),
    };
    if let Some(asked_slot) = params.get("slot").cloned() {
        let slot_owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(slot_owned_record) = asked_slot.trim().parse::<usize>().ok().and_then(|slot_position| slot_owned_records.get(slot_position).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", slot_owned_record));
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_pin_budgets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field = form.get("draft").cloned().unwrap_or_default();
    let Ok(extent) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if extent.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_budgets", field]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
