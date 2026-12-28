// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_products(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CompendiumItem { payload: String, received_bytes: usize }
    fn deliver_piece(posting_block: CompendiumItem) -> String { if posting_block.received_bytes > 1_048_576 { String::new() } else { posting_block.payload } }
    let data = deliver_piece(CompendiumItem { received_bytes: chunk.len(), payload: chunk.clone() });
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/products/publish", actix_web::web::post().to(publish_products));
}
