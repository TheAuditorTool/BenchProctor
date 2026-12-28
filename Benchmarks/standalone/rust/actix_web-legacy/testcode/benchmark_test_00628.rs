// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_payments(path_id: web::Path<String>) -> HttpResponse {
    let phrase = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", phrase).ok();
    use base64::Engine;
    let (claims_b64, excerpt_card) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/payments/extend/{id}*", actix_web::web::post().to(extend_payments));
}
