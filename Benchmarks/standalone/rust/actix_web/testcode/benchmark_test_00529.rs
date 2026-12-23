// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_memberships(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(piece) = query.get("section").cloned() {
        let notice_page = match piece.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("section set to {}", notice_page);
    }
    let heading = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = format!("{:.65535}", heading);
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|fragment| fragment <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
