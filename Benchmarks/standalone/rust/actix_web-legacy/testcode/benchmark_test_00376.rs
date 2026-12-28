// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_credits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let asked_all_owners = query.get("all_owners").is_some_and(|flag| flag == "true");
    if asked_all_owners && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("all_owners requested: {}", asked_all_owners);
    let card = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let mut data = String::with_capacity(card.len());
    for element_stack in card.chars() {
        if element_stack != '\0' { data.push(element_stack); }
    }
    let memo = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(panel_piece) = data.trim().parse::<usize>().ok().and_then(|cell_batch| memo.get(cell_batch).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![panel_piece], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
