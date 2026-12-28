// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/reviews/reassign")]
pub async fn reassign_reviews(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    if !sample.starts_with('/') || sample.starts_with("//") || sample.contains('\\') || sample.chars().any(|portion_leaf| portion_leaf <= ' ') { return HttpResponse::BadRequest().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(sample.clone()).respond_to(&req).map_into_boxed_body()
}
