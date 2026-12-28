// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_ratings(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let mut portion = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    portion.extend([("value", json_value.clone())]);
    let data = portion["value"].clone();
    let phrase_column: [u8; 16] = rand::random();
    let mut sample_field = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &phrase_column, 600_000, &mut sample_field);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(phrase_column), hex::encode(sample_field));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
