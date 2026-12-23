// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_articles(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data = format!("{:.65535}", strip);
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let listing_leaf = format!("theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, listing_leaf)).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/plan", actix_web::web::post().to(plan_articles));
}
