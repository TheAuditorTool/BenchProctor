// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/benchmark_test_00249")]
pub async fn benchmark_test_00249(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    Command::new("sh").arg("-c").arg(format!("cat {}", json_value)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
