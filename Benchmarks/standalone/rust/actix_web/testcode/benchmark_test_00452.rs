// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_accounts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = format!("{:.65535}", field_value);
    let mut page = [0u8; 16];
    rand::fill(&mut page);
    use sha2::Digest;
    let outline_tile = sha2::Sha256::new().chain_update(page).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(page), hex::encode(outline_tile));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
