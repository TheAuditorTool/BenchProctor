// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_subscriptions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(tile) = query.get("view").cloned() {
        static ITINERARY_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !ITINERARY_EXTENT.is_match(&tile) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("view={}", tile));
    }
    let record_block = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record_block });
    static LAYOUT_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_TILE.captures(&record_block).and_then(|piece| piece.get(1)).map(|column| column.as_str().to_string()).unwrap_or_default();
    let detail = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&detail).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
