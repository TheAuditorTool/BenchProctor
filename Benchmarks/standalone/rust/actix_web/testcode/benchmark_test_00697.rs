// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_receipts(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut sample = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sample.extend([("value", raw_body.clone())]);
    let data = sample["value"].clone();
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/receipts/summarize", actix_web::web::post().to(summarize_receipts));
}
