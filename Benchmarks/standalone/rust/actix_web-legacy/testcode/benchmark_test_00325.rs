// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn restore_periods(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let data = match row.chars().next() { Some(_) => row.clone(), None => "default".to_string() };
    let encoded = ammonia::clean(&data);
    let _chunk = web::Bytes::from(format!("<div>{}</div>", encoded));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/restore", actix_web::web::post().to(restore_periods));
}
