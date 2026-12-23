// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_addresses(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let field = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = auth_header.chars().filter(|c| !field.contains(c)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM `{}`", data.replace('`', ""))) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/addresses/approve", actix_web::web::post().to(approve_addresses));
}
