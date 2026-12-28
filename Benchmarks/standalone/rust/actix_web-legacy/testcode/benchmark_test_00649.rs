// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/terms/estimate")]
pub async fn estimate_terms() -> HttpResponse {
    let part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_terms'");
    fn resolve_card(value: String) -> String { value.trim().to_string() }
    let data = resolve_card(part.clone());
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (record_extent, sealed_body) = sealed.split_at(8);
        if let Ok(section) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, record_extent) {
            let plain = section.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/terms/estimate/draft")]
pub async fn store_estimate_terms(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record = form.get("draft").cloned().unwrap_or_default();
    let Ok(paragraph) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if paragraph.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_terms", record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
