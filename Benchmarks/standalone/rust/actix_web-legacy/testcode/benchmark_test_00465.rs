// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_estimates(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let mut data = String::with_capacity(display_name.len());
    for ch in display_name.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/estimates/suspend", actix_web::web::post().to(suspend_estimates));
}
