// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/subscriptions/submit")]
pub async fn submit_subscriptions(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let (data, had_bom) = match cookie_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (cookie_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    return HttpResponse::Ok().content_type("text/html").body(card_page);
}
