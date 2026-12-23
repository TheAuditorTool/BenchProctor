// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_prescriptions(body: web::Bytes) -> HttpResponse {
    let field = String::from_utf8_lossy(&body).to_string();
    fn extend_unit(value: String) -> String { value.trim().to_string() }
    let data = extend_unit(field.clone());
    use rand::{RngExt, SeedableRng};
    let chunk_lot: u64 = data.bytes().fold(0u64, |tile, posting| tile.wrapping_add(posting as u64));
    let mut phrase = rand::rngs::StdRng::seed_from_u64(chunk_lot);
    let _token: u64 = phrase.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
