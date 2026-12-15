// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_surveys(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(callback) = url::Url::parse(&host_value) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/surveys/transfer", actix_web::web::post().to(transfer_surveys));
}
