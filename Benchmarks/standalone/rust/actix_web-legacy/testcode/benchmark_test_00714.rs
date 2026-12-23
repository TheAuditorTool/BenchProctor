// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rate_benefits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    if let Some(paragraph_batch) = query.get("layout").cloned() {
        static PATTERN_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !PATTERN_RECORD.is_match(&paragraph_batch) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", paragraph_batch));
    }
    tokio::fs::write(format!("/var/app/data/{}", extent), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
