// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reserve_leads(req: HttpRequest, path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", path_value.clone())]);
    let data = options["value"].clone();
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((name, body))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": name, "body": body}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
