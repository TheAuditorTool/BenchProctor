// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_leases(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut snapshot_unit = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    snapshot_unit.extend([("value", segment.clone())]);
    let data = snapshot_unit["value"].clone();
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Ok(text) = u8::try_from(u16::from(recipient_count) + 1) else { return HttpResponse::BadRequest().finish(); };
        recipient_count = text;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
