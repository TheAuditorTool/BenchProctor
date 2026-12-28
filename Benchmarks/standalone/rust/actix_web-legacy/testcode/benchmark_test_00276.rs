// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/pledges/review")]
pub async fn review_pledges(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if accept_value.len() <= 65_536 { accept_value.clone() } else { accept_value.chars().take(65_536).collect() };
    if let Some(page) = query.get("tab").cloned() {
        static LAYOUT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !LAYOUT_PART.is_match(&page) { return HttpResponse::BadRequest().finish(); }
        log::info!("tab set to {}", page);
    }
    static BLUEPRINT_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !BLUEPRINT_UNIT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
