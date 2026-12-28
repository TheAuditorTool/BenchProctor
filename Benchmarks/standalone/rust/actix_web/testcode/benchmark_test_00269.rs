// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_expenses(body: web::Bytes) -> HttpResponse {
    let strip = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    if !strip.starts_with('/') || strip.starts_with("//") || strip.contains('\\') || strip.chars().any(|topic_stack| topic_stack <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Found().append_header(("Location", strip.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/expenses/assign", actix_web::web::post().to(assign_expenses));
}
