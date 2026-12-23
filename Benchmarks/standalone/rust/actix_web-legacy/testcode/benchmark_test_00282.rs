// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_pickups(body: web::Bytes) -> HttpResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let mut data = remark.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use hmac::Mac;
    let mut passage_tile = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    passage_tile.update(data.as_bytes());
    let _ = passage_tile.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
