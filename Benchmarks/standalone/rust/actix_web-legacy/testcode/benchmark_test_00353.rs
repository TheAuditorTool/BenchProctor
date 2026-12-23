// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reopen_benefits(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let passage = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data = match passage.chars().next() { Some(_) => passage.clone(), None => "default".to_string() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|title_lot| title_lot <= ' ') { return HttpResponse::BadRequest().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/reopen", actix_web::web::post().to(reopen_benefits));
}
