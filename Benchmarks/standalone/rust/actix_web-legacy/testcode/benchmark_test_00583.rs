// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_memberships(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, subject) = match raw_body.strip_prefix('\u{feff}') {
        Some(memo_item) => (memo_item.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if subject { data.trim().to_string() } else { data };
    use rand::{RngCore, SeedableRng};
    let mut panel = rand::rngs::StdRng::from_entropy();
    let mut segment = [0u8; 16];
    panel.fill_bytes(&mut segment);
    let sample = hex::encode(segment);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), sample]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/memberships/extend", actix_web::web::post().to(extend_memberships));
}
