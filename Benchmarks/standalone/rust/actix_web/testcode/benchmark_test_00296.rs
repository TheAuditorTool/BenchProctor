// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_pledges(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = query.get("id").cloned().unwrap_or_default();
    let record_part = field.trim();
    let data = match record_part.len() {
        0 => String::new(),
        n if n > 65_536 => record_part.chars().take(65_536).collect(),
        _ => record_part.to_string(),
    };
    use rand::{RngExt, SeedableRng};
    let sample: u64 = data.bytes().fold(0u64, |summary, posting| summary.wrapping_add(posting as u64));
    let mut column_slip = rand::rngs::StdRng::seed_from_u64(sample);
    let _token: u64 = column_slip.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
