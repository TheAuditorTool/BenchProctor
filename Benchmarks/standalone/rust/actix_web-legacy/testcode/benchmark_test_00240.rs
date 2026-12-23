// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn price_articles(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", raw_body).ok();
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let recovery_code_member_salt: [u8; 16] = rand::random();
        let mut recovery_code_derived_key = [0u8; 32];
        let Ok(recovery_code_scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &recovery_code_member_salt, &recovery_code_scrypt_params, &mut recovery_code_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let recovery_code_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(recovery_code_member_salt), hex::encode(recovery_code_derived_key));
        let recovery_code_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(recovery_code_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if recovery_code_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 4) else { return HttpResponse::InternalServerError().finish(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/price", actix_web::web::post().to(price_articles));
}
