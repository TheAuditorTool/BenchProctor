// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_units(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut sentence_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sentence_card.extend([("value", element.clone())]);
    let data = sentence_card["value"].clone();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/units/rate", actix_web::web::post().to(rate_units));
}
