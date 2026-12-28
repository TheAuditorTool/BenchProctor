// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_itineraries(req: HttpRequest) -> HttpResponse {
    let section = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trimmed = section.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
