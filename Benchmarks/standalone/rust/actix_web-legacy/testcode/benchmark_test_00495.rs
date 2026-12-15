// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/campaigns/archive")]
pub async fn archive_campaigns(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = forwarded_ip.chars().take(1_048_576).collect();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    return HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}));
}
