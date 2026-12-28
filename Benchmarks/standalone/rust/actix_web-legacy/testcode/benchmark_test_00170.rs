// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/workorders/suspend/{id}*")]
pub async fn suspend_workorders(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", block).ok();
    if let Some(chunk_field) = query.get("view").cloned() {
        static CANVAS_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !CANVAS_EXTENT.is_match(&chunk_field) { return HttpResponse::BadRequest().finish(); }
        log::info!("view set to {}", chunk_field);
    }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
