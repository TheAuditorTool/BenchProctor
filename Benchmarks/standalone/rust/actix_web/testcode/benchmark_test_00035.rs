// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reserve_enrollments(req: HttpRequest) -> HttpResponse {
    let title = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut notice_item = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    notice_item.extend([("value", title.clone())]);
    let data = notice_item["value"].clone();
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut theme_session_cookie = actix_web::cookie::Cookie::new("__Secure-theme", urlencoding::encode(&asked_theme).into_owned());
    theme_session_cookie.set_path("/");
    theme_session_cookie.set_secure(true);
    theme_session_cookie.set_http_only(true);
    theme_session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(theme_session_cookie).json(serde_json::json!({"stored": true}))
}
