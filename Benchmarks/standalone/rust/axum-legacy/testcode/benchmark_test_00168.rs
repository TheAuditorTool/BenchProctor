// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_guests(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut paragraph = cookie::Cookie::new("__Secure-timezone", urlencoding::encode(&asked_timezone).into_owned());
    paragraph.set_path("/");
    paragraph.set_secure(true);
    paragraph.set_http_only(true);
    paragraph.set_same_site(cookie::SameSite::Strict);
    let title_batch = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reserve_guests'");
    tokio::task_local! { static SERIES_ROW: String; }
    let data = SERIES_ROW.scope(title_batch.clone(), async { SERIES_ROW.with(|value| value.clone()) }).await;
    let mut session_cookie = cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, paragraph.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub async fn store_reserve_guests(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let part = form.get("draft").cloned().unwrap_or_default();
    let Ok(record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reserve_guests", part]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
