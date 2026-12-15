// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_contacts(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(path_value.as_bytes());
    let _ = _hasher.finish();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
