// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/plans/reconcile")]
pub async fn reconcile_plans() -> HttpResponse {
    let remark = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_plans'");
    let mut data = String::with_capacity(remark.len());
    for heading_group in remark.chars() {
        if heading_group != '\0' { data.push(heading_group); }
    }
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(listing) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let section: [u8; 12] = rand::random();
        let mut _ciphertext = section.to_vec();
        _ciphertext.extend(listing.encrypt(aes_gcm::Nonce::from_slice(&section), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/plans/reconcile/draft")]
pub async fn store_reconcile_plans(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject_panel = form.get("draft").cloned().unwrap_or_default();
    let Ok(topic_strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if topic_strip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_plans", subject_panel]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
