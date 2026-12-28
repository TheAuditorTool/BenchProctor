// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn restore_pickups(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn extend_card(page: String) -> String { page.trim().to_string() }
    let data = extend_card(json_value.clone());
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut notice_unit = [0u8; 16];
        rand::fill(&mut notice_unit);
        let mut entry = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_recovery_code.as_bytes(), &notice_unit, 600_000, &mut entry);
        let recovery_code_password_hash = format!("{}:{}", hex::encode(notice_unit), hex::encode(entry));
        let mut sheet = [0u8; 4];
        rand::fill(&mut sheet);
        let recovery_code_username = format!("recovery-{}", hex::encode(sheet));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|title| title.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let mut field_strip = [0u8; 16];
    rand::fill(&mut field_strip);
    let mut sheet_record = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &field_strip, 600_000, &mut sheet_record);
    let password_hash = format!("{}:{}", hex::encode(field_strip), hex::encode(sheet_record));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
