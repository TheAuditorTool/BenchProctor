// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/events/assign")]
pub async fn assign_events(body: web::Bytes) -> HttpResponse {
    let item = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", item);
    let posting_group = data.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", posting_group).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
