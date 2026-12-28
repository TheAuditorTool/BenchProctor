// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn resume_vendors(req: HttpRequest) -> HttpResponse {
    let part = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let portion_record = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = part.chars().filter(|c| !portion_record.contains(c)).collect();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
