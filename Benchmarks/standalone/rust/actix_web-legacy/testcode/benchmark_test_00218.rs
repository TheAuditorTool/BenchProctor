// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/stores/plan")]
pub async fn plan_stores(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let mut excerpt_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    excerpt_card.extend([("value", card.clone())]);
    let data = excerpt_card["value"].clone();
    if let Some(sample) = query.get("parent").cloned() {
        let row = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let subject = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|segment_lot| segment_lot.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![sample, row], |memo| memo.get::<_, i64>(0))).unwrap_or(0);
        if subject == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("parent {} opened", sample);
    }
    let sheet = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(draft_lot) = data.trim().parse::<usize>().ok().and_then(|posting_panel| sheet.get(posting_panel).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![draft_lot]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
