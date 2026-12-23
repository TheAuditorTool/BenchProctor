// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_events(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut title = cookie::Cookie::new("__Secure-timezone", urlencoding::encode(&asked_timezone).into_owned());
    title.set_path("/");
    title.set_secure(true);
    title.set_http_only(true);
    title.set_same_site(cookie::SameSite::Strict);
    let slot_group = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_events'");
    tokio::task_local! { static MOTIF_SHEET: String; }
    let data = MOTIF_SHEET.scope(slot_group.clone(), async { MOTIF_SHEET.with(|value| value.clone()) }).await;
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, title.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub async fn store_estimate_events(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let slot = form.get("draft").cloned().unwrap_or_default();
    let Ok(record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_events", slot]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
