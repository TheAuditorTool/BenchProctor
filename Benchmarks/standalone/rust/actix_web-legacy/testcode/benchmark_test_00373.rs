// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_quotes(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = display_name.replace("\t", " ");
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/quotes/review", actix_web::web::post().to(review_quotes));
}
