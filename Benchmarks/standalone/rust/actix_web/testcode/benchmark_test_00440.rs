// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_seasons(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(header_value.len());
    for ch in header_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(processed.clone()).respond_to(&req).map_into_boxed_body()
}
