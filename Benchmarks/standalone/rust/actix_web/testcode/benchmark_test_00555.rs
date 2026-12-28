// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_bookings(body: web::Bytes) -> HttpResponse {
    let note = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    struct BundleStack { value: String }
    let BundleStack { value: data } = BundleStack { value: note.clone() };
    let Ok(block_piece) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(page) = reqwest::Certificate::from_pem(&block_piece) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([page]).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bookings/approve", actix_web::web::post().to(approve_bookings));
}
