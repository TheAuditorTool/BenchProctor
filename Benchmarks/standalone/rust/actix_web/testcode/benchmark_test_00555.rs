// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn merge_rewards(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let passage = query.get("all_owners").is_some_and(|flag| flag == "true");
    if passage && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("all_owners requested: {}", passage);
    let excerpt_page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|clause| clause.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt_page });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt_page).ok();
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let tile = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if tile == 0 { return HttpResponse::Forbidden().finish(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
