// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_vendors(body: web::Bytes) -> HttpResponse {
    let tile = String::from_utf8_lossy(&body).to_string();
    fn tidy_strip(value: String) -> String { value.trim().to_string() }
    let data = tidy_strip(tile.clone());
    use rand::TryRng;
    let _token: u64 = rand::rngs::SysRng.try_next_u64().expect("OS randomness unavailable");
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
