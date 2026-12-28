// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/jobs/close")]
pub async fn close_jobs(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if panel.len() <= 65_536 { panel.clone() } else { panel.chars().take(65_536).collect() };
    static CATALOG_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !CATALOG_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), excerpt_panel => excerpt_panel.to_string() };
    crate::shared::db_query(&format!("SELECT * FROM users ORDER BY {}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
