// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn review_clinics(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let portion = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ASSORTMENT_COLUMN: String; }
    let data = ASSORTMENT_COLUMN.scope(portion.clone(), async { ASSORTMENT_COLUMN.with(|card_panel| card_panel.clone()) }).await;
    if let Some(asked_section) = query.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", section_destination));
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
