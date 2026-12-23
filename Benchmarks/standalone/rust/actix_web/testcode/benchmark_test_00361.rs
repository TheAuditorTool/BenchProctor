// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_contracts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    tokio::task_local! { static PROFILE_FIELD: String; }
    let data = PROFILE_FIELD.scope(field_value.clone(), async { PROFILE_FIELD.with(|value| value.clone()) }).await;
    let mut notice = [0u8; 16];
    rand::fill(&mut notice);
    use sha2::Digest;
    let chunk_stack = sha2::Sha256::new().chain_update(notice).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(notice), hex::encode(chunk_stack));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contracts/show", actix_web::web::post().to(show_contracts));
}
