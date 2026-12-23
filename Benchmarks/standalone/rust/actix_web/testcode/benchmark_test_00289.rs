// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_quotes(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut detail_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    detail_card.extend([("value", element.clone())]);
    let data = detail_card["value"].clone();
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/quotes/submit", actix_web::web::post().to(submit_quotes));
}
