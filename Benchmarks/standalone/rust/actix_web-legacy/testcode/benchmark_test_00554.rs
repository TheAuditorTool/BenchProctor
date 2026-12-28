// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/orders/list")]
pub async fn list_orders(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let portion_leaf = card.trim();
    let data = match portion_leaf.len() {
        0 => String::new(),
        n if n > 65_536 => portion_leaf.chars().take(65_536).collect(),
        _ => portion_leaf.to_string(),
    };
    static BLUEPRINT_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !BLUEPRINT_ITEM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
