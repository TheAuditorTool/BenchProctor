// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_products(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data = phrase.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(passage_page) = params.get("brand").cloned() {
        if let Ok(note) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = note.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![passage_page]);
        }
        log::info!("brand lookup finished");
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = :bio WHERE id = 1", rusqlite::named_params! { ":bio": data });
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
