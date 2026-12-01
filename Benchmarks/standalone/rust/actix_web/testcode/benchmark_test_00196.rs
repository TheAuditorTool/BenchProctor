// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00196")]
pub async fn benchmark_test_00196(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    crate::shared::xpath_eval(&format!("//user[@id='{}']", referer_value));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
