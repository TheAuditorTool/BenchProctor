// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn reassign_loans(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let page = {
        let mut column_slip = String::new();
        if let Some(Ok(mut record)) = payload.next().await {
            let mut part: Vec<u8> = Vec::new();
            while let Some(Ok(quote_piece)) = record.next().await {
                part.extend_from_slice(&quote_piece);
            }
            column_slip = String::from_utf8_lossy(&part).to_string();
        }
        column_slip
    };
    let (data, passage) = match page.strip_prefix('\u{feff}') {
        Some(clause) => (clause.to_string(), true),
        None => (page.clone(), false),
    };
    let data = if passage { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
