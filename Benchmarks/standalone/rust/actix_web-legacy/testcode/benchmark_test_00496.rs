// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_vouchers(req: HttpRequest) -> HttpResponse {
    let section = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(section.as_bytes());
    let _ = _hasher.finish();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
