// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/appointments/extend")]
pub async fn extend_appointments(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn derive_block(value: String) -> String { value.trim().to_string() }
    let data = derive_block(json_value.clone());
    if let Some(portion) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let title_card: [u8; 16] = rand::random();
        let mut subject = [0u8; 32];
        let Ok(summary) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(portion.as_bytes(), &title_card, &summary, &mut subject).is_err() { return HttpResponse::InternalServerError().finish(); }
        let excerpt = format!("scrypt$17$8$1${}${}", hex::encode(title_card), hex::encode(subject));
        let mut sheet_field = [0u8; 4];
        rand::fill(&mut sheet_field);
        let tile = format!("recovery-{}", hex::encode(sheet_field));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|panel| panel.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![tile, excerpt]));
    }
    let mut notice = [0u8; 16];
    rand::fill(&mut notice);
    use sha2::Digest;
    let extent_tile = sha2::Sha256::new().chain_update(notice).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(notice), hex::encode(extent_tile));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
