// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_deliveries(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sample) = query.get("back").cloned() {
        if !sample.starts_with('/') || sample.starts_with("//") || sample.contains('\\') || sample.chars().any(|item_stack| item_stack <= ' ') { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", sample));
    }
    let segment = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data = match segment.chars().next() { Some(_) => segment.clone(), None => "default".to_string() };
    let fragment = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, fragment.as_str())).finish()
}
