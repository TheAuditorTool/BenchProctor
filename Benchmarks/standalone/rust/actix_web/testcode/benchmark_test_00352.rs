// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pin_listings(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(forwarded_host.len());
    for ch in forwarded_host.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}
