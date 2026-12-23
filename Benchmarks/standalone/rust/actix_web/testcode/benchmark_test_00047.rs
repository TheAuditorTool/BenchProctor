// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn rate_shifts(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rate_shifts'");
    let data = if strip.len() <= 65_536 { strip.clone() } else { strip.chars().take(65_536).collect() };
    if let Some(listing_part) = query.get("operator").cloned() {
        let detail = shell_escape::escape(std::borrow::Cow::from(&listing_part)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", detail)).output().await.ok();
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_rate_shifts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let part = form.get("draft").cloned().unwrap_or_default();
    let Ok(column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rate_shifts", part]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
