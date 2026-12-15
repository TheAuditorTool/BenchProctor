// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/subscriptions/batch")]
pub async fn batch_subscriptions(req: HttpRequest) -> HttpResponse {
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, ua_value.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
