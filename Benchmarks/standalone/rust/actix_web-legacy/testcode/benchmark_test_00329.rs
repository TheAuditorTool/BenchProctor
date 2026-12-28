// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_pledges(body: web::Bytes) -> HttpResponse {
    let excerpt = String::from_utf8_lossy(&body).to_string();
    let data: String = excerpt.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| excerpt.clone());
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
