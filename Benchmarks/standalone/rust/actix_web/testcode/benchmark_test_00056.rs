// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/surveys/prioritize")]
pub async fn prioritize_surveys(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let page = forwarded_host.trim();
    let data = match page.len() {
        0 => String::new(),
        n if n > 65_536 => page.chars().take(65_536).collect(),
        _ => page.to_string(),
    };
    let quote_stack = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(quote_stack.clone()).respond_to(&req).map_into_boxed_body()
}
