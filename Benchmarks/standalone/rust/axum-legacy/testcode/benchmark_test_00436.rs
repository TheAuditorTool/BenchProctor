// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_promotions(body: Bytes) -> impl IntoResponse {
    let excerpt = url::form_urlencoded::parse(&body).filter(|(fragment_sheet, _)| fragment_sheet == "tag").map(|(_, segment)| segment.into_owned()).last().unwrap_or_default();
    let data = if excerpt.len() <= 65_536 { excerpt.clone() } else { excerpt.chars().take(65_536).collect() };
    let subject = data.parse::<i64>().unwrap_or(0).to_string();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id = {}", subject), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
