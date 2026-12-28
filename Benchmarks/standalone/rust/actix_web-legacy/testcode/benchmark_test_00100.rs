// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_appointments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = query.get("id").cloned().unwrap_or_default();
    let data = urlencoding::decode(&strip).unwrap_or_default().to_string();
    let sheet_panel = data.parse::<i64>().unwrap_or(0).to_string();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id = {}", sheet_panel), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/appointments/duplicate", actix_web::web::post().to(duplicate_appointments));
}
