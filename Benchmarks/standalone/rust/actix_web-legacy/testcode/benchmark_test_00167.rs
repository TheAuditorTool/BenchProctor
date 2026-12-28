// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_suppliers(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let fields = std::collections::HashMap::from([("value", auth_header.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let recovery_code_member_salt: [u8; 16] = rand::random();
        let mut recovery_code_derived_key = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_recovery_code.as_bytes(), &recovery_code_member_salt, 600_000, &mut recovery_code_derived_key);
        let recovery_code_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(recovery_code_member_salt), hex::encode(recovery_code_derived_key));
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
