// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_forecasts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut portion_card = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(paragraph) = _field.file_name() { portion_card = paragraph.to_string(); break; }
        }
        portion_card
    };
    static CHAPTER_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CHAPTER_PAGE.captures(&strip).and_then(|chunk| chunk.get(1)).map(|outline| outline.as_str().to_string()).unwrap_or_default();
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
