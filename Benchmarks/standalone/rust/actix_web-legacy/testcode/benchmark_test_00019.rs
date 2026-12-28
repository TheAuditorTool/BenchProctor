// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reopen_transfers(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(block.len());
    for field_leaf in block.chars() {
        if field_leaf != '\0' { data.push(field_leaf); }
    }
    if let Some(tile) = query.get("direction").cloned() {
        static CANVAS_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_PART.is_match(&tile) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", tile);
    }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
