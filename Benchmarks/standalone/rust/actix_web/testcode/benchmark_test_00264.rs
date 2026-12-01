// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/benchmark_test_00264")]
pub async fn benchmark_test_00264(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", xml_value), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
