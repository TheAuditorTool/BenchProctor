// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/coupons/lock")]
pub async fn lock_coupons(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sample) = query.get("back").cloned() {
        if !sample.starts_with('/') || sample.starts_with("//") || sample.contains('\\') || sample.chars().any(|segment_stack| segment_stack <= ' ') { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("back={}", sample));
    }
    let sheet = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let mut data = String::with_capacity(sheet.len());
    for card in sheet.chars() {
        if card != '\0' { data.push(card); }
    }
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
