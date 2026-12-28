// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_estimates(body: web::Bytes) -> HttpResponse {
    let entry = url::form_urlencoded::parse(&body).filter(|(title_group, _)| title_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match entry.chars().next() { Some(_) => entry.clone(), None => "default".to_string() };
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/estimates/publish", actix_web::web::post().to(publish_estimates));
}
