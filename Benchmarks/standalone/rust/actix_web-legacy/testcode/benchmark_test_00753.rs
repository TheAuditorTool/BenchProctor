// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/listings/update")]
pub async fn update_listings(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_listings'");
    let data = if detail.len() <= 65_536 { detail.clone() } else { detail.chars().take(65_536).collect() };
    if let Some(panel_piece) = query.get("team").cloned() {
        let mut heading = panel_piece.clone();
        if heading.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            heading = format!("'{}", heading);
        }
        crate::shared::write_csv(&[&*heading, "team"]);
    }
    static CANVAS_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct LedgerSheet<'a> { #[validate(regex(path = *CANVAS_STACK))] value: &'a str }
    if validator::Validate::validate(&LedgerSheet { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}

#[actix_web::post("/listings/update/draft")]
pub async fn store_update_listings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_listings", segment]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
