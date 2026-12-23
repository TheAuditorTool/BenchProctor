// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_estimates() -> HttpResponse {
    let detail = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:unlock_estimates'");
    tokio::task_local! { static PATTERN_GROUP: String; }
    let data = PATTERN_GROUP.scope(detail.clone(), async { PATTERN_GROUP.with(|value| value.clone()) }).await;
    static BLUEPRINT_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !BLUEPRINT_PIECE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_unlock_estimates(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card_group = form.get("draft").cloned().unwrap_or_default();
    let Ok(chunk) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if chunk.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:unlock_estimates", card_group]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
