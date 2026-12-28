// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_leases(headers: HeaderMap) -> impl IntoResponse {
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let notice = cookie::Cookie::build(("theme", asked_theme.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let field_entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_leases'");
    let data = field_entry.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, notice.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub async fn store_settle_leases(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let detail = form.get("draft").cloned().unwrap_or_default();
    let Ok(caption) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if caption.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_leases", detail]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
