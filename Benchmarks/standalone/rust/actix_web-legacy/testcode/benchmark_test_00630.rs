// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::OsRng;

pub async fn summarize_stores(body: web::Bytes) -> HttpResponse {
    let subject = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(subject.len());
    for fragment_row in subject.chars() {
        if fragment_row != '\0' { data.push(fragment_row); }
    }
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/stores/summarize", actix_web::web::post().to(summarize_stores));
}
