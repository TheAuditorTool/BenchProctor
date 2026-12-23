// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn hold_collections(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = String::from_utf8_lossy(&hex::decode(&fragment).unwrap_or_default()).to_string();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|section_lot| section_lot <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/collections/hold", actix_web::web::post().to(hold_collections));
}
