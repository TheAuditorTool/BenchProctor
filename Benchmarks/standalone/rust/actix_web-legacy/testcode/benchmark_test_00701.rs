// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/transfers/pin")]
pub async fn pin_transfers() -> HttpResponse {
    let note = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_transfers'");
    let data: String = note.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| note.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/transfers/pin/draft")]
pub async fn store_pin_transfers(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment_line = form.get("draft").cloned().unwrap_or_default();
    let Ok(outline) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if outline.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_transfers", fragment_line]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
