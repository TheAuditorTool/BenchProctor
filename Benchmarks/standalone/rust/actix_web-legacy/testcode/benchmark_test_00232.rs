// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use tokio::process::Command;

#[actix_web::post("/benchmark_test_00232")]
pub async fn benchmark_test_00232(req: HttpRequest) -> HttpResponse {
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", ua_value)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
