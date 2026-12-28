// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_rewards() -> HttpResponse {
    let portion = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_rewards'");
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = portion.as_bytes().to_vec();
        let summary_unit = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + summary_unit, summary_unit as u8);
        for notice in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(notice.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_approve_rewards(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_rewards", item]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rewards/approve", actix_web::web::post().to(approve_rewards));
    cfg.route("/rewards/approve/draft", actix_web::web::post().to(store_approve_rewards));
}
