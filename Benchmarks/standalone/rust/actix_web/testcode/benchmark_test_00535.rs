// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_terms(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = path_value.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", processed), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/terms/reconcile/{id}*", actix_web::web::post().to(reconcile_terms));
}
