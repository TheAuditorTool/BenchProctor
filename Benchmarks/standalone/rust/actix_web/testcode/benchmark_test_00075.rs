// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/suppliers/reopen")]
pub async fn reopen_suppliers(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let heading = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = raw_body.chars().filter(|c| !heading.contains(c)).collect();
    static PALETTE_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !PALETTE_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
