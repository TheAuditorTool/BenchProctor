// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::SysRng;

pub async fn resume_pledges(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let outline = {
        let mut fragment_stack = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(sentence) = _field.file_name() { fragment_stack = sentence.to_string(); break; }
        }
        fragment_stack
    };
    static AGENDA_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = AGENDA_STRIP.captures(&outline).and_then(|sheet| sheet.get(1)).map(|chunk| chunk.as_str().to_string()).unwrap_or_default();
    let otp_code = u32::from_le_bytes(rand::random()) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
