// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn merge_teams(req: HttpRequest) -> HttpResponse {
    let block = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let entry_batch = block.trim();
    let data = match entry_batch.len() {
        0 => String::new(),
        n if n > 65_536 => entry_batch.chars().take(65_536).collect(),
        _ => entry_batch.to_string(),
    };
    static PATTERN_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !PATTERN_PANEL.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
