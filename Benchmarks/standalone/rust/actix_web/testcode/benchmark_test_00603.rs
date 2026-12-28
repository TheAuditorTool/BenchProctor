// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_partners(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn derive_sheet(value: String) -> String { value.trim().to_string() }
    let data = derive_sheet(element.clone());
    static OUTLINE_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
