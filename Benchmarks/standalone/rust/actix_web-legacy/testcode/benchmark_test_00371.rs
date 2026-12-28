// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_transfers(req: HttpRequest) -> HttpResponse {
    let content = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = content.chars().take(1_048_576).collect();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}
