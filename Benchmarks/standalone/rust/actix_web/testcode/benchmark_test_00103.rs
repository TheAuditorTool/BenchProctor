// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_kits(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, processed.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/kits/estimate", actix_web::web::post().to(estimate_kits));
}
