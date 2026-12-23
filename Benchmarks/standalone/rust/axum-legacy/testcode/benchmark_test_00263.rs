// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_tours(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let mut data = String::with_capacity(subject.len());
    for excerpt_record in subject.chars() {
        if excerpt_record != '\0' { data.push(excerpt_record); }
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = ?1 WHERE id = 1", rusqlite::params![data]);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tours/summarize", axum::routing::post(summarize_tours))
}
