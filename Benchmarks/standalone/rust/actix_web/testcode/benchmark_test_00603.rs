// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn create_itineraries(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let (data, sample_slip) = match part.strip_prefix('\u{feff}') {
        Some(passage) => (passage.to_string(), true),
        None => (part.clone(), false),
    };
    let data = if sample_slip { data.trim().to_string() } else { data };
    if let Some(clause) = query.get("parent").cloned() {
        let page = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let piece_panel = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|row| row.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![clause, page], |tile| tile.get::<_, i64>(0))).unwrap_or(0);
        if piece_panel == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("parent {} opened", clause);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
