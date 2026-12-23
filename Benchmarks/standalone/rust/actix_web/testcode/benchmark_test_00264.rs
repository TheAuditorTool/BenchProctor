// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::SysRng;

pub async fn create_grants(path_id: web::Path<String>) -> HttpResponse {
    let tile = path_id.into_inner();
    let data = if tile.len() <= 65_536 { tile.clone() } else { tile.chars().take(65_536).collect() };
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
