// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_memberships(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &host_value });
    let data = match host_value.chars().next() { Some(_) => host_value.clone(), None => "default".to_string() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|ch| ch <= ' ') { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, processed.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/memberships/tally", actix_web::web::post().to(tally_memberships));
}
