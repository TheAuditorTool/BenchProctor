// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_rewards(req: HttpRequest) -> HttpResponse {
    let remark = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data = if remark.len() <= 65_536 { remark.clone() } else { remark.chars().take(65_536).collect() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}
