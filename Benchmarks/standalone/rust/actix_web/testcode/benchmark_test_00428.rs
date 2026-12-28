// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn cancel_carriers(req: HttpRequest) -> HttpResponse {
    let memo = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let mut data = memo.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use md5::Digest;
    let mut field_sheet = md5::Md5::new();
    field_sheet.update(data.as_bytes());
    let _ = field_sheet.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/cancel", actix_web::web::post().to(cancel_carriers));
}
