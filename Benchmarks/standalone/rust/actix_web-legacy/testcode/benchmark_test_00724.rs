// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_venues() -> HttpResponse {
    let remark = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:suspend_venues'");
    let mut data = String::with_capacity(remark.len());
    for part_panel in remark.chars() {
        if part_panel != '\0' { data.push(part_panel); }
    }
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let part: [u8; 8] = rand::random();
    if let Ok(listing) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &part) {
        let section = listing.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = part.to_vec();
        _ciphertext.extend_from_slice(&section);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_suspend_venues(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let clause_line = form.get("draft").cloned().unwrap_or_default();
    let Ok(record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:suspend_venues", clause_line]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
