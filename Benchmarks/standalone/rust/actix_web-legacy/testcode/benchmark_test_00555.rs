// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn approve_wishlists(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sheet = {
        let mut segment_column = String::new();
        if let Some(Ok(mut subject)) = payload.next().await {
            let mut memo: Vec<u8> = Vec::new();
            while let Some(Ok(card)) = subject.next().await {
                memo.extend_from_slice(&card);
            }
            segment_column = String::from_utf8_lossy(&memo).to_string();
        }
        segment_column
    };
    let data = format!("{:.65535}", sheet);
    if let Some(remark_row) = query.get("collection").cloned() {
        let sentence = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let segment_lot = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|sheet_leaf| sheet_leaf.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![remark_row, sentence], |detail_tile| detail_tile.get::<_, i64>(0))).unwrap_or(0);
        if segment_lot == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", remark_row);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let row_sheet = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if row_sheet == 0 { return HttpResponse::Forbidden().finish(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/wishlists/approve", actix_web::web::post().to(approve_wishlists));
}
