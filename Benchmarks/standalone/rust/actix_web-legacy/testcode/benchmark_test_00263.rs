// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

pub async fn resume_listings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let note = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if note.len() <= 65_536 { note.clone() } else { note.chars().take(65_536).collect() };
    if let Some(detail_slip) = query.get("needle").cloned() {
        Command::new("echo").arg(&detail_slip).output().await.ok();
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
