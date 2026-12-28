// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::OsRng;

pub async fn publish_ratings(body: Bytes) -> impl IntoResponse {
    let title = url::form_urlencoded::parse(&body).filter(|(fragment_strip, _)| fragment_strip == "tag").map(|(_, sheet)| sheet.into_owned()).last().unwrap_or_default();
    static EDITION_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = EDITION_PIECE.captures(&title).and_then(|caption| caption.get(1)).map(|element| element.as_str().to_string()).unwrap_or_default();
    let sample_group: [u8; 16] = rand::random();
    let pin_code = hex::encode(sample_group);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
