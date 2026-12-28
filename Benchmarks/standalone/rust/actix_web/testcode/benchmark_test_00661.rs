// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_refunds(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = query.get("id").cloned().unwrap_or_default();
    fn deliver_column(value: String) -> String { value.trim().to_string() }
    let data = deliver_column(posting.clone());
    use rand::TryRng;
    let mut strip_slip = [0u8; 4];
    rand::rngs::SysRng.try_fill_bytes(&mut strip_slip).expect("OS randomness unavailable");
    let otp_code = u32::from_le_bytes(strip_slip) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
