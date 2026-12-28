// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_claims(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(paragraph) = query.get("group").cloned() {
        static CANVAS_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_STRIP.is_match(&paragraph) { return HttpResponse::BadRequest().finish(); }
        log::info!("group set to {}", paragraph);
    }
    let detail_field = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail_field });
    let outline = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = detail_field.chars().filter(|c| !outline.contains(c)).collect();
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/claims/assign", actix_web::web::post().to(assign_claims));
}
