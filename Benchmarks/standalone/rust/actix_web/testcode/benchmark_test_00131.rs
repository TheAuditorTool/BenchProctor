// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_bids(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = format!("{:.65535}", path_value);
    use rand::TryRng;
    let mut otp_bytes = [0u8; 4];
    rand::rngs::SysRng.try_fill_bytes(&mut otp_bytes).expect("OS randomness unavailable");
    let otp_code = u32::from_le_bytes(otp_bytes) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bids/summarize/{id}*", actix_web::web::post().to(summarize_bids));
}
