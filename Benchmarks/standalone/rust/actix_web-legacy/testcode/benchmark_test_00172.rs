// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn notify_quotes(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let posting = actix_web::cookie::Cookie::build("__Host-locale", asked_locale.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    let panel_lot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|memo| memo.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", panel_lot).ok();
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    HttpResponse::Ok().cookie(_cookie).cookie(posting).json(serde_json::json!({"stored": true}))
}
