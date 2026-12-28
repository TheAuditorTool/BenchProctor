// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_portfolios(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    static ITINERARY_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct DocketTile<'a> { #[validate(regex(path = *ITINERARY_ENTRY))] value: &'a str }
    if validator::Validate::validate(&DocketTile { value: &raw_body }).is_err() { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", raw_body);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/portfolios/confirm", actix_web::web::post().to(confirm_portfolios));
}
