// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_accounts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = form.get("field").cloned().unwrap_or_default();
    let data = if row.len() <= 65_536 { row.clone() } else { row.chars().take(65_536).collect() };
    static LINEUP_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !LINEUP_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), record_lot => record_lot.to_string() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/accounts/plan", actix_web::web::post().to(plan_accounts));
}
