// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn detail_refunds(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(caption) = params.get("order").cloned() {
        static AGENDA_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !AGENDA_PART.is_match(&caption) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", caption));
    }
    let notice_column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:detail_refunds'");
    let summary = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = notice_column.chars().filter(|c| !summary.contains(c)).collect();
    let _chunk = format!("<div>{}</div>", html_escape::encode_text(&data));
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub async fn store_detail_refunds(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if tile.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:detail_refunds", excerpt]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
