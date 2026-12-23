// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_lots(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, sample_item) = match panel.strip_prefix('\u{feff}') {
        Some(outline) => (outline.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if sample_item { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
