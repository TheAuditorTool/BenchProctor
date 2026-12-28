// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::SysRng;

pub async fn lock_branches(body: web::Bytes) -> HttpResponse {
    let chunk = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = chunk.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let reset_token = uuid::Uuid::new_v4().to_string();
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
