// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/fulfillments/rank")]
pub async fn rank_fulfillments(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = auth_header.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let processed = ammonia::clean(&data);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&processed);
    card_page.push_str("</h3></article>");
    return HttpResponse::Ok().content_type("text/html").body(card_page);
}
