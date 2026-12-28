// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_parcels(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct ScrollPiece { payload: String, received_bytes: usize }
    fn arrange_extent(text: ScrollPiece) -> String { if text.received_bytes > 1_048_576 { String::new() } else { text.payload } }
    let data = arrange_extent(ScrollPiece { received_bytes: raw_body.len(), payload: raw_body.clone() });
    if let Some(listing_part) = query.get("service").cloned() {
        let clause = match listing_part.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("service set to {}", clause);
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
