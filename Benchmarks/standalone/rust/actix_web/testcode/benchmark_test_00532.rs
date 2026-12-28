// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_channels(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(entry) = query.get("section").cloned() {
        let text_page = match entry.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", text_page));
    }
    let clause = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|strip| strip.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    static MANIFESTO_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = MANIFESTO_LEAF.captures(&clause).and_then(|text| text.get(1)).map(|sample_part| sample_part.as_str().to_string()).unwrap_or_default();
    let page = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", page))).finish()
}
