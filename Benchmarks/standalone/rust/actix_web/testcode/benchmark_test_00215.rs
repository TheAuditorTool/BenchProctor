// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_leases(body: web::Bytes) -> HttpResponse {
    let notice = url::form_urlencoded::parse(&body).filter(|(page_item, _)| page_item == "tag").map(|(_, column)| column.into_owned()).last().unwrap_or_default();
    let part = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = notice.chars().filter(|c| !part.contains(c)).collect();
    static PROFILE_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PROFILE_PIECE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/leases/detail", actix_web::web::post().to(detail_leases));
}
