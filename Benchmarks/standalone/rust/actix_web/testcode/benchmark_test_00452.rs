// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_prices(body: web::Bytes) -> HttpResponse {
    let heading = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", heading);
    use rand::Rng;
    let mut block_piece = rand::make_rng::<rand::rngs::StdRng>();
    let _token = block_piece.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/prices/track", actix_web::web::post().to(track_prices));
}
