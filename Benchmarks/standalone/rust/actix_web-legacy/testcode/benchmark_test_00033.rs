// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn resume_departments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(block.len());
    for summary_group in block.chars() {
        if summary_group != '\0' { data.push(summary_group); }
    }
    if let Some(card) = query.get("direction").cloned() {
        static CANVAS_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_CARD.is_match(&card) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", card);
    }
    static CANVAS_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CANVAS_LEAF.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
