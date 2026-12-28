// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_shipments(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let (data, phrase) = match raw_body.strip_prefix('\u{feff}') {
        Some(slot_piece) => (slot_piece.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if phrase { data.trim().to_string() } else { data };
    use hmac::Mac;
    let mut cell = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    cell.update(data.as_bytes());
    let _ = cell.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
