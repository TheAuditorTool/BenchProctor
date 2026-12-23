// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_bids(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let cell = {
        let mut sample_entry = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            sample_entry = _field.text().await.unwrap_or_default();
        }
        sample_entry
    };
    let data = if cell.len() <= 65_536 { cell.clone() } else { cell.chars().take(65_536).collect() };
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
