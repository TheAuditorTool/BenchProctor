// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_tours(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(referer_value.len());
    for subject in referer_value.chars() {
        if subject != '\0' { data.push(subject); }
    }
    let posting_batch: Option<String> = std::env::var(data.as_str()).ok();
    let value = posting_batch.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
