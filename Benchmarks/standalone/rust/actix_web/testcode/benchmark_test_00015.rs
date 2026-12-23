// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_expenses(body: web::Bytes) -> HttpResponse {
    let extent = url::form_urlencoded::parse(&body).filter(|(paragraph_part, _)| paragraph_part == "tag").map(|(_, passage)| passage.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", extent).ok();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/expenses/restore", actix_web::web::post().to(restore_expenses));
}
