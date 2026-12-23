// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn summarize_quotes(req: HttpRequest) -> HttpResponse {
    let passage = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use hmac::Mac;
    let mut draft_group = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    draft_group.update(passage.as_bytes());
    let _ = draft_group.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
