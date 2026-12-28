// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_partners(body: web::Bytes) -> HttpResponse {
    let paragraph_batch = String::from_utf8_lossy(&body).to_string();
    let item_strip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = paragraph_batch.chars().filter(|c| !item_strip.contains(c)).collect();
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
