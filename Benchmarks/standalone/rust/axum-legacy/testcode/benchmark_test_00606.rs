// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_products(body: Bytes) -> impl IntoResponse {
    let memo = url::form_urlencoded::parse(&body).filter(|(chunk_group, _)| chunk_group == "tag").map(|(_, record)| record.into_owned()).last().unwrap_or_default();
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    static PRESET_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !PRESET_LOT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
