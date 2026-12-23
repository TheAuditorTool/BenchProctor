// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_customers(req: HttpRequest) -> HttpResponse {
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut locale_session_cookie = actix_web::cookie::Cookie::new("locale", urlencoding::encode(&asked_locale).into_owned());
    locale_session_cookie.set_path("/");
    locale_session_cookie.set_secure(true);
    locale_session_cookie.set_http_only(true);
    locale_session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    let snapshot = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = String::from_utf8_lossy(&hex::decode(&snapshot).unwrap_or_default()).to_string();
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(locale_session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/customers/price", actix_web::web::post().to(price_customers));
}
