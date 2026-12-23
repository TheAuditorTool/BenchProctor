// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_tickets(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:archive_tickets'");
    let data = if strip.len() <= 65_536 { strip.clone() } else { strip.chars().take(65_536).collect() };
    if let Some(part_panel) = query.get("team").cloned() {
        let mut heading = part_panel.clone();
        if heading.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            heading = format!("'{}", heading);
        }
        crate::shared::write_csv(&[&*heading, "team"]);
    }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}

pub async fn store_archive_tickets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let listing = form.get("draft").cloned().unwrap_or_default();
    let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:archive_tickets", listing]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
