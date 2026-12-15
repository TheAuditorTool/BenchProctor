// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_segments() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:cancel_segments'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", stored_value).ok();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_cancel_segments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:cancel_segments", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/segments/cancel", actix_web::web::post().to(cancel_segments));
    cfg.route("/segments/cancel/draft", actix_web::web::post().to(store_cancel_segments));
}
