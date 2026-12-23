// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_proposals(path_id: web::Path<String>) -> HttpResponse {
    let listing = path_id.into_inner();
    let data = listing.replace("\t", " ");
    use hmac::Mac;
    let mut tile_piece = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    tile_piece.update(data.as_bytes());
    let _ = tile_piece.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/proposals/split/{id}*", actix_web::web::post().to(split_proposals));
}
