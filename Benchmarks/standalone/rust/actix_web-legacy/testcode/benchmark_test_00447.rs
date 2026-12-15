// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/guests/show")]
pub async fn show_guests(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if forwarded_host.len() <= 65_536 { forwarded_host.clone() } else { forwarded_host.chars().take(65_536).collect() };
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}
