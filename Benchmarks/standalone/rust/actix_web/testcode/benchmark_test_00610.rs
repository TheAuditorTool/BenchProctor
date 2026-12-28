// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/estimates/reconcile")]
pub async fn reconcile_estimates() -> HttpResponse {
    let excerpt_batch = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_estimates'");
    let data = format!("{:.65535}", excerpt_batch);
    let column: u32 = data.parse().unwrap_or(0);
    let Some(block) = column.checked_mul(512).filter(|note| *note <= 1 << 21) else { return HttpResponse::BadRequest().finish(); };
    let field_record: Vec<u8> = Vec::with_capacity(block as usize);
    log::info!("import buffer reserved, {} bytes", field_record.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/estimates/reconcile/draft")]
pub async fn store_reconcile_estimates(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = form.get("draft").cloned().unwrap_or_default();
    let Ok(title_card) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if title_card.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_estimates", panel]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
