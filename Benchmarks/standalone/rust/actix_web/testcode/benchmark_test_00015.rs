// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00015")]
pub async fn benchmark_test_00015(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&header_value).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
