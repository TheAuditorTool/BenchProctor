// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_vehicles(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let data = forwarded_host.replace("\t", " ");
    let clause_item = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(clause_item.clone()).respond_to(&req).map_into_boxed_body()
}
