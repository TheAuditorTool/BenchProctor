// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_drivers(body: web::Bytes) -> HttpResponse {
    let title = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data = serde_json::from_str::<serde_json::Value>(&title)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/drivers/activate", actix_web::web::post().to(activate_drivers));
}
