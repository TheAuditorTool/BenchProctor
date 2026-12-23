// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;
use rand::rngs::OsRng;

pub async fn merge_articles(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut listing_strip = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut subject: Vec<u8> = Vec::new();
            while let Some(Ok(item)) = _field.next().await {
                subject.extend_from_slice(&item);
            }
            listing_strip = String::from_utf8_lossy(&subject).to_string();
        }
        listing_strip
    };
    let data = if panel.len() <= 65_536 { panel.clone() } else { panel.chars().take(65_536).collect() };
    let otp_code = u32::from_le_bytes(rand::random()) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/merge", actix_web::web::post().to(merge_articles));
}
