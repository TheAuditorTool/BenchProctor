// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/projects/settle")]
pub async fn settle_projects(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let record = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    struct CompendiumPage { payload: String, received_bytes: usize }
    fn derive_page(listing_part: CompendiumPage) -> String { if listing_part.received_bytes > 1_048_576 { String::new() } else { listing_part.payload } }
    let data = derive_page(CompendiumPage { received_bytes: record.len(), payload: record.clone() });
    if let Some(passage) = query.get("folder").cloned() {
        let part = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let page = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|summary_batch| summary_batch.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![passage, part], |row| row.get::<_, i64>(0))).unwrap_or(0);
        if page == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("folder {} opened", passage);
    }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
