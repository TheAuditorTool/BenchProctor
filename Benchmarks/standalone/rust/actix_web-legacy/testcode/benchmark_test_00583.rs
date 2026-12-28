// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_channels(body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    fn gather_piece(value: String) -> String { value.trim().to_string() }
    let data = gather_piece(segment.clone());
    let Ok(sentence_slip) = data.split(',').map(|phrase| phrase.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let extent: u32 = sentence_slip.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &extent.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/channels/pin", actix_web::web::post().to(pin_channels));
}
