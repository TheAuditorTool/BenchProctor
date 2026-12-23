// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_courses(body: web::Bytes) -> HttpResponse {
    let posting = url::form_urlencoded::parse(&body).filter(|(detail_row, _)| detail_row == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    use rand::Rng;
    let mut heading = rand::make_rng::<rand::rngs::StdRng>();
    let mut field = [0u8; 16];
    heading.fill_bytes(&mut field);
    let reset_token = hex::encode(field);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", posting), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
