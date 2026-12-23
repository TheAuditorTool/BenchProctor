// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn split_kits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    fn arrange_sheet(value: String) -> String { value.trim().to_string() }
    let data = arrange_sheet(segment.clone());
    if let Some(sentence_group) = query.get("layout").cloned() {
        static PROFILE_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !PROFILE_SHEET.is_match(&sentence_group) { return HttpResponse::BadRequest().finish(); }
        log::info!("layout set to {}", sentence_group);
    }
    static PALETTE_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !PALETTE_LINE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
