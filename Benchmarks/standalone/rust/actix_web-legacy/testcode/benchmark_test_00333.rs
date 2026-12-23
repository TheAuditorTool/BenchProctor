// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn show_reservations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut sample_extent = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut content: Vec<u8> = Vec::new();
            while let Some(Ok(segment)) = _field.next().await {
                content.extend_from_slice(&segment);
            }
            sample_extent = String::from_utf8_lossy(&content).to_string();
        }
        sample_extent
    };
    let data = urlencoding::decode(&panel).unwrap_or_default().to_string();
    use rand::RngCore;
    let mut sample = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut sample);
    let otp_code = u32::from_le_bytes(sample) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
