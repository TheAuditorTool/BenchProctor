// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_trainings(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&processed);
    card_page.push_str("</h3></article>");
    return HttpResponse::Ok().content_type("text/html").body(card_page);
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/trainings/tally/{id}*", actix_web::web::post().to(tally_trainings));
}
