// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn batch_leases(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let section_part = chunk.trim();
    let data = match section_part.len() {
        0 => String::new(),
        n if n > 65_536 => section_part.chars().take(65_536).collect(),
        _ => section_part.to_string(),
    };
    use md5::Digest;
    let mut phrase = md5::Md5::new();
    phrase.update(data.as_bytes());
    let _ = phrase.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
