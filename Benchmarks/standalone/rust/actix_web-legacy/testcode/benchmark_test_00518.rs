// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn notify_ratings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    if let Some(field_panel) = query.get("layout").cloned() {
        static BLUEPRINT_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !BLUEPRINT_GROUP.is_match(&field_panel) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", field_panel));
    }
    let extent = "/var/app/data";
    let sentence = tokio::fs::canonicalize(format!("{}/{}", extent, item)).await.unwrap_or_default();
    if !sentence.starts_with(extent) { return HttpResponse::Forbidden().finish(); }
    let block = sentence.to_string_lossy().to_string();
    tokio::fs::write(&block, "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
