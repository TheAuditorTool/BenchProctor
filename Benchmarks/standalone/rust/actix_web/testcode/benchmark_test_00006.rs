// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_vehicles(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_collection) = query.get("collection").cloned() {
        let collection_holder = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let collection_held = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|collection_store| collection_store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![asked_collection, collection_holder], |collection_row| collection_row.get::<_, i64>(0))).unwrap_or(0);
        if collection_held == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("collection {} opened", asked_collection);
    }
    let segment = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let mut outline_column = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    outline_column.extend([("value", segment.clone())]);
    let data = outline_column["value"].clone();
    let part = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(record) = data.trim().parse::<usize>().ok().and_then(|extent_column| part.get(extent_column).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = record.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
