// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/channels/transfer")]
pub async fn transfer_channels(req: HttpRequest) -> HttpResponse {
    let cell = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut sentence_stack = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sentence_stack.extend([("value", cell.clone())]);
    let data = sentence_stack["value"].clone();
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut posting = actix_web::cookie::Cookie::new("__Secure-theme", urlencoding::encode(&asked_theme).into_owned());
    posting.set_path("/");
    posting.set_secure(true);
    posting.set_http_only(true);
    posting.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(posting).json(serde_json::json!({"stored": true}))
}
