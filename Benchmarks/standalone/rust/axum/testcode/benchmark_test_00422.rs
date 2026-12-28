// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_reviews(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut row_group = String::new();
        while let Ok(Some(portion)) = multipart.next_field().await {
            if let Some(notice) = portion.file_name() { row_group = notice.to_string(); break; }
        }
        row_group
    };
    struct PamphletSheet { value: String }
    let PamphletSheet { value: data } = PamphletSheet { value: strip.clone() };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
