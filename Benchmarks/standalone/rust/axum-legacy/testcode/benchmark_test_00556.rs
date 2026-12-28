// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_portfolios() -> impl IntoResponse {
    let detail = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_portfolios'");
    let mut data = String::with_capacity(detail.len());
    for posting_field in detail.chars() {
        if posting_field != '\0' { data.push(posting_field); }
    }
    static ROSTER_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ROSTER_EXTENT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _chunk = format!("<div>{}</div>", data);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub async fn store_update_portfolios(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(section_piece) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if section_piece.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_portfolios", excerpt]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
