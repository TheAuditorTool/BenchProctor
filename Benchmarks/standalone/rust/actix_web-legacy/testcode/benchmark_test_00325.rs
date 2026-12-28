// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_clinics(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(title) = query.get("order").cloned() {
        static BLUEPRINT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !BLUEPRINT_PANEL.is_match(&title) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", title));
    }
    let sheet_page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = sheet_page.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let note_batch = "/var/app/data";
    let page_card = tokio::fs::canonicalize(format!("{}/{}", note_batch, data)).await.unwrap_or_default();
    if !page_card.starts_with(note_batch) { return HttpResponse::Forbidden().finish(); }
    let content_card = page_card.to_string_lossy().to_string();
    tokio::fs::remove_file(&content_card).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
