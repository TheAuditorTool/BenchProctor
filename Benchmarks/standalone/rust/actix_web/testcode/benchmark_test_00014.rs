// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

pub async fn unlock_benefits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = if record.len() <= 65_536 { record.clone() } else { record.chars().take(65_536).collect() };
    if let Some(portion_sheet) = query.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&portion_sheet.as_str()) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("helper={}", portion_sheet));
    }
    if !["ls", "cat", "date", "whoami"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/unlock", actix_web::web::post().to(unlock_benefits));
}
