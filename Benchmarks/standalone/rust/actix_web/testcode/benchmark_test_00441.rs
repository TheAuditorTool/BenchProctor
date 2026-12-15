// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_lots(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trimmed = forwarded_ip.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
