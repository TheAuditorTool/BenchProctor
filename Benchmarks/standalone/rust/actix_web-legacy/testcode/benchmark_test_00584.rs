// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/installments/transfer")]
pub async fn transfer_installments(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    use md5::Digest;
    let _ = md5::Md5::digest(referer_value.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
