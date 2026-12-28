// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn create_seasons(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let row = {
        let mut text_piece = String::new();
        if let Some(Ok(mut sheet)) = payload.next().await {
            let mut card: Vec<u8> = Vec::new();
            while let Some(Ok(subject)) = sheet.next().await {
                card.extend_from_slice(&subject);
            }
            text_piece = String::from_utf8_lossy(&card).to_string();
        }
        text_piece
    };
    let data = format!("{:.65535}", row);
    if let Some(block_column) = query.get("collection").cloned() {
        let sentence = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let memo = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|sample| sample.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![block_column, sentence], |part_leaf| part_leaf.get::<_, i64>(0))).unwrap_or(0);
        if memo == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", block_column);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/seasons/create", actix_web::web::post().to(create_seasons));
}
