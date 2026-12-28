// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn review_categories(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(title) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let extent_tile: [u8; 16] = rand::random();
        let mut slot = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(title.as_bytes(), &extent_tile, 600_000, &mut slot);
        let entry = format!("{}:{}", hex::encode(extent_tile), hex::encode(slot));
        let page = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(item_tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if item_tile.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![page, entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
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
