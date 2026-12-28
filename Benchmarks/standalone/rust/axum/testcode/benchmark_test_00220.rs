// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_bookings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(excerpt) = params.get("position").cloned() {
        let card_piece = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(heading) = excerpt.trim().parse::<usize>().ok().and_then(|portion| card_piece.get(portion).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        log::info!("position set to {}", heading);
    }
    let excerpt_tile = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt_tile });
    let data = excerpt_tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if !crate::shared::user_has_role(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return (StatusCode::FORBIDDEN, "").into_response(); }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
