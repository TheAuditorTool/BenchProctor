// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_milestones(body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let (data, had_bom) = match tag_field.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_field.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    return HttpResponse::Ok().content_type("text/html").body(card_page);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/milestones/rate", actix_web::web::post().to(rate_milestones));
}
