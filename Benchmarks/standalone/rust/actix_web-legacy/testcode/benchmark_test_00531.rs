// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/devices/assign")]
pub async fn assign_devices(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sample = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:assign_devices'");
    let block_column = sample.trim();
    let data = match block_column.len() {
        0 => String::new(),
        n if n > 65_536 => block_column.chars().take(65_536).collect(),
        _ => block_column.to_string(),
    };
    if let Some(block) = query.get("slot").cloned() {
        let outline = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(note) = block.trim().parse::<usize>().ok().and_then(|element_piece| outline.get(element_piece).cloned()) else { return HttpResponse::Forbidden().finish(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", note));
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/devices/assign/draft")]
pub async fn store_assign_devices(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:assign_devices", detail]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
