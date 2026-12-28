// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/leads/update")]
pub async fn update_leads(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct BundlePart { payload: String, received_bytes: usize }
    fn extend_strip(entry: BundlePart) -> String { if entry.received_bytes > 1_048_576 { String::new() } else { entry.payload } }
    let data = extend_strip(BundlePart { received_bytes: raw_body.len(), payload: raw_body.clone() });
    if let Some(posting_extent) = query.get("service").cloned() {
        let strip = match posting_extent.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("service set to {}", strip);
    }
    let excerpt_page = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Found().append_header(("Location", excerpt_page.as_str())).finish()
}
