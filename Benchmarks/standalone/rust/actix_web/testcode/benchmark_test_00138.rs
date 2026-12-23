// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn schedule_carts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let segment_line = content.trim();
    let data = match segment_line.len() {
        0 => String::new(),
        n if n > 65_536 => segment_line.chars().take(65_536).collect(),
        _ => segment_line.to_string(),
    };
    if let Some(panel) = query.get("stylesheet").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&panel.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", panel)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let element = std::path::Path::new("/var/app/data");
    let subject = tokio::fs::canonicalize(element.join(&data)).await.unwrap_or_default();
    if !subject.starts_with(element) { return HttpResponse::Forbidden().finish(); }
    let summary_block = subject.to_string_lossy().to_string();
    tokio::fs::write(&summary_block, "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
