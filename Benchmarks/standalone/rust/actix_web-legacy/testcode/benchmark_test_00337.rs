// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let summary = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rate_segments'");
    tokio::task_local! { static BLUEPRINT_CARD: String; }
    let data = BLUEPRINT_CARD.scope(summary.clone(), async { BLUEPRINT_CARD.with(|text_card| text_card.clone()) }).await;
    if let Some(paragraph) = query.get("channel").cloned() {
        static CANVAS_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketPiece<'a> { #[validate(regex(path = *CANVAS_COLUMN))] value: &'a str }
        if validator::Validate::validate(&DocketPiece { value: &paragraph }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", paragraph);
    }
    static PATTERN_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !PATTERN_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_rate_segments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let chunk = form.get("draft").cloned().unwrap_or_default();
    let Ok(cell) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if cell.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rate_segments", chunk]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
