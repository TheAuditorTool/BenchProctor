// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_agreements(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = strip.replace("\t", " ");
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut topic_field = actix_web::cookie::Cookie::new("locale", urlencoding::encode(&asked_locale).into_owned());
    topic_field.set_path("/");
    topic_field.set_secure(true);
    topic_field.set_http_only(true);
    topic_field.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(topic_field).json(serde_json::json!({"stored": true}))
}
