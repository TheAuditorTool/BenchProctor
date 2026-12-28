// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_clinics(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trimmed = fragment.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    use hmac::Mac;
    let mut remark_group = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    remark_group.update(data.as_bytes());
    let _ = remark_group.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
