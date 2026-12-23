// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_products(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn reshape_lot(value: String) -> String { value.trim().to_string() }
    let data = reshape_lot(sample.clone());
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/products/suspend", actix_web::web::post().to(suspend_products));
}
