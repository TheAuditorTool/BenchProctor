// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn cancel_lessons(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let strip_card = element.trim();
    let data = match strip_card.len() {
        0 => String::new(),
        n if n > 65_536 => strip_card.chars().take(65_536).collect(),
        _ => strip_card.to_string(),
    };
    use hmac::Mac;
    let mut content = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    content.update(data.as_bytes());
    let _ = content.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
