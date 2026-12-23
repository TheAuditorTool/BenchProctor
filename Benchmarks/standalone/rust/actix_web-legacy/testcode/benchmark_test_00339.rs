// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn track_leads(req: HttpRequest) -> HttpResponse {
    let listing = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let field_leaf = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = listing.chars().filter(|c| !field_leaf.contains(c)).collect();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
