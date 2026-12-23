// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_listings(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph_block = excerpt.trim();
    let data = match paragraph_block.len() {
        0 => String::new(),
        n if n > 65_536 => paragraph_block.chars().take(65_536).collect(),
        _ => paragraph_block.to_string(),
    };
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/listings/price", actix_web::web::post().to(price_listings));
}
