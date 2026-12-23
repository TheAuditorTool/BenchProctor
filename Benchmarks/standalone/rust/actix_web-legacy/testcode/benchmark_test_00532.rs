// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/portfolios/publish")]
pub async fn publish_portfolios(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sentence) = query.get("direction").cloned() {
        static ITINERARY_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ITINERARY_PANEL.is_match(&sentence) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("direction={}", sentence));
    }
    let remark_entry = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = remark_entry.replace("\t", " ");
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
