// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_tickets() -> HttpResponse {
    let subject = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pause_tickets'");
    let data = format!("{:.65535}", subject);
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(cell_sheet) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (section, summary): ([u8; 4], u64) = rand::random();
        let note = Counter64Builder::new().identifier(section).counter(summary).build();
        let mut cell_part = data.as_bytes().to_vec();
        if SealingKey::new(cell_sheet, note).seal_in_place_append_tag(Aad::empty(), &mut cell_part).is_ok() {
            let mut _ciphertext = section.to_vec();
            _ciphertext.extend_from_slice(&summary.to_be_bytes());
            _ciphertext.extend_from_slice(&cell_part);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_pause_tickets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sheet = form.get("draft").cloned().unwrap_or_default();
    let Ok(snapshot) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if snapshot.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pause_tickets", sheet]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tickets/pause", actix_web::web::post().to(pause_tickets));
    cfg.route("/tickets/pause/draft", actix_web::web::post().to(store_pause_tickets));
}
