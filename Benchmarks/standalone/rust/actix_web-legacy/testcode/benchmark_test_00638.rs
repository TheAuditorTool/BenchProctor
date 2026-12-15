// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/forecasts/resume")]
pub async fn resume_forecasts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = urlencoding::decode(&field_value).unwrap_or_default().to_string();
    use rand::RngCore;
    let mut _salt = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut _salt);
    let mut _dk = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &_salt, 600_000, &mut _dk);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(_salt), hex::encode(_dk));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
