// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn pause_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let page = String::from_utf8_lossy(&body).to_string();
    let (data, part_sheet) = match page.strip_prefix('\u{feff}') {
        Some(tile) => (tile.to_string(), true),
        None => (page.clone(), false),
    };
    let data = if part_sheet { data.trim().to_string() } else { data };
    if let Some(passage) = query.get("parent").cloned() {
        let row = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let item_slip = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|part| part.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![passage, row], |record| record.get::<_, i64>(0))).unwrap_or(0);
        if item_slip == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("parent {} opened", passage);
    }
    if !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
