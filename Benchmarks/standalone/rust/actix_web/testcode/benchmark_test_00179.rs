// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_lessons(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let fields = std::collections::HashMap::from([("value", entry.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let segment_entry = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("partner_note").arg(&segment_entry).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lessons/plan", actix_web::web::post().to(plan_lessons));
}
