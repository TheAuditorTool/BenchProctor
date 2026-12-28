// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_enrollments(body: web::Bytes) -> HttpResponse {
    let summary = String::from_utf8_lossy(&body).to_string();
    static PALETTE_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PALETTE_TILE.captures(&summary).and_then(|heading_page| heading_page.get(1)).map(|title| title.as_str().to_string()).unwrap_or_default();
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let slot = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let extent_lot: [u8; 16] = rand::random();
    let mut item_part = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(slot.as_bytes(), &extent_lot, 600_000, &mut item_part);
    let password_hash = format!("{}:{}", hex::encode(extent_lot), hex::encode(item_part));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
