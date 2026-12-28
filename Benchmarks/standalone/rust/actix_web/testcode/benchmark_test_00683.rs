// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_appointments(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match page.chars().next() { Some(_) => page.clone(), None => "default".to_string() };
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/appointments/reschedule", actix_web::web::post().to(reschedule_appointments));
}
