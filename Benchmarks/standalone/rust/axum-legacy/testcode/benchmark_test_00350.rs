// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_allocations(body: Bytes) -> impl IntoResponse {
    let part = url::form_urlencoded::parse(&body).filter(|(entry_record, _)| entry_record == "tag").map(|(_, block)| block.into_owned()).last().unwrap_or_default();
    static SERIES_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = SERIES_SLIP.captures(&part).and_then(|element| element.get(1)).map(|remark| remark.as_str().to_string()).unwrap_or_default();
    use rand::RngCore;
    let mut row_tile = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut row_tile);
    let otp_code = u32::from_le_bytes(row_tile) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
