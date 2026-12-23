// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_carriers(req: HttpRequest) -> HttpResponse {
    let caption = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let strip_part = std::collections::HashMap::from([("value", caption.clone())]);
    let data = strip_part.get("value").cloned().unwrap_or_default();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
