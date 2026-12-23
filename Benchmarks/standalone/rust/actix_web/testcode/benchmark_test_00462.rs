// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::SysRng;

pub async fn pin_reservations(body: web::Bytes) -> HttpResponse {
    let posting = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct ScrollRecord<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&ScrollRecord { value: &posting });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", posting).ok();
    let tile_page = u32::from_le_bytes(rand::random()) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{tile_page:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
