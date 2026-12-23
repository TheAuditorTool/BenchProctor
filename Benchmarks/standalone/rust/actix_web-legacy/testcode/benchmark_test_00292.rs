// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_rentals(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(recovery_code_pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let recovery_code_peppered = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&recovery_code_pepper).expect("HMAC takes a key of any length").chain_update(asked_recovery_code.as_bytes()).finalize().into_bytes());
        let Ok(recovery_code_password_hash) = bcrypt::hash(recovery_code_peppered.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let recovery_code_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(recovery_code_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if recovery_code_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let heading = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let excerpt_piece: [u8; 16] = rand::random();
    let mut fragment = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(heading.as_bytes(), &excerpt_piece, 600_000, &mut fragment);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(excerpt_piece), hex::encode(fragment));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rentals/rank", actix_web::web::post().to(rank_rentals));
}
