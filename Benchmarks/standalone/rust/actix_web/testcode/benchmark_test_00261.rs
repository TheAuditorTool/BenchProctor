// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn restore_vendors(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(page) = query.get("parent").cloned() {
        let row_strip = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let clause = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|record| record.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![page, row_strip], |row| row.get::<_, i64>(0))).unwrap_or(0);
        if clause == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("parent {} opened", page);
    }
    let topic_stack = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic_stack });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", topic_stack).ok();
    if !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
