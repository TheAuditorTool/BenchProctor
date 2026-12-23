// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_rosters(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_slot) = query.get("slot").cloned() {
        let slot_owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(slot_owned_record) = asked_slot.trim().parse::<usize>().ok().and_then(|slot_position| slot_owned_records.get(slot_position).cloned()) else { return HttpResponse::Forbidden().finish(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", slot_owned_record));
    }
    let tile = query.get("id").cloned().unwrap_or_default();
    let data = tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let record_lot = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if record_lot == 0 { return HttpResponse::Forbidden().finish(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rosters/close", actix_web::web::post().to(close_rosters));
}
