// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn price_shipments(req: HttpRequest, path_id: web::Path<String>) -> HttpResponse {
    let row = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let listing_block = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = row.chars().filter(|c| !listing_block.contains(c)).collect();
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let locale_cookie = actix_web::cookie::Cookie::build("__Secure-locale", asked_locale.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(locale_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/shipments/price/{id}*", actix_web::web::post().to(price_shipments));
}
