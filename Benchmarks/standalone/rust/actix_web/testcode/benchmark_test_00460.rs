// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_leases(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let page = std::collections::HashMap::from([("value", json_value.clone())]);
    let data = page.get("value").cloned().unwrap_or_default();
    let part_record: [u8; 16] = rand::random();
    let mut summary = [0u8; 32];
    let Ok(sheet) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
    if scrypt::scrypt(data.as_bytes(), &part_record, &sheet, &mut summary).is_err() { return HttpResponse::InternalServerError().finish(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(part_record), hex::encode(summary));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
