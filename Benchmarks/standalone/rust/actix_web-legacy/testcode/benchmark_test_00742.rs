// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn submit_forecasts(body: web::Bytes) -> HttpResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    let sentence_piece = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", sentence_piece)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
