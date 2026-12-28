// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_wishlists(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(title.len());
    for title_row in title.chars() {
        if title_row != '\0' { data.push(title_row); }
    }
    static CATALOG_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CATALOG_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/wishlists/update", actix_web::web::post().to(update_wishlists));
}
