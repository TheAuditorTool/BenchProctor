// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_parcels() -> impl IntoResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:submit_parcels'");
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(form: FormData) -> String { if form.received_bytes > 1_048_576 { String::new() } else { form.payload } }
    let data = accepted(FormData { received_bytes: stored_value.len(), payload: stored_value.clone() });
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response();
}

pub async fn store_submit_parcels(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:submit_parcels", draft]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
