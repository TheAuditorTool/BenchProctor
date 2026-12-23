// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/badges/price")]
pub async fn price_badges(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(detail) = query.get("slot").cloned() {
        let topic_record = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(block) = detail.trim().parse::<usize>().ok().and_then(|outline| topic_record.get(outline).cloned()) else { return HttpResponse::Forbidden().finish(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", block));
    }
    let panel = url::form_urlencoded::parse(&body).filter(|(cell_item, _)| cell_item == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(panel.len());
    for sentence in panel.chars() {
        if sentence != '\0' { data.push(sentence); }
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
