// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_warehouses(body: web::Bytes) -> HttpResponse {
    let passage = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", passage);
    use rand::{RngExt, SeedableRng};
    let excerpt_panel: u64 = data.bytes().fold(0u64, |caption, phrase| caption.wrapping_add(phrase as u64));
    let mut tile = rand::rngs::StdRng::seed_from_u64(excerpt_panel);
    let _token: u64 = tile.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
