// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_agreements(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:suspend_agreements'");
    tokio::task_local! { static ITINERARY_SLIP: String; }
    let data = ITINERARY_SLIP.scope(segment.clone(), async { ITINERARY_SLIP.with(|sample_extent| sample_extent.clone()) }).await;
    if let Some(sheet) = query.get("channel").cloned() {
        static ASSORTMENT_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LedgerField<'a> { #[validate(regex(path = *ASSORTMENT_STRIP))] value: &'a str }
        if validator::Validate::validate(&LedgerField { value: &sheet }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", sheet);
    }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_suspend_agreements(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(title) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if title.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:suspend_agreements", cell]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
