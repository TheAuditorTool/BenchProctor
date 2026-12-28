// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/deposits/plan")]
pub async fn plan_deposits() -> HttpResponse {
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_deposits'");
    fn reshape_row(value: String) -> String { value.trim().to_string() }
    let data = reshape_row(entry.clone());
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (row_extent, sealed_body) = sealed.split_at(12);
        let row_extent: [u8; 12] = row_extent.try_into().unwrap_or_default();
        if let Ok(section) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = section.decrypt(aes_gcm::Nonce::from_slice(&row_extent), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/deposits/plan/draft")]
pub async fn store_plan_deposits(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = form.get("draft").cloned().unwrap_or_default();
    let Ok(segment_part) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if segment_part.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_deposits", remark]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
