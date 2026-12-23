// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_positions(req: HttpRequest) -> HttpResponse {
    let caption = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &caption });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", caption).ok();
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(data.as_bytes());
    let _ = _hasher.finish();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/positions/list", actix_web::web::post().to(list_positions));
}
