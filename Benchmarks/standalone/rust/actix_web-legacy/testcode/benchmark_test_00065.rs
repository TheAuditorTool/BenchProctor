// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn hold_carriers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = tag_field.replace("\t", " ");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|ch| ch <= ' ') { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    use actix_web::Responder;
    actix_web::web::Redirect::to(processed.clone()).respond_to(&req).map_into_boxed_body()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/hold", actix_web::web::post().to(hold_carriers));
}
