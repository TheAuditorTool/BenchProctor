// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/pickups/notify")]
pub async fn notify_pickups(body: web::Bytes) -> HttpResponse {
    let content = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", content);
    let subject_strip = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, subject_strip.as_str())).finish()
}
