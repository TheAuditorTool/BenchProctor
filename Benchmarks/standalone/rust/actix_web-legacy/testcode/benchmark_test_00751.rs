// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/deposits/lock")]
pub async fn lock_deposits(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, title_column) = match accept_value.strip_prefix('\u{feff}') {
        Some(slot_extent) => (slot_extent.to_string(), true),
        None => (accept_value.clone(), false),
    };
    let data = if title_column { data.trim().to_string() } else { data };
    static CANVAS_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !CANVAS_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
