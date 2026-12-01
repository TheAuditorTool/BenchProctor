// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00225")]
pub async fn benchmark_test_00225(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(header_value.clone());
    let _coerced = data.parse::<i64>().unwrap_or(0);
    let processed = _coerced.to_string();
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = {}", processed));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
