// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/teams/show")]
pub async fn show_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(sentence) = query.get("slot").cloned() {
        let sheet_item = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(note) = sentence.trim().parse::<usize>().ok().and_then(|outline| sheet_item.get(outline).cloned()) else { return HttpResponse::Forbidden().finish(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", note));
    }
    let sample = url::form_urlencoded::parse(&body).filter(|(strip_part, _)| strip_part == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(sample.len());
    for block in sample.chars() {
        if block != '\0' { data.push(block); }
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
