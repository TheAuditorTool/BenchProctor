// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/products/finalize")]
pub async fn finalize_products(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", accept_value);
    let encoded = html_escape::encode_text(&data).to_string();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
