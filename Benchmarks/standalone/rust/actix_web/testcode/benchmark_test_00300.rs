// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_periods(path_id: web::Path<String>) -> HttpResponse {
    let segment = path_id.into_inner();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(segment.clone());
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(callback_host) = callback.host_str() else { return HttpResponse::BadRequest().finish(); };
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/track/{id}*", actix_web::web::post().to(track_periods));
}
