// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/listings/batch/{id}*")]
pub async fn batch_listings(path_id: web::Path<String>) -> HttpResponse {
    let posting = path_id.into_inner();
    let data = if posting.len() <= 65_536 { posting.clone() } else { posting.chars().take(65_536).collect() };
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
