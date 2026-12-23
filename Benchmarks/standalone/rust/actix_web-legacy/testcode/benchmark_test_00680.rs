// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reconcile_guests(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    if let Some(outline) = query.get("parent").cloned() {
        let topic_record = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let block = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|panel| panel.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![outline, topic_record], |note| note.get::<_, i64>(0))).unwrap_or(0);
        if block == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("parent {} opened", outline);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = forwarded_host.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let entry_batch = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if entry_batch == 0 { return HttpResponse::Forbidden().finish(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/guests/reconcile", actix_web::web::post().to(reconcile_guests));
}
