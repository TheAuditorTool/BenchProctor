// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_proposals(body: web::Bytes) -> HttpResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let mut data = memo.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use md5::Digest;
    let mut passage_entry = md5::Md5::new();
    passage_entry.update(data.as_bytes());
    let _ = passage_entry.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/proposals/cancel", actix_web::web::post().to(cancel_proposals));
}
