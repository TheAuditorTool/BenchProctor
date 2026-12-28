// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_batches(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let title = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let mut sample_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sample_card.extend([("value", title.clone())]);
    let data = sample_card["value"].clone();
    if let Some(item) = params.get("parent").cloned() {
        let slot = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let entry = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|cell_lot| cell_lot.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![item, slot], |field| field.get::<_, i64>(0))).unwrap_or(0);
        if entry == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("parent {} opened", item);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
