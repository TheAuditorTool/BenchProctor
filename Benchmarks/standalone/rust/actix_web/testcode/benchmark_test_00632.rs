// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/returns/detail")]
pub async fn detail_returns(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    static OUTLINE_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = OUTLINE_ENTRY.captures(&draft).and_then(|chunk_lot| chunk_lot.get(1)).map(|segment| segment.as_str().to_string()).unwrap_or_default();
    let excerpt = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("partner_note").arg(&excerpt).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
