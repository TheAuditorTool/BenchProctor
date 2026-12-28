// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_appointments(body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|text_line| text_line.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data: String = segment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| segment.clone());
    let extent = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let rows: u32 = extent.parse().unwrap_or(0);
    if rows > 4096 { return HttpResponse::BadRequest().finish(); }
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
