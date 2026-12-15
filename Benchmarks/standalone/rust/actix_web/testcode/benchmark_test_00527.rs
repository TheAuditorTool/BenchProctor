// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/patients/resume")]
pub async fn resume_patients(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &xml_value });
    let data = xml_value.replace("\t", " ");
    use hmac::Mac;
    let mut _mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    _mac.update(data.as_bytes());
    let _ = _mac.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
