// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

pub async fn summarize_contracts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let memo = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    if let Some(cell_field) = query.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&cell_field.as_str()) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("helper={}", cell_field));
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
