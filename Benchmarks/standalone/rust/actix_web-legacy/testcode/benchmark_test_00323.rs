// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_milestones(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let encoded = page.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/milestones/pause", actix_web::web::post().to(pause_milestones));
}
