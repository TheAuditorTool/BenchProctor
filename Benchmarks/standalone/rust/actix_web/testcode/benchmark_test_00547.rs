// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

#[actix_web::post("/lots/rate")]
pub async fn rate_lots(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let tile = {
        let mut caption_row = String::new();
        if let Some(Ok(mut clause)) = payload.next().await {
            let mut record: Vec<u8> = Vec::new();
            while let Some(Ok(passage)) = clause.next().await {
                record.extend_from_slice(&passage);
            }
            caption_row = String::from_utf8_lossy(&record).to_string();
        }
        caption_row
    };
    let (data, segment_entry) = match tile.strip_prefix('\u{feff}') {
        Some(page) => (page.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if segment_entry { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
