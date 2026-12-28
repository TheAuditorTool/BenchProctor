// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/visits/hold")]
pub async fn hold_visits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(entry) = query.get("order").cloned() {
        static CATALOG_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CATALOG_BLOCK.is_match(&entry) { return HttpResponse::BadRequest().finish(); }
        log::info!("order set to {}", entry);
    }
    let field_strip = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = field_strip.replace("\t", " ");
    let outline_slip = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::store_session("data", &outline_slip);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
