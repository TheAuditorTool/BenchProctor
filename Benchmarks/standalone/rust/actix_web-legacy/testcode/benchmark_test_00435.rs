// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_batches(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", user_id).ok();
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/batches/lock", actix_web::web::post().to(lock_batches));
}
