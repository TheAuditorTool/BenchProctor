// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn review_deposits(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(field) = params.get("folder").cloned() {
        let phrase_item = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let sheet = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|topic| topic.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![field, phrase_item], |item| item.get::<_, i64>(0))).unwrap_or(0);
        if sheet == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", field);
    }
    let piece_strip = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut section = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    section.extend([("value", piece_strip.clone())]);
    let data = section["value"].clone();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/deposits/review", axum::routing::post(review_deposits))
}
