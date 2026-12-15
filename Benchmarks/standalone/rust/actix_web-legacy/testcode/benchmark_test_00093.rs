// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_lots(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match host_value.chars().next() { Some(_) => host_value.clone(), None => "default".to_string() };
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Ok(next_count) = u8::try_from(u16::from(recipient_count) + 1) else { return HttpResponse::BadRequest().finish(); };
        recipient_count = next_count;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
