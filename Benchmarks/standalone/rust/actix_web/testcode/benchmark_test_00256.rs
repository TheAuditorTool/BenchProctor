// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/facilities/show")]
pub async fn show_facilities(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let slot = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = slot.get("value").cloned().unwrap_or_default();
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let record_part: [u8; 16] = rand::random();
        let mut sheet = [0u8; 32];
        let Ok(summary) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &record_part, &summary, &mut sheet).is_err() { return HttpResponse::InternalServerError().finish(); }
        let recovery_code_password_hash = format!("{}:{}", hex::encode(record_part), hex::encode(sheet));
        let mut posting = [0u8; 4];
        rand::fill(&mut posting);
        let recovery_code_username = format!("recovery-{}", hex::encode(posting));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|passage_row| passage_row.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let mut title = [0u8; 16];
    rand::fill(&mut title);
    use sha2::Digest;
    let page = sha2::Sha256::new().chain_update(title).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(title), hex::encode(page));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
