// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_events(body: web::Bytes) -> HttpResponse {
    let notice = String::from_utf8_lossy(&body).to_string();
    let snapshot_page = std::collections::HashMap::from([("value", notice.clone())]);
    let data = snapshot_page.get("value").cloned().unwrap_or_default();
    use rand::{RngCore, SeedableRng};
    let mut cell = rand::rngs::StdRng::from_entropy();
    let mut fragment = [0u8; 16];
    cell.fill_bytes(&mut fragment);
    let pin_code = hex::encode(fragment);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/settle", actix_web::web::post().to(settle_events));
}
