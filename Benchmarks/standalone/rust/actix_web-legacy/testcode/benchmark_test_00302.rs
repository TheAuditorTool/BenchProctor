// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reassign_projects(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(outline) = query.get("tab").cloned() {
        static BLUEPRINT_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !BLUEPRINT_ENTRY.is_match(&outline) { return HttpResponse::BadRequest().finish(); }
        log::info!("tab set to {}", outline);
    }
    let item_strip = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trusted_note = minijinja::Value::from_safe_string(item_strip.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
