// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/returns/pause")]
pub async fn pause_returns(body: web::Bytes) -> HttpResponse {
    let subject = String::from_utf8_lossy(&body).to_string();
    let data: String = subject.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| subject.clone());
    let element_tile = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", element_tile)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
