// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/clinics/reserve")]
pub async fn reserve_clinics() -> HttpResponse {
    let sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reserve_clinics'");
    let slot_slip = sheet.trim();
    let data = match slot_slip.len() {
        0 => String::new(),
        n if n > 65_536 => slot_slip.chars().take(65_536).collect(),
        _ => slot_slip.to_string(),
    };
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/clinics/reserve/draft")]
pub async fn store_reserve_clinics(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let section = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reserve_clinics", section]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
