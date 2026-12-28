// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/payments/duplicate")]
pub async fn duplicate_payments(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = chunk.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use rand::TryRng;
    let _token: u64 = rand::rngs::SysRng.try_next_u64().expect("OS randomness unavailable");
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
