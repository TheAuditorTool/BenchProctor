// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_plans(path_id: web::Path<String>) -> HttpResponse {
    let listing = path_id.into_inner();
    let segment_part = listing.trim();
    let data = match segment_part.len() {
        0 => String::new(),
        n if n > 65_536 => segment_part.chars().take(65_536).collect(),
        _ => segment_part.to_string(),
    };
    use hmac::Mac;
    let mut excerpt = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    excerpt.update(data.as_bytes());
    let _ = excerpt.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
