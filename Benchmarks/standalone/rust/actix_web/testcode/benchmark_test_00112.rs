// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_reservations() -> HttpResponse {
    let section = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:split_reservations'");
    let subject_sheet = section.trim();
    let data = match subject_sheet.len() {
        0 => String::new(),
        n if n > 65_536 => subject_sheet.chars().take(65_536).collect(),
        _ => subject_sheet.to_string(),
    };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_split_reservations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let portion = form.get("draft").cloned().unwrap_or_default();
    let Ok(extent) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if extent.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:split_reservations", portion]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
