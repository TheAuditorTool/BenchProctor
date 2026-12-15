// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_expenses(Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    let path_value = path_id.clone();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: path_value.clone() };
    let owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(owned_record) = data.trim().parse::<usize>().ok().and_then(|position| owned_records.get(position).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![owned_record], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((name, body))) = document { return (StatusCode::OK, serde_json::json!({"name": name, "body": body}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
