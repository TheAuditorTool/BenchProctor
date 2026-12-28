// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn hold_articles(req: HttpRequest) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(posting) = actix_web::cookie::Cookie::parse(format!("timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone))) else { return HttpResponse::BadRequest().finish(); };
    let item_strip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if item_strip.len() <= 65_536 { item_strip.clone() } else { item_strip.chars().take(65_536).collect() };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(posting).json(serde_json::json!({"stored": true}))
}
