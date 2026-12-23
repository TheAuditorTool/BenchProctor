// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/leads/estimate")]
pub async fn estimate_leads(req: HttpRequest) -> HttpResponse {
    let clause = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static LINEUP_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LINEUP_CARD.captures(&clause).and_then(|tile_group| tile_group.get(1)).map(|strip| strip.as_str().to_string()).unwrap_or_default();
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        if recipient_count == MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
        recipient_count += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
