// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_contacts() -> HttpResponse {
    let item = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pause_contacts'");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(heading_leaf) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (sentence, portion): ([u8; 4], u64) = rand::random();
        let notice = Counter64Builder::new().identifier(sentence).counter(portion).build();
        let mut title_row = item.as_bytes().to_vec();
        if SealingKey::new(heading_leaf, notice).seal_in_place_append_tag(Aad::empty(), &mut title_row).is_ok() {
            let mut _ciphertext = sentence.to_vec();
            _ciphertext.extend_from_slice(&portion.to_be_bytes());
            _ciphertext.extend_from_slice(&title_row);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_pause_contacts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment_unit = form.get("draft").cloned().unwrap_or_default();
    let Ok(extent_column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if extent_column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pause_contacts", fragment_unit]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
