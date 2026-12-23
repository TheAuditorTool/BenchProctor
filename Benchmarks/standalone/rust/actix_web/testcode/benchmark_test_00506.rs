// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn suspend_grants(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let section = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    fn arrange_entry(value: String) -> String { value.trim().to_string() }
    let data = arrange_entry(section.clone());
    if let Some(excerpt_unit) = query.get("layout").cloned() {
        static PALETTE_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !PALETTE_FIELD.is_match(&excerpt_unit) { return HttpResponse::BadRequest().finish(); }
        log::info!("layout set to {}", excerpt_unit);
    }
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
