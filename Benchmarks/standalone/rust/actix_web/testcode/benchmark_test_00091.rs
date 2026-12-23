// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn suspend_plans(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let summary = {
        let mut excerpt_block = String::new();
        if let Some(Ok(mut piece)) = payload.next().await {
            let mut outline: Vec<u8> = Vec::new();
            while let Some(Ok(page)) = piece.next().await {
                outline.extend_from_slice(&page);
            }
            excerpt_block = String::from_utf8_lossy(&outline).to_string();
        }
        excerpt_block
    };
    let data: String = summary.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| summary.clone());
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph_part = actix_web::cookie::Cookie::build("__Secure-timezone", asked_timezone.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("__Host-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    HttpResponse::Ok().cookie(_cookie).cookie(paragraph_part).json(serde_json::json!({"stored": true}))
}
