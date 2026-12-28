// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_badges(path_id: web::Path<String>) -> HttpResponse {
    let paragraph = path_id.into_inner();
    let data = paragraph.replace("\t", " ");
    use rand::TryRng;
    let mut segment_card = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut segment_card).expect("OS randomness unavailable");
    let reset_token = hex::encode(segment_card);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
