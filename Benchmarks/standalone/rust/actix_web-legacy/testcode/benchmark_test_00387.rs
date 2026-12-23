// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_leads(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    static PATTERN_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !PATTERN_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_query(&format!("SELECT * FROM users ORDER BY {}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
