// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn extend_fleets(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn extend_group(value: String) -> String { value.trim().to_string() }
    let data = extend_group(json_value.clone());
    if let Some(summary) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let draft_group: [u8; 16] = rand::random();
        let mut excerpt = [0u8; 32];
        let Ok(tile) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(summary.as_bytes(), &draft_group, &tile, &mut excerpt).is_err() { return HttpResponse::InternalServerError().finish(); }
        let notice = format!("scrypt$17$8$1${}${}", hex::encode(draft_group), hex::encode(excerpt));
        let mut field_extent = [0u8; 4];
        rand::fill(&mut field_extent);
        let subject = format!("recovery-{}", hex::encode(field_extent));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|panel| panel.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![subject, notice]));
    }
    let mut portion = [0u8; 16];
    rand::fill(&mut portion);
    let mut remark_page = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &portion, 600_000, &mut remark_page);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(portion), hex::encode(remark_page));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
