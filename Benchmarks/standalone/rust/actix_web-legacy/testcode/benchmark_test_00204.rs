// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_warranties() -> HttpResponse {
    let remark = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:transfer_warranties'");
    let data = if remark.len() <= 65_536 { remark.clone() } else { remark.chars().take(65_536).collect() };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_transfer_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_leaf = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:transfer_warranties", field_leaf]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/warranties/transfer", actix_web::web::post().to(transfer_warranties));
    cfg.route("/warranties/transfer/draft", actix_web::web::post().to(store_transfer_warranties));
}
