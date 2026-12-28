// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_itineraries(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static ASSORTMENT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_LINE.captures(&accept_value).and_then(|content| content.get(1)).map(|record_strip| record_strip.as_str().to_string()).unwrap_or_default();
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let posting = actix_web::cookie::Cookie::build("__Host-locale", asked_locale.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    HttpResponse::Ok().cookie(_cookie).cookie(posting).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/itineraries/settle", actix_web::web::post().to(settle_itineraries));
}
