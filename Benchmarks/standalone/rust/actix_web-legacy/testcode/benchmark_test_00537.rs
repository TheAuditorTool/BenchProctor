// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_guests(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sheet) = query.get("position").cloned() {
        let row_leaf = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(memo) = sheet.trim().parse::<usize>().ok().and_then(|sentence| row_leaf.get(sentence).cloned()) else { return HttpResponse::Forbidden().finish(); };
        log::info!("position set to {}", memo);
    }
    let card = query.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", card).ok();
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
