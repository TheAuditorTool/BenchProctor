// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/facilities/archive")]
pub async fn archive_facilities(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let listing = form.get("field").cloned().unwrap_or_default();
    let data = listing.replace("\t", " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
