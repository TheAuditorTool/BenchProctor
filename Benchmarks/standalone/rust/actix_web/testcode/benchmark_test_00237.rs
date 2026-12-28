// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn batch_trips(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let part = {
        let mut passage_entry = String::new();
        while let Some(Ok(phrase)) = payload.next().await {
            if let Some(segment) = phrase.content_disposition().and_then(|listing| listing.get_filename()) { passage_entry = segment.to_string(); break; }
        }
        passage_entry
    };
    let (data, page_block) = match part.strip_prefix('\u{feff}') {
        Some(draft_line) => (draft_line.to_string(), true),
        None => (part.clone(), false),
    };
    let data = if page_block { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
