// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_lessons(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut data = String::with_capacity(path_value.len());
    for ch in path_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lessons/batch/{id}*", actix_web::web::post().to(batch_lessons));
}
