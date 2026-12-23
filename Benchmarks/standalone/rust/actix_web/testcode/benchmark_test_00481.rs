// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_payouts(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let part = std::collections::HashMap::from([("value", display_name.clone())]);
    let data = part.get("value").cloned().unwrap_or_default();
    let sample_tile = data.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", sample_tile).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/payouts/approve", actix_web::web::post().to(approve_payouts));
}
