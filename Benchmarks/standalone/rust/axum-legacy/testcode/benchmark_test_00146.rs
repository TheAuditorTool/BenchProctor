// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_surveys(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(field) = params.get("slot").cloned() {
        let tile_batch = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(passage) = field.trim().parse::<usize>().ok().and_then(|snapshot| tile_batch.get(snapshot).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", passage));
    }
    let item = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let panel_item = std::collections::HashMap::from([("value", item.clone())]);
    let data = panel_item.get("value").cloned().unwrap_or_default();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
