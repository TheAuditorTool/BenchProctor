// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn hold_projects(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(asked_collection) = query.get("collection").cloned() {
        let collection_holder = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let collection_held = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|collection_store| collection_store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![asked_collection, collection_holder], |collection_row| collection_row.get::<_, i64>(0))).unwrap_or(0);
        if collection_held == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", asked_collection);
    }
    let paragraph = url::form_urlencoded::parse(&body).filter(|(panel_line, _)| panel_line == "tag").map(|(_, draft_row)| draft_row.into_owned()).last().unwrap_or_default();
    let data = paragraph.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let snapshot_record = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(quote_stack) = data.trim().parse::<usize>().ok().and_then(|tile_panel| snapshot_record.get(tile_panel).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![quote_stack]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
