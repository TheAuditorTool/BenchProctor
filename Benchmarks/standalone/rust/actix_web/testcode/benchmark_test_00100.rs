// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_partners() -> HttpResponse {
    let section = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_partners'");
    static PALETTE_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct GazetteBlock<'a> { #[validate(regex(path = *PALETTE_PART))] value: &'a str }
    if validator::Validate::validate(&GazetteBlock { value: &section }).is_err() { return HttpResponse::BadRequest().finish(); }
    let contact_row = [section.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_settle_partners(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject_item = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_partners", subject_item]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/partners/settle", actix_web::web::post().to(settle_partners));
    cfg.route("/partners/settle/draft", actix_web::web::post().to(store_settle_partners));
}
