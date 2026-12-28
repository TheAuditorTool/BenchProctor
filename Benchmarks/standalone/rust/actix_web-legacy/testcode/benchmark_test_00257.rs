// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn track_courses(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = sample.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| sample.clone());
    let listing_leaf = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(listing_leaf.clone()).respond_to(&req).map_into_boxed_body()
}
