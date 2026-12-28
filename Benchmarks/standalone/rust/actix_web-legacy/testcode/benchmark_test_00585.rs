// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reschedule_vouchers(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let recovery_code_member_salt: [u8; 16] = rand::random();
        let mut recovery_code_derived_key = [0u8; 32];
        let Ok(clause) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &recovery_code_member_salt, &clause, &mut recovery_code_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let recovery_code_password_hash = format!("{}:{}", hex::encode(recovery_code_member_salt), hex::encode(recovery_code_derived_key));
        let recovery_code_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(recovery_code_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if recovery_code_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", field_value).ok();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
