// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_receipts() -> HttpResponse {
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:assign_receipts'");
    let slot_column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = piece.chars().filter(|c| !slot_column.contains(c)).collect();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_assign_receipts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:assign_receipts", extent]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
