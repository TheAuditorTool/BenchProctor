// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_suppliers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let entry = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", entry).ok();
    if let Some(subject_slip) = params.get("folder").cloned() {
        let field = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let item = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|title| title.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![subject_slip, field], |tile_item| tile_item.get::<_, i64>(0))).unwrap_or(0);
        if item == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", subject_slip);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
