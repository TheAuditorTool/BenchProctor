// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_memberships(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = chunk.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/memberships/plan", actix_web::web::post().to(plan_memberships));
}
