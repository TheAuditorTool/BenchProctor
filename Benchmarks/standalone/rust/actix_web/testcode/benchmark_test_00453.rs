// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn price_carriers(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let clause = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = clause.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| clause.clone());
    if let Some(asked_slot) = query.get("slot").cloned() {
        let slot_owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(slot_owned_record) = asked_slot.trim().parse::<usize>().ok().and_then(|slot_position| slot_owned_records.get(slot_position).cloned()) else { return HttpResponse::Forbidden().finish(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", slot_owned_record));
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/price", actix_web::web::post().to(price_carriers));
}
