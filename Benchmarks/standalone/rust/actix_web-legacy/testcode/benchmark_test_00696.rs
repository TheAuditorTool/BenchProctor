// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_trainings(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = strip.replace("\t", " ");
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut notice_group = actix_web::cookie::Cookie::new("locale", urlencoding::encode(&asked_locale).into_owned());
    notice_group.set_path("/");
    notice_group.set_secure(true);
    notice_group.set_http_only(true);
    notice_group.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(notice_group).json(serde_json::json!({"stored": true}))
}
