// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_orders(body: Bytes) -> impl IntoResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(memo_slip, _)| memo_slip == "tag").map(|(_, card)| card.into_owned()).last().unwrap_or_default();
    static ROSTER_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_STACK.captures(&segment).and_then(|title| title.get(1)).map(|element| element.as_str().to_string()).unwrap_or_default();
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|card_column| char::from(*card_column)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
