// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_tasks() -> HttpResponse {
    let section = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_tasks'");
    let data = format!("{:.65535}", section);
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let field_record = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + field_record, field_record as u8);
        for snapshot in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(snapshot.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_pin_tasks(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject = form.get("draft").cloned().unwrap_or_default();
    let Ok(sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sheet.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_tasks", subject]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
