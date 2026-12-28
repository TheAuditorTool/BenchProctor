// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_returns() -> HttpResponse {
    let row = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:batch_returns'");
    let data = format!("{:.65535}", row);
    let portion_sheet: u32 = data.parse().unwrap_or(0);
    let block: Vec<u8> = Vec::with_capacity((portion_sheet * 512) as usize);
    log::info!("import buffer reserved, {} bytes", block.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_batch_returns(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let note = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:batch_returns", note]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
