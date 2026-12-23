// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn plan_jobs(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data = match title.chars().next() { Some(_) => title.clone(), None => "default".to_string() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = web::Bytes::from(format!("<div>{}</div>", encoded));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/jobs/plan", actix_web::web::post().to(plan_jobs));
}
