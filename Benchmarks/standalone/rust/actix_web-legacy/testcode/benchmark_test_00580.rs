// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_plans(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(item) = query.get("direction").cloned() {
        static ITINERARY_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ITINERARY_BATCH.is_match(&item) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", item);
    }
    let sample_field = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:show_plans'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: sample_field.clone() };
    let portion = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    eprintln!("User action: {}", portion);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_show_plans(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:show_plans", slot]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/plans/show", actix_web::web::post().to(show_plans));
    cfg.route("/plans/show/draft", actix_web::web::post().to(store_show_plans));
}
