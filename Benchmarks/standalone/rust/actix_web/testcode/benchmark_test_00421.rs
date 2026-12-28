// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_guests(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let page_block = phrase.trim();
    let data = match page_block.len() {
        0 => String::new(),
        n if n > 65_536 => page_block.chars().take(65_536).collect(),
        _ => page_block.to_string(),
    };
    use hmac::Mac;
    let mut part = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    part.update(data.as_bytes());
    let _ = part.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
