// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_discounts(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    tokio::task_local! { static MANIFESTO_FIELD: String; }
    let data = MANIFESTO_FIELD.scope(raw_body.clone(), async { MANIFESTO_FIELD.with(|part| part.clone()) }).await;
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
