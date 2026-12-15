// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_discounts(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", path_value.clone())]);
    let data = options["value"].clone();
    use hmac::Mac;
    let mut _mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    _mac.update(data.as_bytes());
    let _ = _mac.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/discounts/approve/{id}*", actix_web::web::post().to(approve_discounts));
}
