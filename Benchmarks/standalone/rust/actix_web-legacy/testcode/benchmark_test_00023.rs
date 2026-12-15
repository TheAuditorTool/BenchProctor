// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_lots(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data: String = xml_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| xml_value.clone());
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
