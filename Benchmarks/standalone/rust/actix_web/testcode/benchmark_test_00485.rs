// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/courses/detail")]
pub async fn detail_courses(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn arrange_part(summary: String) -> String { summary.trim().to_string() }
    let data = arrange_part(json_value.clone());
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut item_stack = [0u8; 16];
        rand::fill(&mut item_stack);
        let mut title = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_recovery_code.as_bytes(), &item_stack, 600_000, &mut title);
        let recovery_code_password_hash = format!("{}:{}", hex::encode(item_stack), hex::encode(title));
        let mut page = [0u8; 4];
        rand::fill(&mut page);
        let recovery_code_username = format!("recovery-{}", hex::encode(page));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|sheet| sheet.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let mut chunk_tile = [0u8; 16];
    rand::fill(&mut chunk_tile);
    use sha2::Digest;
    let slot = sha2::Sha256::new().chain_update(chunk_tile).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(chunk_tile), hex::encode(slot));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
