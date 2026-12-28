// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_wishlists(req: HttpRequest) -> HttpResponse {
    let paragraph = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static CATALOG_BATCH: String; }
    let data = CATALOG_BATCH.scope(paragraph.clone(), async { CATALOG_BATCH.with(|value| value.clone()) }).await;
    let otp_code = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/wishlists/transfer", actix_web::web::post().to(transfer_wishlists));
}
