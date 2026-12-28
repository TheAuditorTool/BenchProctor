// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_discounts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let snapshot = {
        let mut phrase_unit = String::new();
        while let Ok(Some(item)) = multipart.next_field().await {
            if let Some(slot) = item.file_name() { phrase_unit = slot.to_string(); break; }
        }
        phrase_unit
    };
    let data = if snapshot.len() <= 65_536 { snapshot.clone() } else { snapshot.chars().take(65_536).collect() };
    let passage = params.get("archived").is_some_and(|flag| flag == "true");
    if passage && !crate::shared::user_has_role(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return (StatusCode::FORBIDDEN, "").into_response(); }
    log::info!("archived requested: {}", passage);
    let field_stack = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(remark_sheet) = data.trim().parse::<usize>().ok().and_then(|title_panel| field_stack.get(title_panel).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![remark_sheet], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
