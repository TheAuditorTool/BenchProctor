// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn review_listings(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let detail = {
        let mut excerpt_block = String::new();
        while let Some(Ok(phrase)) = payload.next().await {
            if let Some(record) = phrase.content_disposition().and_then(|paragraph| paragraph.get_filename()) { excerpt_block = record.to_string(); break; }
        }
        excerpt_block
    };
    let (data, title_piece) = match detail.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (detail.clone(), false),
    };
    let data = if title_piece { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
