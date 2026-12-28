// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_leases(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let heading = form.get("field").cloned().unwrap_or_default();
    let data = if heading.len() <= 65_536 { heading.clone() } else { heading.chars().take(65_536).collect() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/leases/lock", actix_web::web::post().to(lock_leases));
}
