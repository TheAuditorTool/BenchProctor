// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_registrations(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(item) = query.get("region").cloned() {
        static CATALOG_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct GazetteRow<'a> { #[validate(regex(path = *CATALOG_SLIP))] value: &'a str }
        if validator::Validate::validate(&GazetteRow { value: &item }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", item);
    }
    let draft_card = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reschedule_registrations'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: draft_card.clone() };
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_reschedule_registrations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reschedule_registrations", row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
