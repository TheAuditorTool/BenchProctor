// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_vehicles(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(draft) = params.get("position").cloned() {
        let passage_leaf = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(section) = draft.trim().parse::<usize>().ok().and_then(|topic| passage_leaf.get(topic).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        log::info!("position set to {}", section);
    }
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    fn assemble_page(value: String) -> String { value.trim().to_string() }
    let data = assemble_page(forwarded_host.clone());
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
