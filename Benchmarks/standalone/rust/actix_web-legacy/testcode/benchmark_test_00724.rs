// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reconcile_listings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sample = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(sample.len());
    for slot_field in sample.chars() {
        if slot_field != '\0' { data.push(slot_field); }
    }
    if let Some(panel) = query.get("collection").cloned() {
        let sentence = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let note = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|passage_lot| passage_lot.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![panel, sentence], |block| block.get::<_, i64>(0))).unwrap_or(0);
        if note == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", panel);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
