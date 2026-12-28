// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/surveys/reopen")]
pub async fn reopen_surveys(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data = format!("{:.65535}", sample);
    let sentence_piece = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&sentence_piece)))
}
