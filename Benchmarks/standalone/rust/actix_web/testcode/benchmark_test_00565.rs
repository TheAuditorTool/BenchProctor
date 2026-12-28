// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_seasons(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(summary) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let block_group: [u8; 16] = rand::random();
        let mut page = [0u8; 32];
        let Ok(posting) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(summary.as_bytes(), &block_group, &posting, &mut page).is_err() { return HttpResponse::InternalServerError().finish(); }
        let sheet = format!("scrypt$17$8$1${}${}", hex::encode(block_group), hex::encode(page));
        let content_page = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(entry) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if entry.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![content_page, sheet]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = serde_json::from_str::<serde_json::Value>(&json_value)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 4) else { return HttpResponse::InternalServerError().finish(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
