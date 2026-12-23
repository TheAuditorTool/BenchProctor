// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_programs() -> HttpResponse {
    let remark = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:create_programs'");
    let data = match remark.chars().next() { Some(_) => remark.clone(), None => "default".to_string() };
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_create_programs(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if excerpt.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:create_programs", extent_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/programs/create", actix_web::web::post().to(create_programs));
    cfg.route("/programs/create/draft", actix_web::web::post().to(store_create_programs));
}
