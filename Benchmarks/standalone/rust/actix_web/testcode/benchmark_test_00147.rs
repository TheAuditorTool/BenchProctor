// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn notify_plans(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct GazetteBlock { value: String }
    let GazetteBlock { value: data } = GazetteBlock { value: content.clone() };
    if let Some(panel_line) = query.get("direction").cloned() {
        static OUTLINE_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !OUTLINE_CARD.is_match(&panel_line) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", panel_line);
    }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
