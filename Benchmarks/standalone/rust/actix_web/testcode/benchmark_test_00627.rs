// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_estimates(body: web::Bytes) -> HttpResponse {
    let phrase = url::form_urlencoded::parse(&body).filter(|(segment_line, _)| segment_line == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let reset_token = format!("{:x}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|heading| heading.as_nanos()).unwrap_or(0));
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", phrase), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
