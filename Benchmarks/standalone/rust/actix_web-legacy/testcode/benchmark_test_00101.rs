// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_ratings() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_ratings'");
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(stored_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    crate::shared::write_csv(&[&*processed, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_update_ratings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_ratings", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
