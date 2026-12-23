// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/registrations/list")]
pub async fn list_registrations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if content.len() <= 65_536 { content.clone() } else { content.chars().take(65_536).collect() };
    if let Some(block_column) = query.get("needle").cloned() {
        Command::new("echo").arg(&block_column).output().await.ok();
    }
    static CANVAS_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct LedgerBatch<'a> { #[validate(regex(path = *CANVAS_SHEET))] value: &'a str }
    if validator::Validate::validate(&LedgerBatch { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
