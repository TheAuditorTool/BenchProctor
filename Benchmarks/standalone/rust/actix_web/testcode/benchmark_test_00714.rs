// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_partners(body: web::Bytes) -> HttpResponse {
    let cell = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let mut data = cell.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use sha2::Digest;
    let mut cell_strip = sha2::Sha256::new();
    cell_strip.update(data.as_bytes());
    let _ = cell_strip.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/partners/show", actix_web::web::post().to(show_partners));
}
