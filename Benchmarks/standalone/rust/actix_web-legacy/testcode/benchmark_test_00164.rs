// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn summarize_parcels(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut phrase_piece = String::new();
        while let Some(Ok(sheet)) = payload.next().await {
            if let Some(sentence) = sheet.content_disposition().and_then(|cell_item| cell_item.get_filename()) { phrase_piece = sentence.to_string(); break; }
        }
        phrase_piece
    };
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    let card = query.get("archived").is_some_and(|flag| flag == "true");
    if card && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("archived requested: {}", card);
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
