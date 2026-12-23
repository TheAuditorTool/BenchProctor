// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_transfers(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut paragraph_item = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut sample: Vec<u8> = Vec::new();
            while let Some(Ok(content)) = _field.next().await {
                sample.extend_from_slice(&content);
            }
            paragraph_item = String::from_utf8_lossy(&sample).to_string();
        }
        paragraph_item
    };
    let data = if item.len() <= 65_536 { item.clone() } else { item.chars().take(65_536).collect() };
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
