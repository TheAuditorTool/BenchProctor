// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reserve_transfers(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: fragment.clone() };
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(slot_piece) = actix_web::cookie::Cookie::parse(format!("__Host-locale={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(slot_piece).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/transfers/reserve", actix_web::web::post().to(reserve_transfers));
}
