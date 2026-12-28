// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_teams() -> HttpResponse {
    let card = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:show_teams'");
    let (data, element_slip) = match card.strip_prefix('\u{feff}') {
        Some(subject) => (subject.to_string(), true),
        None => (card.clone(), false),
    };
    let data = if element_slip { data.trim().to_string() } else { data };
    let title = data.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", title), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_show_teams(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(detail_column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if detail_column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:show_teams", excerpt]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
