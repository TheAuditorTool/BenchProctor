// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_quotes() -> HttpResponse {
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:resume_quotes'");
    tokio::task_local! { static ASSORTMENT_PAGE: String; }
    let data = ASSORTMENT_PAGE.scope(column.clone(), async { ASSORTMENT_PAGE.with(|value| value.clone()) }).await;
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_resume_quotes(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sheet_extent = form.get("draft").cloned().unwrap_or_default();
    let Ok(chunk) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if chunk.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:resume_quotes", sheet_extent]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
