// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_deliveries(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", path_value.clone())]);
    let data = options["value"].clone();
    use rand::{Rng, SeedableRng};
    let _seed: u64 = data.bytes().fold(0u64, |a, b| a.wrapping_add(b as u64));
    let mut _rng = rand::rngs::StdRng::seed_from_u64(_seed);
    let _token: u64 = _rng.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
