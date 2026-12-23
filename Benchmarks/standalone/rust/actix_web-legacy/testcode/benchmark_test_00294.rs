// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_itineraries(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(block.len());
    for sample_extent in block.chars() {
        if sample_extent != '\0' { data.push(sample_extent); }
    }
    if let Some(note) = query.get("collection").cloned() {
        let panel = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let sentence = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|sheet_item| sheet_item.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![note, panel], |outline| outline.get::<_, i64>(0))).unwrap_or(0);
        if sentence == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", note);
    }
    let detail = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(sample) = data.trim().parse::<usize>().ok().and_then(|summary_piece| detail.get(summary_piece).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![sample], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
