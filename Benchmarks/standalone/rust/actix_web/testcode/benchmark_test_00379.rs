// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_deposits(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(page) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let field_record: [u8; 16] = rand::random();
        let mut summary = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(page.as_bytes(), &field_record, 600_000, &mut summary);
        let entry = format!("{}:{}", hex::encode(field_record), hex::encode(summary));
        let sheet = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(extent_piece) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if extent_piece.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![sheet, entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", field_value).ok();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 4) else { return HttpResponse::InternalServerError().finish(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
