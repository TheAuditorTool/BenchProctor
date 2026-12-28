// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_suppliers(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let summary_entry = excerpt.trim();
    let data = match summary_entry.len() {
        0 => String::new(),
        n if n > 65_536 => summary_entry.chars().take(65_536).collect(),
        _ => summary_entry.to_string(),
    };
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
