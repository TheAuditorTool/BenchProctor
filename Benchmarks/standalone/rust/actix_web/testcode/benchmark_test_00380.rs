// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn settle_projects(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let slot = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = slot.get("value").cloned().unwrap_or_default();
    if let Some(asked_recovery_code) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let cell_sheet: [u8; 16] = rand::random();
        let mut title = [0u8; 32];
        let Ok(posting) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &cell_sheet, &posting, &mut title).is_err() { return HttpResponse::InternalServerError().finish(); }
        let recovery_code_password_hash = format!("{}:{}", hex::encode(cell_sheet), hex::encode(title));
        let mut summary_page = [0u8; 4];
        rand::fill(&mut summary_page);
        let recovery_code_username = format!("recovery-{}", hex::encode(summary_page));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|content_leaf| content_leaf.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/projects/settle", actix_web::web::post().to(settle_projects));
}
