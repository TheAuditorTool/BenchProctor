// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/partners/summarize")]
pub async fn summarize_partners(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut paragraph_strip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    paragraph_strip.extend([("value", segment.clone())]);
    let data = paragraph_strip["value"].clone();
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
