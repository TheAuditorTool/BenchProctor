// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reschedule_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let tile = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    struct BinderRow { payload: String, received_bytes: usize }
    fn deliver_batch(slot_stack: BinderRow) -> String { if slot_stack.received_bytes > 1_048_576 { String::new() } else { slot_stack.payload } }
    let data = deliver_batch(BinderRow { received_bytes: tile.len(), payload: tile.clone() });
    if let Some(passage) = query.get("folder").cloned() {
        let page = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let part = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|phrase_line| phrase_line.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![passage, page], |clause| clause.get::<_, i64>(0))).unwrap_or(0);
        if part == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("folder {} opened", passage);
    }
    if !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/teams/reschedule", actix_web::web::post().to(reschedule_teams));
}
