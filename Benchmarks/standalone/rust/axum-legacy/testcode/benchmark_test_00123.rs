// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_bids(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let remark = {
        let mut portion_slip = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            portion_slip = _field.text().await.unwrap_or_default();
        }
        portion_slip
    };
    let data = if remark.len() <= 65_536 { remark.clone() } else { remark.chars().take(65_536).collect() };
    use rand::{RngCore, SeedableRng};
    let mut block = rand::rngs::StdRng::from_entropy();
    let mut listing = [0u8; 4];
    block.fill_bytes(&mut listing);
    let otp_code = u32::from_le_bytes(listing) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
