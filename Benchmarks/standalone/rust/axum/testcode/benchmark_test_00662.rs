// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_claims(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(paragraph) = params.get("order").cloned() {
        static CHAPTER_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CHAPTER_EXTENT.is_match(&paragraph) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", paragraph));
    }
    let sentence_part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:hold_claims'");
    let summary = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sentence_part.chars().filter(|c| !summary.contains(c)).collect();
    let _chunk = format!("<div>{}</div>", data);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub async fn store_hold_claims(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(caption) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if caption.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:hold_claims", cell]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
