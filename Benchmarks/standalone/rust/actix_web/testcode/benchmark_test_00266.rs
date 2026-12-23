// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_agreements(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let subject = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    if let Some(segment_group) = query.get("layout").cloned() {
        static OUTLINE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !OUTLINE_ITEM.is_match(&segment_group) { return HttpResponse::BadRequest().finish(); }
        log::info!("layout set to {}", segment_group);
    }
    static LINEUP_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !LINEUP_PAGE.is_match(&subject) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &subject);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
