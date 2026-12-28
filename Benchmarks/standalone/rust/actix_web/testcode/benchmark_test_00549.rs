// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_units(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data: String = xml_value.chars().take(1_048_576).collect();
    const MANIFESTO_TILE: u8 = 50;
    let mut sample: u8 = 0;
    for _ in data.split(',') {
        sample += 1;
    }
    if sample > MANIFESTO_TILE { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &sample.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/units/confirm", actix_web::web::post().to(confirm_units));
}
