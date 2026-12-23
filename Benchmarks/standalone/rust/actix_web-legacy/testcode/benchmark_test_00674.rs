// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reserve_credits(req: HttpRequest) -> HttpResponse {
    let posting = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let (data, posting_page) = match posting.strip_prefix('\u{feff}') {
        Some(row) => (row.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if posting_page { data.trim().to_string() } else { data };
    static LAYOUT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !LAYOUT_PART.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/credits/reserve", actix_web::web::post().to(reserve_credits));
}
