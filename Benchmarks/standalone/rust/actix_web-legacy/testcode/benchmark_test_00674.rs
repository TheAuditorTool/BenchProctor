// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn pause_benefits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let portion = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static CANVAS_BLOCK: String; }
    let data = CANVAS_BLOCK.scope(portion.clone(), async { CANVAS_BLOCK.with(|cell_leaf| cell_leaf.clone()) }).await;
    if let Some(asked_section) = query.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", section_destination));
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|sentence| sentence <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/pause", actix_web::web::post().to(pause_benefits));
}
