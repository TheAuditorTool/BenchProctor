// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_menus(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", subject).ok();
    let mut session_cookie = actix_web::cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/menus/price", actix_web::web::post().to(price_menus));
}
