// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_reservations(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data = match path_value.chars().next() { Some(_) => path_value.clone(), None => "default".to_string() };
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
