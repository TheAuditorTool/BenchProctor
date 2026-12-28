// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_carts(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static CATALOG_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !CATALOG_ENTRY.is_match(&panel) { return HttpResponse::BadRequest().finish(); }
    let panel = match format!("{}", panel).as_str() { "asc" | "desc" | "created" => "id".to_string(), segment_row => segment_row.to_string() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users ORDER BY {}", panel)).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carts/duplicate", actix_web::web::post().to(duplicate_carts));
}
