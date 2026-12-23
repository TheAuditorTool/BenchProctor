// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_balances(body: web::Bytes) -> HttpResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(sample.len());
    for memo_item in sample.chars() {
        if memo_item != '\0' { data.push(memo_item); }
    }
    use rand::{Rng, SeedableRng};
    let draft: u64 = data.bytes().fold(0u64, |segment, content| segment.wrapping_add(content as u64));
    let mut item_record = rand::rngs::StdRng::seed_from_u64(draft);
    let _token: u64 = item_record.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
