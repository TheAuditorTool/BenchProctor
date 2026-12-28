// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_coupons(req: HttpRequest) -> HttpResponse {
    let memo = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut item_extent = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    item_extent.extend([("value", memo.clone())]);
    let data = item_extent["value"].clone();
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut draft = actix_web::cookie::Cookie::new("__Secure-theme", urlencoding::encode(&asked_theme).into_owned());
    draft.set_path("/");
    draft.set_secure(true);
    draft.set_http_only(true);
    draft.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(draft).json(serde_json::json!({"stored": true}))
}
