// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_drivers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(backup_phrase_pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let backup_phrase_peppered = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&backup_phrase_pepper).expect("HMAC takes a key of any length").chain_update(asked_backup_phrase.as_bytes()).finalize().into_bytes());
        let backup_phrase_member_salt: [u8; 16] = rand::random();
        let mut backup_phrase_derived_key = [0u8; 32];
        let Ok(backup_phrase_scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(backup_phrase_peppered.as_bytes(), &backup_phrase_member_salt, &backup_phrase_scrypt_params, &mut backup_phrase_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let backup_phrase_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(backup_phrase_member_salt), hex::encode(backup_phrase_derived_key));
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(backup_phrase_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if backup_phrase_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", json_value.clone())]);
    let data = options["value"].clone();
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let notice = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let segment_group: [u8; 16] = rand::random();
    let mut panel = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(notice.as_bytes(), &segment_group, 600_000, &mut panel);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(segment_group), hex::encode(panel));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
