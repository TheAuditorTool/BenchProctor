// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/pledges/pin")]
pub async fn pin_pledges(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = forwarded_ip.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}
