// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_rentals(body: web::Bytes) -> HttpResponse {
    let title = url::form_urlencoded::parse(&body).filter(|(entry_page, _)| entry_page == "tag").map(|(_, excerpt)| excerpt.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let mut data = title.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rentals/rate", actix_web::web::post().to(rate_rentals));
}
