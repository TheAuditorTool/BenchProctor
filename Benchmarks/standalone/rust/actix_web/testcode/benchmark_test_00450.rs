// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_terms(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let data = if slot.len() <= 65_536 { slot.clone() } else { slot.chars().take(65_536).collect() };
    if let Some(extent_stack) = query.get("group").cloned() {
        static LINEUP_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LINEUP_CARD.is_match(&extent_stack) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", extent_stack));
    }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
