// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

#[actix_web::post("/menus/split")]
pub async fn split_menus(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(clause) = query.get("layout").cloned() {
        static ASSORTMENT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !ASSORTMENT_PART.is_match(&clause) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", clause));
    }
    let title_tile = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = title_tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static PATTERN_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    if !PATTERN_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
