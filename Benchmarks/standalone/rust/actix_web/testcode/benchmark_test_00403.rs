// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_lots(path_id: web::Path<String>) -> HttpResponse {
    let sample = path_id.into_inner();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sample).ok();
    use rand::{RngExt, SeedableRng};
    let block_group: u64 = data.bytes().fold(0u64, |chunk, posting| chunk.wrapping_add(posting as u64));
    let mut entry = rand::rngs::StdRng::seed_from_u64(block_group);
    let _token: u64 = entry.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
