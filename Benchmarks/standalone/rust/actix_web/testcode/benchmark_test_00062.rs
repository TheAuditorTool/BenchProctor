// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_bookings(req: HttpRequest) -> HttpResponse {
    let content = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    struct BundleItem { payload: String, received_bytes: usize }
    fn deliver_tile(field_record: BundleItem) -> String { if field_record.received_bytes > 1_048_576 { String::new() } else { field_record.payload } }
    let data = deliver_tile(BundleItem { received_bytes: content.len(), payload: content.clone() });
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bookings/schedule", actix_web::web::post().to(schedule_bookings));
}
