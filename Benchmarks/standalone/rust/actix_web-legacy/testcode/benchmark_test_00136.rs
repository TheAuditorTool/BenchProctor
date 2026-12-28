// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn archive_carts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(extent) = query.get("group").cloned() {
        static LAYOUT_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LAYOUT_LEAF.is_match(&extent) { return HttpResponse::BadRequest().finish(); }
        log::info!("group set to {}", extent);
    }
    let caption_slip = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &caption_slip });
    let strip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = caption_slip.chars().filter(|c| !strip.contains(c)).collect();
    let encoded = ammonia::clean(&data);
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carts/archive", actix_web::web::post().to(archive_carts));
}
