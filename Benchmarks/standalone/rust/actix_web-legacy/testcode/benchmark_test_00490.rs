// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/payments/split")]
pub async fn split_payments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let title = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|element_stack| element_stack.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let (data, passage) = match title.strip_prefix('\u{feff}') {
        Some(tile) => (tile.to_string(), true),
        None => (title.clone(), false),
    };
    let data = if passage { data.trim().to_string() } else { data };
    if let Some(excerpt) = query.get("back").cloned() {
        if !excerpt.starts_with('/') || excerpt.starts_with("//") || excerpt.contains('\\') || excerpt.chars().any(|cell_batch| cell_batch <= ' ') { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", excerpt));
    }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
