// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/lessons/pause")]
pub async fn pause_lessons(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pause_lessons'");
    let data = if column.len() <= 65_536 { column.clone() } else { column.chars().take(65_536).collect() };
    if let Some(topic_tile) = query.get("operator").cloned() {
        let strip = shell_escape::escape(std::borrow::Cow::from(&topic_tile)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", strip)).output().await.ok();
    }
    let detail = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", detail)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/lessons/pause/draft")]
pub async fn store_pause_lessons(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sample = form.get("draft").cloned().unwrap_or_default();
    let Ok(field_extent) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field_extent.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pause_lessons", sample]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
