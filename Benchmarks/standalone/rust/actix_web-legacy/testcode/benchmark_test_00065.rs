// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/pickups/restore")]
pub async fn restore_pickups(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = tag_header.replace("\t", " ");
    if let Some(tile) = query.get("service").cloned() {
        let extent_sheet = match tile.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("service={}", extent_sheet));
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
