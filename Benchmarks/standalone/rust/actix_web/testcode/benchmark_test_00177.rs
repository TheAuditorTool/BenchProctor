// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn close_subscriptions(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(referer_value.len());
    for element in referer_value.chars() {
        if element != '\0' { data.push(element); }
    }
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
