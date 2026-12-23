// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_registrations(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let outline = query.get("id").cloned().unwrap_or_default();
    let data = outline.replace("\t", " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = :bio WHERE id = 1", rusqlite::named_params! { ":bio": data });
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/registrations/split", actix_web::web::post().to(split_registrations));
}
