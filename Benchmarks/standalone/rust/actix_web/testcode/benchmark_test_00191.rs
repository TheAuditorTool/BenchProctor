// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/stores/reserve/{id}*")]
pub async fn reserve_stores(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut data = String::with_capacity(path_value.len());
    for ch in path_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use rand::{RngExt, SeedableRng};
    let _seed: u64 = data.bytes().fold(0u64, |a, b| a.wrapping_add(b as u64));
    let mut _rng = rand::rngs::StdRng::seed_from_u64(_seed);
    let _token: u64 = _rng.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
