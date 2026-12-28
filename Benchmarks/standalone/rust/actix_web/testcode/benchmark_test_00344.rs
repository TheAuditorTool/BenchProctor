// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_periods(path_id: web::Path<String>) -> HttpResponse {
    let paragraph = path_id.into_inner();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", paragraph).ok();
    use rand::Rng;
    let mut strip_card = rand::make_rng::<rand::rngs::StdRng>();
    let _token = strip_card.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
