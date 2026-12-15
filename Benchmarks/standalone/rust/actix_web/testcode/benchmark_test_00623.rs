// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_tickets(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = format!("{:.65535}", path_value);
    let processed = ammonia::clean(&data);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&processed);
    card_page.push_str("</h3></article>");
    return HttpResponse::Ok().content_type("text/html").body(card_page);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tickets/track/{id}*", actix_web::web::post().to(track_tickets));
}
