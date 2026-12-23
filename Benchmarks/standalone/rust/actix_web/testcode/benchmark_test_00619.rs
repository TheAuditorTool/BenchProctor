// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_timesheets(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut piece = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    piece.extend([("value", raw_body.clone())]);
    let data = piece["value"].clone();
    let summary_batch = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Found().append_header(("Location", summary_batch.as_str())).finish()
}
