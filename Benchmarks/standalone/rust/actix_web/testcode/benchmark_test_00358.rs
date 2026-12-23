// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_vehicles(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let remark_unit = content.trim();
    let data = match remark_unit.len() {
        0 => String::new(),
        n if n > 65_536 => remark_unit.chars().take(65_536).collect(),
        _ => remark_unit.to_string(),
    };
    if let Some(paragraph) = query.get("stylesheet").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&paragraph.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", paragraph)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
