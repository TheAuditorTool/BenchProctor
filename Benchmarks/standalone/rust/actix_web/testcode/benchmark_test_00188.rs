// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_units(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = raw_body.chars().filter(|c| !invisible.contains(c)).collect();
    use rand::TryRng;
    let mut reset_bytes = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut reset_bytes).expect("OS randomness unavailable");
    let reset_token = hex::encode(reset_bytes);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
