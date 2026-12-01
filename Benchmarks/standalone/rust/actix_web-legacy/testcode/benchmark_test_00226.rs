// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00226")]
pub async fn benchmark_test_00226(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    crate::shared::ldap_search(&format!("uid={}", host_value));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
