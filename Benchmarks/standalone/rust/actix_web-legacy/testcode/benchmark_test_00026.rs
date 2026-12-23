// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_orders(req: HttpRequest) -> HttpResponse {
    let topic = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, content_line) = match topic.strip_prefix('\u{feff}') {
        Some(sample) => (sample.to_string(), true),
        None => (topic.clone(), false),
    };
    let data = if content_line { data.trim().to_string() } else { data };
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}
