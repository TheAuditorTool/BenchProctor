// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_bookings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sentence = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let data = sentence.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let encoded = html_escape::encode_text(&data).to_string();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
