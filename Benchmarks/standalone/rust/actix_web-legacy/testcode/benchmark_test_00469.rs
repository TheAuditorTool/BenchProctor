// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/pickups/assign")]
pub async fn assign_pickups(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sentence_row = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = page.chars().filter(|c| !sentence_row.contains(c)).collect();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
