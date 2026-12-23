// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_partners(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    if let Some(piece) = query.get("target").cloned() {
        let piece_leaf = match piece.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("target set to {}", piece_leaf);
    }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", raw_body))).finish()
}
