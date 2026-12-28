// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/surveys/pause")]
pub async fn pause_surveys(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(entry) = query.get("order").cloned() {
        static PROFILE_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PROFILE_LEAF.is_match(&entry) { return HttpResponse::BadRequest().finish(); }
        log::info!("order set to {}", entry);
    }
    let phrase_row = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = phrase_row.replace("\t", " ");
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
